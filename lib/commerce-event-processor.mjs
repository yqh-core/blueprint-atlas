import { getCommerceOrder, settleVerifiedPaidOrder } from "./d1-commerce-repository.mjs";
import { applyVerifiedCommerceLifecycleEvent } from "./d1-commerce-lifecycle-repository.mjs";

const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const PROVIDER = /^[a-z][a-z0-9-]{1,31}$/;
const DATE = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d{1,3})?(?:Z|[+-]\\d{2}:\\d{2})$/;
const LIFECYCLE_EVENTS = new Set([
  "payment.refund.partial", "payment.refund.full",
  "payment.dispute.opened", "payment.dispute.won",
  "payment.dispute.lost", "payment.chargeback"
]);
const deny = reason => ({ processed: false, reason });

async function stableLifecycleIds(provider, eventId) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof subtle.digest !== "function") return null;
  const input = new TextEncoder().encode(provider + "\\0" + eventId);
  const digest = await subtle.digest("SHA-256", input);
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return { auditId: "audit-" + hex, outboxId: "outbox-" + hex };
}

async function hasValidSettlementReceipt(db, provider, event) {
  const row = await db.prepare(`SELECT r.order_id,r.grant_id,p.grant_id AS event_grant_id,g.order_id AS grant_order_id
    FROM commerce_settlement_receipts r
    JOIN payment_events p ON p.provider=r.provider AND p.event_id=r.event_id
    JOIN entitlement_grants g ON g.grant_id=r.grant_id
    WHERE r.provider=? AND r.event_id=? AND p.processing_status='processed'`)
    .bind(provider, event.event_id).first();
  return !!row && row.order_id === event.order_id && row.event_grant_id === row.grant_id
    && row.grant_order_id === row.order_id;
}

/**
 * Process only normalized events already persisted by the verified webhook ingress.
 * Provider signature/account/environment verification remains an upstream requirement.
 * Settlement context must be resolved from server-owned SKU and rights data, never request data.
 */
export async function processReceivedCommerceEvent({
  db, provider, eventId, expectedProviderAccountId, expectedEnvironment,
  processedAt = new Date().toISOString(), preparePaidSettlement
} = {}) {
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function") {
    return deny("commerce_processor_database_unavailable");
  }
  if (!PROVIDER.test(provider || "") || !ID.test(eventId || "")
    || !ID.test(expectedProviderAccountId || "")
    || !["test", "live"].includes(expectedEnvironment)
    || !DATE.test(processedAt) || !Number.isFinite(Date.parse(processedAt))) {
    return deny("commerce_processor_input_invalid");
  }

  let event;
  try {
    event = await db.prepare("SELECT * FROM payment_events WHERE provider=? AND event_id=?")
      .bind(provider, eventId).first();
  } catch {
    return deny("commerce_processor_event_lookup_unavailable");
  }
  if (!event) return deny("commerce_processor_event_not_found");
  if (event.provider_account_id !== expectedProviderAccountId || event.environment !== expectedEnvironment) {
    return deny("commerce_processor_provider_context_mismatch");
  }

  let order;
  try {
    order = await getCommerceOrder({ db, orderId: event.order_id });
  } catch {
    return deny("commerce_processor_order_lookup_unavailable");
  }
  if (!order || order.provider !== provider || order.providerAccountId !== expectedProviderAccountId
    || order.providerEnvironment !== expectedEnvironment || !order.providerCheckoutId) {
    return deny("commerce_processor_checkout_binding_mismatch");
  }

  if (event.processing_status === "processed") {
    if (event.event_type === "payment.succeeded") {
      try {
        return await hasValidSettlementReceipt(db, provider, event)
          ? { processed: true, duplicate: true, eventId, eventType: event.event_type }
          : deny("commerce_processor_settlement_receipt_mismatch");
      } catch {
        return deny("commerce_processor_receipt_lookup_unavailable");
      }
    }
    if (LIFECYCLE_EVENTS.has(event.event_type)) {
      const ids = await stableLifecycleIds(provider, eventId);
      if (!ids) return deny("commerce_processor_idempotency_key_unavailable");
      const result = await applyVerifiedCommerceLifecycleEvent({
        db, provider, eventId, processedAt, ...ids
      });
      return result.applied
        ? { processed: true, duplicate: true, eventId, eventType: event.event_type, auditId: result.auditId }
        : deny(result.reason || "commerce_processor_duplicate_verification_failed");
    }
    return deny("commerce_processor_event_already_final");
  }
  if (event.processing_status !== "received") return deny("commerce_processor_event_not_received");

  if (event.currency !== order.currency) return deny("commerce_processor_currency_mismatch");

  if (event.event_type === "payment.succeeded") {
    if (!Number.isSafeInteger(event.amount_minor) || event.amount_minor !== order.amountMinor) {
      return deny("commerce_processor_amount_mismatch");
    }
    if (typeof preparePaidSettlement !== "function") {
      return deny("commerce_processor_settlement_context_unavailable");
    }

    let context;
    try {
      context = await preparePaidSettlement({
        order: Object.freeze({ ...order }),
        event: Object.freeze({
          provider, eventId, eventType: event.event_type,
          providerAccountId: event.provider_account_id, environment: event.environment,
          orderId: event.order_id, occurredAt: event.occurred_at,
          amountMinor: event.amount_minor, currency: event.currency
        })
      });
    } catch {
      return deny("commerce_processor_settlement_context_unavailable");
    }
    const grant = context?.grant;
    const packageManifest = context?.packageManifest;
    if (!grant || !packageManifest || grant.orderId !== order.orderId
      || grant.licenseeId !== order.licenseeId || grant.packageId !== order.packageId
      || grant.packageVersion !== order.packageVersion || grant.licenseVersion !== order.licenseVersion
      || grant.paymentProvider !== provider || grant.paymentEventId !== eventId
      || packageManifest.id !== order.packageId || packageManifest.version !== order.packageVersion) {
      return deny("commerce_processor_settlement_scope_mismatch");
    }

    let result;
    try {
      result = await settleVerifiedPaidOrder({
        db, provider, eventId, processedAt, grant, packageManifest
      });
    } catch {
      return deny("commerce_processor_settlement_unavailable");
    }
    return result.settled
      ? { processed: true, duplicate: result.duplicate === true, eventId, eventType: event.event_type, grantId: grant.grantId }
      : deny(result.reason || "commerce_processor_settlement_failed");
  }

  if (LIFECYCLE_EVENTS.has(event.event_type)) {
    const ids = await stableLifecycleIds(provider, eventId);
    if (!ids) return deny("commerce_processor_idempotency_key_unavailable");
    let result;
    try {
      result = await applyVerifiedCommerceLifecycleEvent({
        db, provider, eventId, processedAt, ...ids
      });
    } catch {
      return deny("commerce_processor_lifecycle_unavailable");
    }
    return result.applied
      ? { processed: true, duplicate: result.duplicate === true, eventId, eventType: event.event_type, auditId: result.auditId }
      : deny(result.reason || "commerce_processor_lifecycle_rejected");
  }

  return deny("commerce_processor_event_type_not_supported");
}

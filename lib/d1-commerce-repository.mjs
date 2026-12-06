import { validateEntitlementGrant } from "./entitlements.mjs";

const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const PACKAGE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const SHA256 = /^[a-f0-9]{64}$/;
const PROVIDER = /^[a-z][a-z0-9-]{1,31}$/;
const EVENT_TYPE = /^[a-z][a-z0-9._-]{1,95}$/;
const DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

const ORDER_TRANSITIONS = Object.freeze({
  // Provider-controlled paid/refund/dispute states must use the atomic verified-event lifecycle.
  pending: new Set(["failed", "canceled"]),
  paid: new Set(),
  partially_refunded: new Set(),
  disputed: new Set(),
  chargeback: new Set(),
  failed: new Set(),
  canceled: new Set(),
  refunded: new Set()
});
const GRANT_TRANSITIONS = Object.freeze({
  active: new Set(["suspended", "revoked"]),
  suspended: new Set(["active", "revoked"]),
  revoked: new Set()
});

function requireDb(db) {
  if (!db || typeof db.prepare !== "function") throw new TypeError("A D1-compatible database binding is required.");
}
function rowToOrder(row) {
  return row ? {
    orderId: row.order_id, licenseeId: row.licensee_id, skuId: row.sku_id,
    packageId: row.package_id, packageVersion: row.package_version, licenseVersion: row.license_version,
    amountMinor: row.amount_minor, currency: row.currency, status: row.status, provider: row.provider,
    providerAccountId: row.provider_account_id, providerEnvironment: row.provider_environment,
    providerCheckoutId: row.provider_checkout_id, createdAt: row.created_at, updatedAt: row.updated_at,
    paidAt: row.paid_at, refundedAt: row.refunded_at, disputedAt: row.disputed_at,
    refundedAmountMinor: row.refunded_amount_minor ?? 0,
    lastProviderEventAt: row.last_provider_event_at ?? null
  } : null;
}
function rowToGrant(row) {
  if (!row) return null;
  return {
    schemaVersion: "1.0.0", grantId: row.grant_id, status: row.status, licenseeId: row.licensee_id,
    packageId: row.package_id, packageVersion: row.package_version, licenseVersion: row.license_version,
    permissions: JSON.parse(row.permissions_json), issuedAt: row.issued_at,
    ...(row.suspension_reason ? { suspensionReason: row.suspension_reason } : {}),
    ...(row.valid_from ? { validFrom: row.valid_from } : {}),
    ...(row.expires_at ? { expiresAt: row.expires_at } : {}),
    ...(row.max_projects !== null ? { maxProjects: row.max_projects, projectIds: JSON.parse(row.project_ids_json) } : {}),
    ...(row.max_seats !== null ? { maxSeats: row.max_seats, seatIds: JSON.parse(row.seat_ids_json) } : {}),
    ...(row.order_id ? { orderId: row.order_id } : {}),
    ...(row.payment_provider ? { paymentProvider: row.payment_provider } : {}),
    ...(row.payment_event_id ? { paymentEventId: row.payment_event_id } : {}),
    ...(row.source_release_commit ? { sourceReleaseCommit: row.source_release_commit } : {})
  };
}

function stableJson(value) {
  if (Array.isArray(value)) return "[" + value.map(stableJson).join(",") + "]";
  if (value && typeof value === "object") return "{" + Object.keys(value).sort().map(key => JSON.stringify(key) + ":" + stableJson(value[key])).join(",") + "}";
  return JSON.stringify(value);
}
function sameGrantScope(a,b) {
  return a.grantId===b.grantId && a.status===b.status && a.licenseeId===b.licenseeId
    && a.packageId===b.packageId && a.packageVersion===b.packageVersion && a.licenseVersion===b.licenseVersion
    && stableJson(a.permissions)===stableJson(b.permissions) && a.issuedAt===b.issuedAt
    && a.validFrom===b.validFrom && a.expiresAt===b.expiresAt && a.maxProjects===b.maxProjects
    && stableJson(a.projectIds)===stableJson(b.projectIds) && a.maxSeats===b.maxSeats
    && stableJson(a.seatIds)===stableJson(b.seatIds) && a.orderId===b.orderId
    && a.paymentProvider===b.paymentProvider && a.paymentEventId===b.paymentEventId
    && a.sourceReleaseCommit===b.sourceReleaseCommit;
}

/** Create an immutable, server-priced order snapshot. Never pass browser-supplied price or rights. */
export async function createCommerceOrder({ db, order } = {}) {
  requireDb(db);
  if (!order || !ID.test(order.orderId || "") || !ID.test(order.licenseeId || "")
    || !ID.test(order.skuId || "") || !PACKAGE.test(order.packageId || "")
    || !SEMVER.test(order.packageVersion || "") || !SEMVER.test(order.licenseVersion || "")
    || !Number.isSafeInteger(order.amountMinor) || order.amountMinor < 1
    || !/^[A-Z]{3}$/.test(order.currency || "") || !DATE.test(order.createdAt || "")
    || !DATE.test(order.updatedAt || "")) return { created: false, reason: "order_invalid_snapshot" };
  let result;
  try {
    result = await db.prepare(`INSERT INTO commerce_orders
      (order_id,licensee_id,sku_id,package_id,package_version,license_version,amount_minor,currency,status,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,'pending',?,?)`)
      .bind(order.orderId, order.licenseeId, order.skuId, order.packageId, order.packageVersion,
        order.licenseVersion, order.amountMinor, order.currency, order.createdAt, order.updatedAt).run();
  } catch {
    return { created: false, reason: "order_already_exists_or_constraint_failed" };
  }
  if (!result?.success || result.meta?.changes !== 1) return { created: false, reason: "order_not_created" };
  return { created: true, order: await getCommerceOrder({ db, orderId: order.orderId }) };
}

/** Keyset-paginated order history; owner filtering remains inside the SQL predicate. */
export async function listCommerceOrdersForLicensee({ db, authenticatedLicenseeId, limit = 20, beforeCreatedAt, beforeOrderId } = {}) {
  requireDb(db);
  if (!ID.test(authenticatedLicenseeId || "")) return { orders: [], nextCursor: null };
  const size = Number.isInteger(limit) ? Math.max(1, Math.min(50, limit)) : 20;
  const hasCursor = typeof beforeCreatedAt === "string" && DATE.test(beforeCreatedAt) && ID.test(beforeOrderId || "");
  const rows = hasCursor
    ? await db.prepare("SELECT * FROM commerce_orders WHERE licensee_id=? AND (created_at<? OR (created_at=? AND order_id<?)) ORDER BY created_at DESC,order_id DESC LIMIT ?")
      .bind(authenticatedLicenseeId,beforeCreatedAt,beforeCreatedAt,beforeOrderId,size+1).all()
    : await db.prepare("SELECT * FROM commerce_orders WHERE licensee_id=? ORDER BY created_at DESC,order_id DESC LIMIT ?")
      .bind(authenticatedLicenseeId,size+1).all();
  const selected = (rows?.results || []).slice(0,size);
  const last = selected.at(-1);
  return {
    orders: selected.map(rowToOrder),
    nextCursor: (rows?.results || []).length > size && last
      ? { beforeCreatedAt: last.created_at, beforeOrderId: last.order_id }
      : null
  };
}

/** Account-scoped order lookup; owner identity must come from trusted server auth context. */
export async function getCommerceOrderForLicensee({ db, orderId, authenticatedLicenseeId } = {}) {
  requireDb(db);
  if (!ID.test(orderId || "") || !ID.test(authenticatedLicenseeId || "")) return null;
  const row = await db.prepare("SELECT * FROM commerce_orders WHERE order_id=? AND licensee_id=?").bind(orderId, authenticatedLicenseeId).first();
  return rowToOrder(row);
}

export async function getCommerceOrder({ db, orderId } = {}) {
  requireDb(db);
  if (!ID.test(orderId || "")) return null;
  const row = await db.prepare("SELECT * FROM commerce_orders WHERE order_id=?").bind(orderId).first();
  return rowToOrder(row);
}

/** Bind a provider checkout identity to one pending, server-priced order. */
export async function attachCommerceCheckoutSession({ db, orderId, provider, providerAccountId, environment, providerCheckoutId, attachedAt } = {}) {
  requireDb(db);
  if (!ID.test(orderId || "") || !PROVIDER.test(provider || "") || !ID.test(providerAccountId || "")
    || !["test","live"].includes(environment) || !ID.test(providerCheckoutId || "") || !DATE.test(attachedAt || "")) {
    return { attached:false, reason:"checkout_session_input_invalid" };
  }
  const current=await getCommerceOrder({db,orderId});
  if(!current)return {attached:false,reason:"checkout_order_not_found"};
  const same=current.provider===provider&&current.providerAccountId===providerAccountId
    &&current.providerEnvironment===environment&&current.providerCheckoutId===providerCheckoutId;
  if(same)return {attached:true,duplicate:true,order:current};
  if(current.provider||current.providerAccountId||current.providerEnvironment||current.providerCheckoutId)
    return {attached:false,reason:"checkout_session_identity_conflict"};
  if(current.status!=="pending")return {attached:false,reason:"checkout_order_not_pending"};
  let result;
  try {
    result=await db.prepare("UPDATE commerce_orders SET provider=?,provider_account_id=?,provider_environment=?,provider_checkout_id=?,updated_at=? WHERE order_id=? AND status='pending' AND provider IS NULL AND provider_account_id IS NULL AND provider_environment IS NULL AND provider_checkout_id IS NULL")
      .bind(provider,providerAccountId,environment,providerCheckoutId,attachedAt,orderId).run();
  } catch { return {attached:false,reason:"checkout_session_identity_conflict"}; }
  const order=await getCommerceOrder({db,orderId});
  if(result?.meta?.changes===1&&order?.provider===provider&&order.providerAccountId===providerAccountId
    &&order.providerEnvironment===environment&&order.providerCheckoutId===providerCheckoutId)return {attached:true,duplicate:false,order};
  if(order?.provider===provider&&order.providerAccountId===providerAccountId&&order.providerEnvironment===environment
    &&order.providerCheckoutId===providerCheckoutId)return {attached:true,duplicate:true,order};
  return {attached:false,reason:"checkout_session_precondition_failed"};
}

/** Resolve a provider checkout identity to its server-owned order. */
export async function getCommerceOrderByProviderCheckout({db,provider,providerAccountId,environment,providerCheckoutId}={}) {
  requireDb(db);
  if(!PROVIDER.test(provider||"")||!ID.test(providerAccountId||"")||!["test","live"].includes(environment)||!ID.test(providerCheckoutId||""))return null;
  const row=await db.prepare("SELECT * FROM commerce_orders WHERE provider=? AND provider_account_id=? AND provider_environment=? AND provider_checkout_id=?")
    .bind(provider,providerAccountId,environment,providerCheckoutId).first();
  return rowToOrder(row);
}

/** Store only verified, normalized webhook metadata; raw payloads and secrets are never accepted. */
export async function recordPaymentEvent({ db, event } = {}) {
  requireDb(db);
  if (!event || event.schemaVersion !== "1.0.0" || !PROVIDER.test(event.provider || "")
    || !ID.test(event.providerAccountId || "") || !["test","live"].includes(event.environment)
    || !ID.test(event.eventId || "") || !EVENT_TYPE.test(event.eventType || "")
    || !ID.test(event.orderId || "") || !DATE.test(event.occurredAt || "")
    || !DATE.test(event.receivedAt || "") || !SHA256.test(event.payloadSha256 || "")
    || (event.eventType === "payment.succeeded" && (!Number.isSafeInteger(event.amountMinor) || event.amountMinor < 1 || !/^[A-Z]{3}$/.test(event.currency || "")))
    || (event.amountMinor !== undefined && (!Number.isSafeInteger(event.amountMinor) || event.amountMinor < 1))
    || (event.currency !== undefined && !/^[A-Z]{3}$/.test(event.currency))
    || (["payment.refund.partial","payment.refund.full","payment.dispute.opened","payment.dispute.won","payment.dispute.lost","payment.chargeback"].includes(event.eventType) && !/^[A-Z]{3}$/.test(event.currency || ""))
    || (["payment.refund.partial","payment.refund.full"].includes(event.eventType) && (!Number.isSafeInteger(event.refundAmountMinor) || event.refundAmountMinor < 1))
    || (event.refundAmountMinor !== undefined && (!Number.isSafeInteger(event.refundAmountMinor) || event.refundAmountMinor < 1))
    || event.processingStatus !== "received" || Object.keys(event).some(key => !["schemaVersion","provider","providerAccountId","environment","eventId","eventType","orderId","occurredAt","receivedAt","payloadSha256","processingStatus","amountMinor","refundAmountMinor","currency"].includes(key))) {
    return {recorded:false,reason:"payment_event_invalid"};
  }
  const order=await getCommerceOrder({db,orderId:event.orderId});
  if(!order||order.provider!==event.provider||order.providerAccountId!==event.providerAccountId
    ||order.providerEnvironment!==event.environment||!order.providerCheckoutId) {
    return {recorded:false,reason:"payment_event_checkout_binding_mismatch"};
  }
  const inserted=await db.prepare("INSERT OR IGNORE INTO payment_events (provider,event_id,provider_account_id,environment,event_type,order_id,occurred_at,received_at,payload_sha256,processing_status,amount_minor,refund_amount_minor,currency) VALUES (?,?,?,?,?,?,?,?,?,'received',?,?,?)")
    .bind(event.provider,event.eventId,event.providerAccountId,event.environment,event.eventType,event.orderId,event.occurredAt,event.receivedAt,event.payloadSha256,event.amountMinor??null,event.refundAmountMinor??null,event.currency??null).run();
  const existing=await db.prepare("SELECT * FROM payment_events WHERE provider=? AND event_id=?").bind(event.provider,event.eventId).first();
  if(!existing)return {recorded:false,reason:"payment_event_order_missing_or_insert_failed"};
  const same=existing.provider_account_id===event.providerAccountId&&existing.environment===event.environment
    &&existing.event_type===event.eventType&&existing.order_id===event.orderId&&existing.occurred_at===event.occurredAt
    &&existing.payload_sha256===event.payloadSha256&&existing.amount_minor===(event.amountMinor??null)
    &&existing.refund_amount_minor===(event.refundAmountMinor??null)&&existing.currency===(event.currency??null);
  if(!same)return {recorded:false,reason:"payment_event_identity_conflict"};
  return {recorded:true,duplicate:inserted?.meta?.changes===0,processingStatus:existing.processing_status};
}

/** Advance an event once. A processed event cannot be replayed into a second side effect. */
export async function finishPaymentEvent({ db, provider, eventId, status, processedAt, grantId, failureCode } = {}) {
  requireDb(db);
  if (status === "processed") return { updated: false, reason: "processed_requires_atomic_settlement" };
  if (!PROVIDER.test(provider || "") || !ID.test(eventId || "")
    || !["ignored","failed"].includes(status)
    || !DATE.test(processedAt || "") || (status === "processed" && !ID.test(grantId || ""))
    || (status === "failed" && !/^[a-z][a-z0-9._-]{1,95}$/.test(failureCode || ""))) {
    return { updated: false, reason: "payment_event_transition_invalid" };
  }
  const result = await db.prepare(`UPDATE payment_events SET processing_status=?,processed_at=?,grant_id=?,failure_code=?
    WHERE provider=? AND event_id=? AND processing_status='received'`)
    .bind(status, processedAt, status === "processed" ? grantId : null,
      status === "failed" ? failureCode : null, provider, eventId).run();
  return result?.meta?.changes === 1
    ? { updated: true, status }
    : { updated: false, reason: "payment_event_missing_or_already_final" };
}

/** Apply a verified provider outcome using an explicit state transition; signature verification is upstream. */
export async function transitionCommerceOrder({ db, orderId, status, at } = {}) {
  requireDb(db);
  if (!ID.test(orderId || "") || !DATE.test(at || "") || !Object.hasOwn(ORDER_TRANSITIONS, status)) {
    return { updated: false, reason: "order_transition_invalid" };
  }
  const current = await getCommerceOrder({ db, orderId });
  if (!current) return { updated: false, reason: "order_not_found" };
  if (!ORDER_TRANSITIONS[current.status]?.has(status)) return { updated: false, reason: "order_transition_not_allowed" };
  const result = await db.prepare("UPDATE commerce_orders SET status=?,updated_at=? WHERE order_id=? AND status=?")
    .bind(status,at,orderId,current.status).run();
  if (result?.meta?.changes !== 1) return { updated: false, reason: "order_transition_raced" };
  return { updated: true, order: await getCommerceOrder({ db, orderId }) };
}

/** Persist a server-created grant; the migration trigger requires an exactly matching paid order. */
export async function createEntitlementGrant({ db, grant, packageManifest } = {}) {
  requireDb(db);
  const validation = validateEntitlementGrant(grant);
  const rights = packageManifest?.provenance?.rights;
  const rightsApproved = packageManifest?.provenance?.source?.publisherAttestation === "confirmed"
    && rights?.externalUse === "granted"
    && packageManifest?.commercial?.commercialLicense === "granted"
    && packageManifest?.commercial?.licenseVersion === grant?.licenseVersion
    && packageManifest?.id === grant?.packageId
    && packageManifest?.version === grant?.packageVersion;
  if (!validation.valid || grant.status !== "active" || !grant.orderId
    || !grant.paymentProvider || !grant.paymentEventId || !rightsApproved) {
    return { created: false, reason: "grant_invalid_or_rights_not_approved" };
  }
  try {
    const result = await db.prepare(`INSERT INTO entitlement_grants
      (grant_id,licensee_id,package_id,package_version,license_version,permissions_json,max_projects,project_ids_json,
       max_seats,seat_ids_json,issued_at,valid_from,expires_at,status,order_id,payment_provider,payment_event_id,source_release_commit)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'active',?,?,?,?)`)
      .bind(grant.grantId,grant.licenseeId,grant.packageId,grant.packageVersion,grant.licenseVersion,
        JSON.stringify(grant.permissions),grant.maxProjects ?? null,grant.projectIds ? JSON.stringify(grant.projectIds) : null,
        grant.maxSeats ?? null,grant.seatIds ? JSON.stringify(grant.seatIds) : null,grant.issuedAt,
        grant.validFrom ?? null,grant.expiresAt ?? null,grant.orderId,grant.paymentProvider,grant.paymentEventId,grant.sourceReleaseCommit ?? null).run();
    if (result?.meta?.changes !== 1) return { created: false, reason: "grant_not_created" };
    return { created: true, grant: await getEntitlementGrant({ db, grantId: grant.grantId }) };
  } catch {
    return { created: false, reason: "grant_order_or_scope_constraint_failed" };
  }
}

/** Keyset-paginated entitlement history scoped to one authenticated account. */
export async function listEntitlementGrantsForLicensee({ db, authenticatedLicenseeId, limit = 20, beforeIssuedAt, beforeGrantId } = {}) {
  requireDb(db);
  if (!ID.test(authenticatedLicenseeId || "")) return { grants: [], nextCursor: null };
  const size = Number.isInteger(limit) ? Math.max(1, Math.min(50, limit)) : 20;
  const hasCursor = typeof beforeIssuedAt === "string" && DATE.test(beforeIssuedAt) && ID.test(beforeGrantId || "");
  const rows = hasCursor
    ? await db.prepare("SELECT * FROM entitlement_grants WHERE licensee_id=? AND (issued_at<? OR (issued_at=? AND grant_id<?)) ORDER BY issued_at DESC,grant_id DESC LIMIT ?")
      .bind(authenticatedLicenseeId,beforeIssuedAt,beforeIssuedAt,beforeGrantId,size+1).all()
    : await db.prepare("SELECT * FROM entitlement_grants WHERE licensee_id=? ORDER BY issued_at DESC,grant_id DESC LIMIT ?")
      .bind(authenticatedLicenseeId,size+1).all();
  const selected = (rows?.results || []).slice(0,size);
  const last = selected.at(-1);
  return {
    grants: selected.map(rowToGrant),
    nextCursor: (rows?.results || []).length > size && last
      ? { beforeIssuedAt: last.issued_at, beforeGrantId: last.grant_id }
      : null
  };
}

/** Account-scoped grant lookup; foreign IDs are indistinguishable from missing records. */
export async function getEntitlementGrantForLicensee({ db, grantId, authenticatedLicenseeId } = {}) {
  requireDb(db);
  if (!ID.test(grantId || "") || !ID.test(authenticatedLicenseeId || "")) return null;
  const row = await db.prepare("SELECT * FROM entitlement_grants WHERE grant_id=? AND licensee_id=?").bind(grantId, authenticatedLicenseeId).first();
  return rowToGrant(row);
}

export async function getEntitlementGrant({ db, grantId } = {}) {
  requireDb(db);
  if (!ID.test(grantId || "")) return null;
  const row = await db.prepare("SELECT * FROM entitlement_grants WHERE grant_id=?").bind(grantId).first();
  return rowToGrant(row);
}

export async function transitionEntitlementGrant({ db, grantId, status, suspensionReason } = {}) {
  requireDb(db);
  if (!ID.test(grantId || "") || !Object.hasOwn(GRANT_TRANSITIONS,status)
    || (status === "suspended" && !/^[a-z][a-z0-9._-]{1,95}$/.test(suspensionReason || ""))
    || (status !== "suspended" && suspensionReason !== undefined)) {
    return { updated: false, reason: "grant_transition_invalid" };
  }
  const current = await db.prepare("SELECT status FROM entitlement_grants WHERE grant_id=?").bind(grantId).first();
  if (!current) return { updated: false, reason: "grant_not_found" };
  if (!GRANT_TRANSITIONS[current.status]?.has(status)) return { updated: false, reason: "grant_transition_not_allowed" };
  const result = await db.prepare("UPDATE entitlement_grants SET status=?,suspension_reason=? WHERE grant_id=? AND status=?")
    .bind(status,status === "suspended" ? suspensionReason : null,grantId,current.status).run();
  return result?.meta?.changes === 1 ? { updated: true, status } : { updated: false, reason: "grant_transition_raced" };
}


/**
 * Atomically settle a verified paid event and persist its entitlement.
 * The caller must verify the raw provider webhook before invoking this function and
 * must supply a server-priced order, canonical manifest and server-issued grant.
 * D1 batch runs all statements in one transaction; each later statement is gated
 * by the exact state written by the preceding statement.
 */
export async function settleVerifiedPaidOrder({ db, provider, eventId, processedAt, grant, packageManifest } = {}) {
  requireDb(db);
  if (typeof db.batch !== "function") throw new TypeError("A transactional D1 batch binding is required.");
  const validation = validateEntitlementGrant(grant);
  const rights = packageManifest?.provenance?.rights;
  const rightsApproved = packageManifest?.provenance?.source?.publisherAttestation === "confirmed"
    && rights?.externalUse === "granted"
    && packageManifest?.commercial?.commercialLicense === "granted"
    && packageManifest?.commercial?.licenseVersion === grant?.licenseVersion
    && packageManifest?.id === grant?.packageId
    && packageManifest?.version === grant?.packageVersion;
  if (!PROVIDER.test(provider || "") || !ID.test(eventId || "") || !DATE.test(processedAt || "")
    || !validation.valid || grant.status !== "active" || !grant.orderId
    || grant.paymentProvider !== provider || grant.paymentEventId !== eventId || !rightsApproved) {
    return { settled: false, reason: "settlement_input_invalid_or_rights_not_approved" };
  }

  const priorEvent = await db.prepare("SELECT processing_status,grant_id FROM payment_events WHERE provider=? AND event_id=?").bind(provider,eventId).first();
  if (priorEvent?.processing_status === "processed") {
    const priorGrant = await getEntitlementGrant({ db, grantId: grant.grantId });
    const receipt = await db.prepare("SELECT order_id,grant_id FROM commerce_settlement_receipts WHERE provider=? AND event_id=?").bind(provider,eventId).first();
    if (priorEvent.grant_id===grant.grantId && priorGrant && sameGrantScope(priorGrant,grant)
      && receipt?.order_id===grant.orderId && receipt?.grant_id===grant.grantId) return {settled:true,duplicate:true,grant:priorGrant};
    return {settled:false,reason:"settlement_precondition_failed"};
  }
  const scope = [grant.orderId, grant.licenseeId, grant.packageId, grant.packageVersion, grant.licenseVersion];
  const orderUpdate = db.prepare(`UPDATE commerce_orders
    SET status='paid', paid_at=COALESCE(paid_at,?), updated_at=?
    WHERE order_id=? AND licensee_id=? AND package_id=? AND package_version=? AND license_version=?
      AND status IN ('pending','paid')
      AND EXISTS (SELECT 1 FROM payment_events
        WHERE provider=? AND event_id=? AND order_id=? AND processing_status='received'
          AND event_type='payment.succeeded'
          AND amount_minor=(SELECT amount_minor FROM commerce_orders WHERE order_id=?)
          AND currency=(SELECT currency FROM commerce_orders WHERE order_id=?))`)
    .bind(processedAt, processedAt, ...scope, provider, eventId, grant.orderId, grant.orderId, grant.orderId);

  const eventUpdate = db.prepare(`UPDATE payment_events
    SET processing_status='processed', processed_at=?, grant_id=?
    WHERE provider=? AND event_id=? AND order_id=? AND processing_status='received'
      AND EXISTS (SELECT 1 FROM commerce_orders
        WHERE order_id=? AND licensee_id=? AND package_id=? AND package_version=? AND license_version=? AND status='paid')
      AND event_type='payment.succeeded'
      AND amount_minor=(SELECT amount_minor FROM commerce_orders WHERE order_id=?)
      AND currency=(SELECT currency FROM commerce_orders WHERE order_id=?)
      AND NOT EXISTS (SELECT 1 FROM entitlement_grants WHERE order_id=?)`)
    .bind(processedAt, grant.grantId, provider, eventId, grant.orderId, ...scope, grant.orderId, grant.orderId, grant.orderId);

  const grantInsert = db.prepare(`INSERT INTO entitlement_grants
    (grant_id,licensee_id,package_id,package_version,license_version,permissions_json,max_projects,project_ids_json,
     max_seats,seat_ids_json,issued_at,valid_from,expires_at,status,order_id,payment_provider,payment_event_id,source_release_commit)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,'active',?,?,?,?
    WHERE EXISTS (SELECT 1 FROM payment_events
      WHERE provider=? AND event_id=? AND order_id=? AND processing_status='processed' AND grant_id=?)
      AND EXISTS (SELECT 1 FROM commerce_orders
      WHERE order_id=? AND licensee_id=? AND package_id=? AND package_version=? AND license_version=? AND status='paid')
      AND NOT EXISTS (SELECT 1 FROM entitlement_grants WHERE order_id=?)`)
    .bind(grant.grantId,grant.licenseeId,grant.packageId,grant.packageVersion,grant.licenseVersion,
      JSON.stringify(grant.permissions),grant.maxProjects ?? null,grant.projectIds ? JSON.stringify(grant.projectIds) : null,
      grant.maxSeats ?? null,grant.seatIds ? JSON.stringify(grant.seatIds) : null,grant.issuedAt,
      grant.validFrom ?? null,grant.expiresAt ?? null,grant.orderId,provider,eventId,grant.sourceReleaseCommit ?? null,
      provider,eventId,grant.orderId,grant.grantId,...scope,grant.orderId);

  const receiptStatement = db.prepare("INSERT INTO commerce_settlement_receipts (provider,event_id,order_id,grant_id,settled_at) VALUES (?,?,?,?,?)").bind(provider,eventId,grant.orderId,grant.grantId,processedAt);
  let results;
  try { results = await db.batch([orderUpdate,eventUpdate,grantInsert,receiptStatement]); }
  catch { return { settled:false,reason:"settlement_transaction_rolled_back" }; }
  if (results?.[2]?.meta?.changes===1 && results?.[3]?.meta?.changes===1)
    return {settled:true,duplicate:false,grant:await getEntitlementGrant({db,grantId:grant.grantId})};
  return {settled:false,reason:"settlement_precondition_failed"};
}

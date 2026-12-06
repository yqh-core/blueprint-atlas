import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createCommerceOrder, attachCommerceCheckoutSession, recordPaymentEvent, settleVerifiedPaidOrder,
  getCommerceOrder, getEntitlementGrant
} from "../lib/d1-commerce-repository.mjs";
import {
  applyVerifiedCommerceLifecycleEvent,
  appendDownloadAttemptEvent,
  listDownloadHistoryForLicensee,
  consumeDownloadRateLimit,
  claimCommerceOutboxItem,
  completeCommerceOutboxItem,
  failCommerceOutboxItem,
  reapExhaustedCommerceOutboxItems,
  listCommerceReconciliationFindings
} from "../lib/d1-commerce-lifecycle-repository.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migration = await readFile(path.join(root, "migrations/0001_commerce_ledger.sql"), "utf8");
const t0 = "2026-12-06T03:00:00Z";
const order = {
  orderId: "order-001", licenseeId: "licensee-001", skuId: "single-project-sample-kit",
  packageId: "sample-kit", packageVersion: "1.2.3", licenseVersion: "1.0.0",
  amountMinor: 2900, currency: "USD", createdAt: t0, updatedAt: t0
};
const paymentEvent = {
  schemaVersion: "1.0.0", provider: "paddle", providerAccountId: "acct-test-paddle", environment: "test", eventId: "evt-paid-001",
  eventType: "payment.succeeded", orderId: order.orderId, occurredAt: t0,
  receivedAt: "2026-12-06T03:00:01Z", payloadSha256: "a".repeat(64),
  processingStatus: "received", amountMinor: order.amountMinor, currency: order.currency
};
const grant = {
  schemaVersion: "1.0.0", grantId: "grant-001", status: "active",
  packageId: order.packageId, packageVersion: order.packageVersion,
  licenseVersion: order.licenseVersion, licenseeId: order.licenseeId,
  permissions: { sourceDownload: true, commercialUse: true },
  issuedAt: t0, orderId: order.orderId,
  paymentProvider: paymentEvent.provider, paymentEventId: paymentEvent.eventId
};
const manifest = {
  id: order.packageId, version: order.packageVersion,
  commercial: { commercialLicense: "granted", licenseVersion: order.licenseVersion },
  provenance: {
    source: { publisherAttestation: "confirmed" },
    rights: { externalUse: "granted" }
  }
};

function database() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(migration);
  return {
    prepare(sql) {
      let statement;
      let values = [];
      const prepared = {
        bind(...args) {
          statement = sqlite.prepare(sql);
          values = args;
          return prepared;
        },
        async first() {
          return statement.get(...values) ?? null;
        },
        async all() {
          return { results: statement.all(...values) };
        },
        async run() {
          const result = statement.run(...values);
          return { success: true, meta: { changes: Number(result.changes) } };
        }
      };
      return prepared;
    },
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = [];
        for (const statement of statements) results.push(await statement.run());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
    raw: sqlite,
    close() { sqlite.close(); }
  };
}

async function seedPaidOrder(db) {
  const created = await createCommerceOrder({ db, order });
  assert.equal(created.created, true);
  const checkout = await attachCommerceCheckoutSession({
    db, orderId: order.orderId, provider: paymentEvent.provider,
    providerAccountId: paymentEvent.providerAccountId, environment: paymentEvent.environment,
    providerCheckoutId: "checkout-paid-001", attachedAt: t0
  });
  assert.equal(checkout.attached, true);
  const recorded = await recordPaymentEvent({ db, event: paymentEvent });
  assert.equal(recorded.recorded, true);
  const settled = await settleVerifiedPaidOrder({
    db, provider: paymentEvent.provider, eventId: paymentEvent.eventId,
    processedAt: "2026-12-06T03:00:02Z", grant, packageManifest: manifest
  });
  assert.equal(settled.settled, true);
  return settled;
}

async function recordLifecycleEvent(db, {
  eventId, eventType, occurredAt, receivedAt, refundAmountMinor
}) {
  const event = {
    schemaVersion: "1.0.0", provider: "paddle", providerAccountId: "acct-test-paddle", environment: "test", eventId, eventType,
    orderId: order.orderId, occurredAt,
    receivedAt: receivedAt || occurredAt,
    payloadSha256: (eventId.charCodeAt(eventId.length - 1) % 15 + 1).toString(16).repeat(64),
    processingStatus: "received", currency: "USD",
    ...(refundAmountMinor === undefined ? {} : { refundAmountMinor })
  };
  const result = await recordPaymentEvent({ db, event });
  assert.equal(result.recorded, true, JSON.stringify(result));
  return event;
}

async function apply(db, event, suffix) {
  return applyVerifiedCommerceLifecycleEvent({
    db, provider: event.provider, eventId: event.eventId,
    processedAt: "2026-12-06T08:00:00Z",
    auditId: "audit-" + suffix, outboxId: "outbox-" + suffix
  });
}

test("partial refund preserves the grant and full refund atomically revokes it with audit/outbox", async () => {
  const db = database();
  await seedPaidOrder(db);
  const partial = await recordLifecycleEvent(db, {
    eventId: "evt-refund-1", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:00:00Z", refundAmountMinor: 500
  });
  const first = await apply(db, partial, "partial");
  assert.equal(first.applied, true);
  assert.equal(first.grantChanges, 0);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "partially_refunded");
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).refundedAmountMinor, 500);
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "active");
  assert.equal((await apply(db, partial, "partial")).duplicate, true);

  const full = await recordLifecycleEvent(db, {
    eventId: "evt-refund-2", eventType: "payment.refund.full",
    occurredAt: "2026-12-06T05:00:00Z", refundAmountMinor: 2400
  });
  const second = await apply(db, full, "full");
  assert.equal(second.applied, true);
  assert.equal(second.grantChanges, 1);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "refunded");
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).refundedAmountMinor, 2900);
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "revoked");
  const audits = db.raw.prepare("SELECT action,outcome FROM commerce_audit_events ORDER BY occurred_at").all();
  assert.deepEqual(audits.map(row => row.action), ["payment.refund.partial", "payment.refund.full"]);
  assert.equal(db.raw.prepare("SELECT count(*) AS n FROM commerce_outbox").get().n, 2);
  db.close();
});

test("a refund event classified as partial still revokes the grant when cumulative refunds reach the full order amount", async () => {
  const db = database();
  await seedPaidOrder(db);
  const event = await recordLifecycleEvent(db, {
    eventId: "evt-refund-completes", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:00:00Z", refundAmountMinor: 2900
  });
  assert.equal((await apply(db, event, "refund-completes")).applied, true);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "refunded");
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "revoked");
  db.close();
});

test("refund lifecycle rejects over-refunds, invalid full-refund deltas and stale provider events without partial writes", async () => {
  const db = database();
  await seedPaidOrder(db);
  const badFull = await recordLifecycleEvent(db, {
    eventId: "evt-refund-bad", eventType: "payment.refund.full",
    occurredAt: "2026-12-06T04:00:00Z", refundAmountMinor: 1000
  });
  assert.equal((await apply(db, badFull, "bad")).applied, false);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "paid");
  assert.equal((await db.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .bind("paddle", badFull.eventId).first()).processing_status, "received");
  assert.equal(db.raw.prepare("SELECT count(*) AS n FROM commerce_audit_events").get().n, 0);

  const overRefund = await recordLifecycleEvent(db, {
    eventId: "evt-refund-over", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:30:00Z", refundAmountMinor: 3000
  });
  assert.equal((await apply(db, overRefund, "over")).applied, false);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).refundedAmountMinor, 0);

  const valid = await recordLifecycleEvent(db, {
    eventId: "evt-refund-valid", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T05:00:00Z", refundAmountMinor: 300
  });
  assert.equal((await apply(db, valid, "valid")).applied, true);
  const stale = await recordLifecycleEvent(db, {
    eventId: "evt-refund-stale", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:59:59Z", receivedAt: "2026-12-06T06:00:00Z",
    refundAmountMinor: 100
  });
  assert.equal((await apply(db, stale, "stale")).reason, "lifecycle_precondition_failed");
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).refundedAmountMinor, 300);
  assert.equal((await db.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .bind("paddle", stale.eventId).first()).processing_status, "received");
  db.close();
});

test("dispute open suspends access, dispute won restores only its own suspension, and loss/chargeback revoke", async () => {
  const db = database();
  await seedPaidOrder(db);
  const opened = await recordLifecycleEvent(db, {
    eventId: "evt-dispute-open-1", eventType: "payment.dispute.opened",
    occurredAt: "2026-12-06T04:00:00Z"
  });
  assert.equal((await apply(db, opened, "dispute-open-1")).applied, true);
  let currentGrant = await getEntitlementGrant({ db, grantId: grant.grantId });
  assert.equal(currentGrant.status, "suspended");
  assert.equal(currentGrant.suspensionReason, "payment_dispute_open");

  const won = await recordLifecycleEvent(db, {
    eventId: "evt-dispute-won-1", eventType: "payment.dispute.won",
    occurredAt: "2026-12-06T05:00:00Z"
  });
  assert.equal((await apply(db, won, "dispute-won-1")).applied, true);
  currentGrant = await getEntitlementGrant({ db, grantId: grant.grantId });
  assert.equal(currentGrant.status, "active");

  const openedAgain = await recordLifecycleEvent(db, {
    eventId: "evt-dispute-open-2", eventType: "payment.dispute.opened",
    occurredAt: "2026-12-06T06:00:00Z"
  });
  assert.equal((await apply(db, openedAgain, "dispute-open-2")).applied, true);
  const lost = await recordLifecycleEvent(db, {
    eventId: "evt-dispute-lost", eventType: "payment.dispute.lost",
    occurredAt: "2026-12-06T07:00:00Z"
  });
  assert.equal((await apply(db, lost, "dispute-lost")).applied, true);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "chargeback");
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "revoked");

  const staleWin = await recordLifecycleEvent(db, {
    eventId: "evt-dispute-stale-win", eventType: "payment.dispute.won",
    occurredAt: "2026-12-06T06:30:00Z"
  });
  assert.equal((await apply(db, staleWin, "stale-win")).reason, "lifecycle_precondition_failed");
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "revoked");
  db.close();
});

test("download history is append-only, owner scoped and only records server-authenticated identity", async () => {
  const db = database();
  await seedPaidOrder(db);
  const digest = "b".repeat(64);
  const base = {
    attemptId: "download-attempt-01", packageId: order.packageId,
    packageVersion: order.packageVersion, licenseVersion: order.licenseVersion,
    orderId: order.orderId, grantId: grant.grantId,
    occurredAt: "2026-12-06T04:00:00Z"
  };
  const requestedEvent = { ...base, eventId: "download-001", sequenceNo: 1, action: "requested" };
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId, event: requestedEvent
  })).duplicate, false);
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId, event: requestedEvent
  })).duplicate, true);
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId,
    event: { ...requestedEvent, action: "denied" }
  })).reason, "download_attempt_event_identity_conflict");
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId,
    event: { ...base, eventId: "download-002", sequenceNo: 2, action: "authorized", artifactSha256: digest }
  })).recorded, true);
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId,
    event: { ...base, eventId: "download-003", sequenceNo: 3, action: "completed", artifactSha256: digest, bytesSent: 2048 }
  })).recorded, true);
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: "licensee-999",
    event: { ...base, eventId: "download-foreign", sequenceNo: 4, action: "completed", artifactSha256: digest }
  })).reason, "download_attempt_scope_mismatch");
  assert.equal((await appendDownloadAttemptEvent({
    db, authenticatedLicenseeId: order.licenseeId,
    event: { ...base, licenseeId: "licensee-999", eventId: "download-forged-owner", sequenceNo: 5, action: "denied" }
  })).reason, "download_attempt_event_invalid");

  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: order.licenseeId });
  assert.deepEqual(history.map(row => row.event_id), ["download-003", "download-002", "download-001"]);
  assert.deepEqual(await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: "licensee-999" }), []);
  assert.throws(() => db.raw.prepare("UPDATE download_attempt_events SET action='failed' WHERE event_id='download-001'").run(), /append-only/);
  assert.throws(() => db.raw.prepare("DELETE FROM download_attempt_events WHERE event_id='download-001'").run(), /append-only/);
  db.close();
});

test("download rate limiting is atomic and isolated per account", async () => {
  const db = database();
  const windowStart = "2026-12-06T04:00:00Z";
  const now = "2026-12-06T04:00:01Z";
  assert.equal((await consumeDownloadRateLimit({ db, authenticatedLicenseeId: "licensee-001", windowStart, now, limit: 2 })).allowed, true);
  assert.equal((await consumeDownloadRateLimit({ db, authenticatedLicenseeId: "licensee-001", windowStart, now, limit: 2 })).allowed, true);
  assert.equal((await consumeDownloadRateLimit({ db, authenticatedLicenseeId: "licensee-001", windowStart, now, limit: 2 })).reason, "download_rate_limit_exceeded");
  assert.equal((await consumeDownloadRateLimit({ db, authenticatedLicenseeId: "licensee-002", windowStart, now, limit: 2 })).allowed, true);
  db.close();
});

test("reaper dead-letters an exhausted worker lease after the worker disappears", async () => {
  const db = database();
  await seedPaidOrder(db);
  const partial = await recordLifecycleEvent(db, {
    eventId: "evt-refund-expired-lease", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:00:00Z", refundAmountMinor: 100
  });
  assert.equal((await apply(db, partial, "expired-lease")).applied, true);
  const claimed = await claimCommerceOutboxItem({
    db, leaseToken: "lease-expired-worker", now: "2026-12-06T09:00:00Z",
    leaseExpiresAt: "2026-12-06T09:01:00Z"
  });
  db.raw.prepare("UPDATE commerce_outbox SET max_attempts=1 WHERE outbox_id=?").run(claimed.outbox_id);
  const reaped = await reapExhaustedCommerceOutboxItems({ db, now: "2026-12-06T09:02:00Z" });
  assert.deepEqual(reaped.reaped, [claimed.outbox_id]);
  const item = db.raw.prepare("SELECT status,lease_token,lease_expires_at,last_error_code FROM commerce_outbox WHERE outbox_id=?").get(claimed.outbox_id);
  assert.equal(item.status, "dead");
  assert.equal(item.lease_token, null);
  assert.equal(item.lease_expires_at, null);
  assert.equal(item.last_error_code, "lease_expired_after_max_attempts");
  db.close();
});

test("outbox leases fence stale workers, retry safely and create dead-letter findings", async () => {
  const db = database();
  await seedPaidOrder(db);
  const partial = await recordLifecycleEvent(db, {
    eventId: "evt-refund-outbox", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T04:00:00Z", refundAmountMinor: 100
  });
  assert.equal((await apply(db, partial, "outbox")).applied, true);
  const claimed = await claimCommerceOutboxItem({
    db, leaseToken: "lease-worker-01", now: "2026-12-06T09:00:00Z",
    leaseExpiresAt: "2026-12-06T09:01:00Z"
  });
  assert.equal(claimed.event_type, "payment.refund.partial");
  assert.equal(await completeCommerceOutboxItem({
    db, outboxId: claimed.outbox_id, leaseToken: "stale-worker-01", deliveredAt: "2026-12-06T09:00:10Z"
  }), false);
  assert.equal(await completeCommerceOutboxItem({
    db, outboxId: claimed.outbox_id, leaseToken: "lease-worker-01", deliveredAt: "2026-12-06T09:00:11Z"
  }), true);

  const second = await recordLifecycleEvent(db, {
    eventId: "evt-refund-dead", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T05:00:00Z", refundAmountMinor: 100
  });
  assert.equal((await apply(db, second, "dead")).applied, true);
  const next = await claimCommerceOutboxItem({
    db, leaseToken: "lease-worker-02", now: "2026-12-06T10:00:00Z",
    leaseExpiresAt: "2026-12-06T10:01:00Z"
  });
  db.raw.prepare("UPDATE commerce_outbox SET max_attempts=1 WHERE outbox_id=?").run(next.outbox_id);
  const failed = await failCommerceOutboxItem({
    db, outboxId: next.outbox_id, leaseToken: "lease-worker-02",
    retryAt: "2026-12-06T10:02:00Z", failedAt: "2026-12-06T10:00:10Z",
    errorCode: "delivery_timeout"
  });
  assert.equal(failed.updated, true);
  assert.equal(failed.status, "dead");
  const findings = await listCommerceReconciliationFindings({
    db, olderThan: "2026-12-06T10:00:00Z"
  });
  assert.ok(findings.deadOutbox.some(row => row.id === next.outbox_id));
  db.close();
});

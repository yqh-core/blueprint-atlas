import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createCommerceOrder, attachCommerceCheckoutSession, recordPaymentEvent,
  getCommerceOrder, getEntitlementGrant
} from "../lib/d1-commerce-repository.mjs";
import { processReceivedCommerceEvent } from "../lib/commerce-event-processor.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migration = await readFile(path.join(root, "migrations/0001_commerce_ledger.sql"), "utf8");
const provider = "paddle";
const providerAccountId = "acct-test-paddle";
const environment = "test";
const timestamp = "2026-12-06T10:00:00Z";
const order = {
  orderId: "dispatch-order-001", licenseeId: "dispatch-licensee-001",
  skuId: "single-project-sample-kit", packageId: "sample-kit",
  packageVersion: "1.2.3", licenseVersion: "1.0.0",
  amountMinor: 2900, currency: "USD", createdAt: timestamp, updatedAt: timestamp
};
const grant = {
  schemaVersion: "1.0.0", grantId: "dispatch-grant-001", status: "active",
  packageId: order.packageId, packageVersion: order.packageVersion,
  licenseVersion: order.licenseVersion, licenseeId: order.licenseeId,
  permissions: { sourceDownload: true, commercialUse: true },
  issuedAt: timestamp, orderId: order.orderId,
  paymentProvider: provider, paymentEventId: "dispatch-event-paid"
};
const packageManifest = {
  id: order.packageId, version: order.packageVersion,
  commercial: { commercialLicense: "granted", licenseVersion: order.licenseVersion },
  provenance: { source: { publisherAttestation: "confirmed" }, rights: { externalUse: "granted" } }
};

function database() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(migration);
  const db = {
    prepare(sql) {
      let statement;
      let values = [];
      const prepared = {
        bind(...args) {
          statement = sqlite.prepare(sql);
          values = args;
          return prepared;
        },
        async first() { return statement.get(...values) ?? null; },
        async all() { return { results: statement.all(...values) }; },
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
    }
  };
  return { db, sqlite, close: () => sqlite.close() };
}

async function record(db, event) {
  const result = await recordPaymentEvent({ db, event: {
    schemaVersion: "1.0.0", provider, providerAccountId, environment,
    orderId: order.orderId, receivedAt: timestamp, payloadSha256: "a".repeat(64),
    processingStatus: "received", currency: "USD", ...event
  }});
  assert.equal(result.recorded, true, JSON.stringify(result));
}

async function seedPendingOrder(db, eventId = "dispatch-event-paid") {
  const created = await createCommerceOrder({ db, order });
  assert.equal(created.created, true);
  const bound = await attachCommerceCheckoutSession({
    db, orderId: order.orderId, provider, providerAccountId, environment,
    providerCheckoutId: "dispatch-checkout-001", attachedAt: timestamp
  });
  assert.equal(bound.attached, true);
  await record(db, {
    eventId, eventType: "payment.succeeded", occurredAt: timestamp,
    amountMinor: order.amountMinor
  });
}

async function process(db, overrides = {}) {
  return processReceivedCommerceEvent({
    db, provider, eventId: "dispatch-event-paid",
    expectedProviderAccountId: providerAccountId, expectedEnvironment: environment,
    processedAt: "2026-12-06T10:00:02Z",
    preparePaidSettlement: async () => ({ grant, packageManifest }),
    ...overrides
  });
}

test("verified payment success dispatches to atomic settlement and is safely idempotent", async () => {
  const { db, sqlite, close } = database();
  await seedPendingOrder(db);
  const first = await process(db);
  assert.equal(first.processed, true, JSON.stringify(first));
  assert.equal(first.duplicate, false);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "paid");
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "active");
  assert.equal(sqlite.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .get(provider, "dispatch-event-paid").processing_status, "processed");
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM commerce_settlement_receipts").get().n, 1);

  const duplicate = await process(db, {
    preparePaidSettlement: async () => { throw new Error("must not rebuild an already settled grant"); }
  });
  assert.equal(duplicate.processed, true, JSON.stringify(duplicate));
  assert.equal(duplicate.duplicate, true);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM entitlement_grants").get().n, 1);
  close();
});

test("missing provider account context fails closed without mutating a received event", async () => {
  const { db, sqlite, close } = database();
  await seedPendingOrder(db);
  let called = false;
  const result = await process(db, {
    expectedProviderAccountId: "acct-other-provider",
    preparePaidSettlement: async () => { called = true; return { grant, packageManifest }; }
  });
  assert.equal(result.reason, "commerce_processor_provider_context_mismatch");
  assert.equal(called, false);
  assert.equal(sqlite.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .get(provider, "dispatch-event-paid").processing_status, "received");
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "pending");
  close();
});

test("rights-not-approved settlement remains received and issues no grant", async () => {
  const { db, sqlite, close } = database();
  await seedPendingOrder(db);
  const unapproved = { ...packageManifest, commercial: { ...packageManifest.commercial, commercialLicense: "not-granted" } };
  const result = await process(db, {
    preparePaidSettlement: async () => ({ grant, packageManifest: unapproved })
  });
  assert.equal(result.processed, false);
  assert.equal(result.reason, "settlement_input_invalid_or_rights_not_approved");
  assert.equal(sqlite.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .get(provider, "dispatch-event-paid").processing_status, "received");
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "pending");
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM entitlement_grants").get().n, 0);
  close();
});

test("refund event dispatch is atomic, auditable and replay-safe", async () => {
  const { db, sqlite, close } = database();
  await seedPendingOrder(db);
  const paid = await process(db);
  assert.equal(paid.processed, true, JSON.stringify(paid));
  await record(db, {
    eventId: "dispatch-event-refund", eventType: "payment.refund.partial",
    occurredAt: "2026-12-06T10:01:00Z", refundAmountMinor: 400
  });
  const first = await process(db, { eventId: "dispatch-event-refund", preparePaidSettlement: undefined });
  assert.equal(first.processed, true, JSON.stringify(first));
  assert.equal(first.duplicate, false);
  assert.equal((await getCommerceOrder({ db, orderId: order.orderId })).status, "partially_refunded");
  assert.equal((await getEntitlementGrant({ db, grantId: grant.grantId })).status, "active");
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM commerce_audit_events").get().n, 1);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM commerce_outbox").get().n, 1);

  const duplicate = await process(db, { eventId: "dispatch-event-refund" });
  assert.equal(duplicate.processed, true, JSON.stringify(duplicate));
  assert.equal(duplicate.duplicate, true);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM commerce_audit_events").get().n, 1);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM commerce_outbox").get().n, 1);
  close();
});

test("unsupported normalized events stay received for explicit operator handling", async () => {
  const { db, sqlite, close } = database();
  await seedPendingOrder(db);
  await record(db, {
    eventId: "dispatch-event-unsupported", eventType: "payment.failed",
    occurredAt: timestamp, amountMinor: order.amountMinor
  });
  const result = await process(db, { eventId: "dispatch-event-unsupported" });
  assert.equal(result.reason, "commerce_processor_event_type_not_supported");
  assert.equal(sqlite.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
    .get(provider, "dispatch-event-unsupported").processing_status, "received");
  close();
});

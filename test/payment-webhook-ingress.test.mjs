import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { webcrypto } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createCommerceOrder, attachCommerceCheckoutSession } from "../lib/d1-commerce-repository.mjs";
import { ingestVerifiedPaymentWebhook } from "../lib/payment-webhook-ingress.mjs";

if (!globalThis.crypto) Object.defineProperty(globalThis, "crypto", { value: webcrypto });
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MIGRATION = await readFile(path.join(ROOT, "migrations/0001_commerce_ledger.sql"), "utf8");
const PROVIDER = "test-provider";
const ACCOUNT = "acct-test-001";
const SECRET = "unit-test-only-secret-material-long-enough-for-hmac";
const NOW = Date.parse("2026-12-06T10:00:30.000Z");
const ORDER = {
  orderId: "order-webhook-001", licenseeId: "licensee-webhook-001",
  skuId: "sample-commercial-sku", packageId: "sample-kit",
  packageVersion: "1.2.3", licenseVersion: "1.0.0",
  amountMinor: 2900, currency: "USD",
  createdAt: "2026-12-06T09:00:00.000Z", updatedAt: "2026-12-06T09:00:00.000Z"
};

function database() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(MIGRATION);
  return {
    prepare(sql) {
      let statement = sqlite.prepare(sql), values = [];
      const prepared = {
        bind(...args) { statement = sqlite.prepare(sql); values = args; return prepared; },
        async first() { return statement.get(...values) ?? null; },
        async all() { return { results: statement.all(...values) }; },
        async run() { const result = statement.run(...values); return { success: true, meta: { changes: Number(result.changes) } }; }
      };
      return prepared;
    },
    close() { sqlite.close(); }
  };
}

function payload(overrides = {}) {
  return {
    account_id: ACCOUNT,
    environment: "test",
    id: "evt-webhook-001",
    type: "payment.succeeded",
    created_at: "2026-12-06T09:59:00.000Z",
    order_id: "untrusted-order-id",
    data: { checkout_id: "checkout-webhook-001", amount_minor: 2900, currency: "USD" },
    ...overrides
  };
}

function toHex(bytes) {
  return Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");
}

async function signRawBody(rawBody, timestamp) {
  const key = await webcrypto.subtle.importKey(
    "raw", new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const message = new TextEncoder().encode(timestamp + "." + new TextDecoder().decode(rawBody));
  const signature = await webcrypto.subtle.sign("HMAC", key, message);
  return toHex(signature);
}

function constantTimeHexEqual(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index++) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

function adapterFixture() {
  const calls = { verify: 0, normalize: 0 };
  const adapter = {
    provider: PROVIDER,
    async verifySignature({ rawBody, headers }) {
      calls.verify++;
      const timestamp = headers.get("x-test-timestamp");
      const signature = headers.get("x-test-signature");
      if (!timestamp || !/^\d+$/.test(timestamp)
        || !constantTimeHexEqual(signature, await signRawBody(rawBody, timestamp))) return { verified: false };
      const signedPayload = JSON.parse(new TextDecoder().decode(rawBody));
      return {
        verified: true,
        signedAt: new Date(Number(timestamp) * 1000).toISOString(),
        providerAccountId: signedPayload.account_id,
        environment: signedPayload.environment
      };
    },
    async normalizeVerifiedEvent({ rawBody }) {
      calls.normalize++;
      const signedPayload = JSON.parse(new TextDecoder().decode(rawBody));
      if (signedPayload.type === "customer.updated") {
        return { ignored: true, reasonCode: "provider_event_not_supported" };
      }
      return {
        eventId: signedPayload.id,
        eventType: signedPayload.type,
        providerCheckoutId: signedPayload.data.checkout_id,
        occurredAt: signedPayload.created_at,
        amountMinor: signedPayload.data.amount_minor,
        currency: signedPayload.data.currency
      };
    }
  };
  return { adapter, calls };
}

async function makeRequest(event = payload(), { timestamp = Math.floor(NOW / 1000), badSignature = false } = {}) {
  const rawBody = new TextEncoder().encode(JSON.stringify(event));
  const signature = badSignature ? "0".repeat(64) : await signRawBody(rawBody, String(timestamp));
  return new Request("https://webhooks.example.test/provider", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-test-timestamp": String(timestamp),
      "x-test-signature": signature
    },
    body: rawBody
  });
}

async function setupDatabase() {
  const db = database();
  assert.equal((await createCommerceOrder({ db, order: ORDER })).created, true);
  const binding = await attachCommerceCheckoutSession({
    db,
    orderId: ORDER.orderId,
    provider: PROVIDER,
    providerAccountId: ACCOUNT,
    environment: "test",
    providerCheckoutId: "checkout-webhook-001",
    attachedAt: ORDER.createdAt
  });
  assert.equal(binding.attached, true);
  return db;
}

async function ingest(db, request, adapter, now = NOW, extra = {}) {
  return ingestVerifiedPaymentWebhook({
    db, request, adapter,
    expectedProviderAccountId: ACCOUNT,
    expectedEnvironment: "test",
    now,
    ...extra
  });
}

test("valid signature is verified before normalization and binds the provider checkout to the server order", async () => {
  const db = await setupDatabase();
  const { adapter, calls } = adapterFixture();
  const result = await ingest(db, await makeRequest(), adapter);
  assert.equal(result.accepted, true);
  assert.equal(result.status, 202);
  assert.equal(result.orderId, ORDER.orderId);
  assert.equal(calls.verify, 1);
  assert.equal(calls.normalize, 1);
  const row = await db.prepare("SELECT * FROM payment_events WHERE provider=? AND event_id=?")
    .bind(PROVIDER, "evt-webhook-001").first();
  assert.equal(row.order_id, ORDER.orderId);
  assert.equal(row.provider_account_id, ACCOUNT);
  assert.equal(row.environment, "test");
  assert.equal(row.processing_status, "received");
  assert.equal((await db.prepare("SELECT status FROM commerce_orders WHERE order_id=?").bind(ORDER.orderId).first()).status, "pending");
  db.close();
});

test("invalid signature is rejected before normalization and persistence", async () => {
  const db = await setupDatabase();
  const { adapter, calls } = adapterFixture();
  const result = await ingest(db, await makeRequest(payload(), { badSignature: true }), adapter);
  assert.deepEqual(result, { accepted: false, status: 401, reason: "webhook_signature_invalid" });
  assert.equal(calls.normalize, 0);
  assert.equal((await db.prepare("SELECT count(*) AS n FROM payment_events").first()).n, 0);
  db.close();
});

test("signed timestamp outside the replay window is rejected before normalization", async () => {
  const db = await setupDatabase();
  const { adapter, calls } = adapterFixture();
  const timestamp = Math.floor((NOW - 600_000) / 1000);
  const result = await ingest(db, await makeRequest(payload(), { timestamp }), adapter);
  assert.equal(result.status, 401);
  assert.equal(result.reason, "webhook_signature_timestamp_outside_window");
  assert.equal(calls.normalize, 0);
  db.close();
});

test("signed provider account and environment must match the server configuration", async () => {
  const db = await setupDatabase();
  const account = adapterFixture();
  const environment = adapterFixture();
  assert.equal((await ingest(db, await makeRequest(payload({ account_id: "acct-other-001" })), account.adapter)).reason, "webhook_provider_account_mismatch");
  assert.equal(account.calls.normalize, 0);
  assert.equal((await ingest(db, await makeRequest(payload({ environment: "live" })), environment.adapter)).reason, "webhook_environment_mismatch");
  assert.equal(environment.calls.normalize, 0);
  db.close();
});

test("payload order ID is ignored; provider checkout identity selects the internal order", async () => {
  const db = await setupDatabase();
  const { adapter } = adapterFixture();
  const supplied = payload({ order_id: "attacker-selected-order-999" });
  const result = await ingest(db, await makeRequest(supplied), adapter);
  assert.equal(result.orderId, ORDER.orderId);
  assert.notEqual(result.orderId, supplied.order_id);
  db.close();
});

test("captured amount and currency must match the immutable order snapshot", async () => {
  const db = await setupDatabase();
  const amount = adapterFixture();
  const currency = adapterFixture();
  const wrongAmount = payload({ data: { checkout_id: "checkout-webhook-001", amount_minor: 1, currency: "USD" } });
  const wrongCurrency = payload({ data: { checkout_id: "checkout-webhook-001", amount_minor: 2900, currency: "EUR" } });
  assert.equal((await ingest(db, await makeRequest(wrongAmount), amount.adapter)).reason, "webhook_amount_mismatch");
  assert.equal((await ingest(db, await makeRequest(wrongCurrency), currency.adapter)).reason, "webhook_currency_mismatch");
  assert.equal((await db.prepare("SELECT count(*) AS n FROM payment_events").first()).n, 0);
  db.close();
});

test("duplicate delivery is idempotent and changed event bytes conflict", async () => {
  const db = await setupDatabase();
  const { adapter } = adapterFixture();
  const first = await ingest(db, await makeRequest(), adapter);
  assert.equal(first.accepted, true);
  assert.equal(first.duplicate, false);
  const duplicate = await ingest(db, await makeRequest(), adapter, NOW + 60_000);
  assert.equal(duplicate.accepted, true);
  assert.equal(duplicate.duplicate, true);
  const changed = await ingest(db, await makeRequest(payload({ created_at: "2026-12-06T09:59:30.000Z" })), adapter);
  assert.equal(changed.accepted, false);
  assert.equal(changed.status, 409);
  assert.equal(changed.reason, "payment_event_identity_conflict");
  db.close();
});

test("authentic unsupported events are acknowledged without payment ledger writes", async () => {
  const db = await setupDatabase();
  const { adapter, calls } = adapterFixture();
  const result = await ingest(db, await makeRequest(payload({ type: "customer.updated" })), adapter);
  assert.equal(result.accepted, true);
  assert.equal(result.ignored, true);
  assert.equal(result.status, 202);
  assert.equal(calls.normalize, 1);
  assert.equal((await db.prepare("SELECT count(*) AS n FROM payment_events").first()).n, 0);
  db.close();
});

test("method and request-body limits fail closed", async () => {
  const db = await setupDatabase();
  const { adapter } = adapterFixture();
  const tooLarge = await makeRequest(payload({ note: "x".repeat(3000) }));
  assert.equal((await ingest(db, tooLarge, adapter, NOW, { maxBodyBytes: 1024 })).status, 413);
  const get = new Request("https://webhooks.example.test/provider", { method: "GET" });
  assert.equal((await ingest(db, get, adapter)).status, 405);
  db.close();
});

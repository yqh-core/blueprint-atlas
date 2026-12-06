import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createCommerceOrder, attachCommerceCheckoutSession, recordPaymentEvent,
  settleVerifiedPaidOrder, listCommerceOrdersForLicensee
} from "../lib/d1-commerce-repository.mjs";
import { listDownloadHistoryForLicensee } from "../lib/d1-commerce-lifecycle-repository.mjs";
import { resolveLicenseeContext } from "../lib/licensee-auth-context.mjs";
import { handlePrivateSourceDownload } from "../lib/private-source-delivery-handler.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migration = await readFile(path.join(root, "migrations/0001_commerce_ledger.sql"), "utf8");
const provider = "paddle";
const providerAccountId = "acct-download-test";
const environment = "test";
const now = Date.parse("2026-12-06T11:30:00Z");
const nowIso = new Date(now).toISOString();
const identityKey = "0123456789abcdef0123456789abcdef";
const authConfig = {
  sessionVerifier: { verifySession: async request => ({ iss: "https://identity.example", aud: "blueprint-atlas", sub: request.headers.get("x-test-subject") || "buyer-a", exp: Math.floor(now / 1000) + 3600 }) },
  identityKey, expectedIssuer: "https://identity.example", expectedAudience: "blueprint-atlas"
};
const packageManifest = {
  id: "sample-kit", version: "1.2.3",
  commercial: { commercialLicense: "granted", licenseVersion: "1.0.0" },
  provenance: { source: { publisherAttestation: "confirmed" }, rights: { externalUse: "granted" } }
};
const zipBytes = new TextEncoder().encode("verified-private-zip-payload");
const digest = await globalThis.crypto.subtle.digest("SHA-256", zipBytes);
const sha256 = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
const artifact = {
  schemaVersion: "1.0.0", packageId: "sample-kit", packageVersion: "1.2.3",
  licenseVersion: "1.0.0", sourceCommit: "a".repeat(40),
  objectKey: "private/blueprints/sample-kit/1.2.3/" + sha256 + ".zip",
  sha256, bytes: zipBytes.byteLength, status: "available", createdAt: nowIso
};

function database() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(migration);
  const db = {
    prepare(sql) {
      let statement;
      let values = [];
      const prepared = {
        bind(...args) { statement = sqlite.prepare(sql); values = args; return prepared; },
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

async function licenseeId(subject) {
  const request = new Request("https://atlas.example/api/private-download", { headers: { "x-test-subject": subject } });
  const result = await resolveLicenseeContext({ request, ...authConfig, now });
  assert.equal(result.authenticated, true);
  return result.licenseeId;
}

async function seedPaidDownloadOrder(db, subject, suffix) {
  const licensee = await licenseeId(subject);
  const order = {
    orderId: "dl-order-" + suffix, licenseeId: licensee,
    skuId: "single-project-commercial", packageId: packageManifest.id,
    packageVersion: packageManifest.version, licenseVersion: packageManifest.commercial.licenseVersion,
    amountMinor: 2900, currency: "USD", createdAt: nowIso, updatedAt: nowIso
  };
  assert.equal((await createCommerceOrder({ db, order })).created, true);
  assert.equal((await attachCommerceCheckoutSession({
    db, orderId: order.orderId, provider, providerAccountId, environment,
    providerCheckoutId: "dl-checkout-" + suffix, attachedAt: nowIso
  })).attached, true);
  const payment = {
    schemaVersion: "1.0.0", provider, providerAccountId, environment,
    eventId: "dl-event-" + suffix, eventType: "payment.succeeded", orderId: order.orderId,
    occurredAt: nowIso, receivedAt: nowIso, payloadSha256: "c".repeat(64),
    processingStatus: "received", amountMinor: order.amountMinor, currency: order.currency
  };
  assert.equal((await recordPaymentEvent({ db, event: payment })).recorded, true);
  const grant = {
    schemaVersion: "1.0.0", grantId: "dl-grant-" + suffix, status: "active",
    packageId: order.packageId, packageVersion: order.packageVersion,
    licenseVersion: order.licenseVersion, licenseeId: licensee,
    permissions: { sourceDownload: true, commercialUse: true },
    issuedAt: nowIso, orderId: order.orderId,
    paymentProvider: provider, paymentEventId: payment.eventId
  };
  assert.equal((await settleVerifiedPaidOrder({ db, provider, eventId: payment.eventId, processedAt: nowIso, grant, packageManifest })).settled, true);
  return { order, grant, licensee };
}

function fakeBucket({ body = zipBytes, storedSize = zipBytes.byteLength, objectSha256 = sha256, missing = false } = {}) {
  const bytes = body instanceof Uint8Array ? body : new Uint8Array(body);
  return {
    calls: 0,
    async get(key) {
      this.calls += 1;
      if (missing) return null;
      assert.equal(key, artifact.objectKey);
      return {
        size: storedSize,
        checksums: { sha256: Uint8Array.from(objectSha256.match(/../g).map(pair => parseInt(pair, 16))).buffer },
        customMetadata: {
          sha256: objectSha256, packageId: artifact.packageId,
          packageVersion: artifact.packageVersion, licenseVersion: artifact.licenseVersion
        },
        etag: '"private-etag"',
        body: new ReadableStream({
          start(controller) { controller.enqueue(bytes); controller.close(); }
        })
      };
    }
  };
}

let idCounter = 0;
function idFactory() { idCounter += 1; return "download-event-" + String(idCounter).padStart(3, "0"); }
function args(db, order, grant, overrides = {}) {
  return {
    request: new Request("https://atlas.example/api/private-download?licenseeId=forged-owner", { headers: { "x-test-subject": "buyer-a" } }),
    params: { orderId: order.orderId, grantId: grant.grantId },
    db, bucket: fakeBucket(),
    ...authConfig,
    loadDeliveryScope: async () => ({ packageManifest, artifact }),
    now, rateLimit: 5, idFactory,
    ...overrides
  };
}

test("private download derives owner from trusted session, streams only the paid exact-scope artifact and records completion", async () => {
  const { db, sqlite, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "001");
  const bucket = fakeBucket();
  const response = await handlePrivateSourceDownload(args(db, order, grant, { bucket }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "private, no-store, max-age=0");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(response.headers.get("Content-Disposition"), 'attachment; filename="sample-kit-1.2.3.zip"');
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), zipBytes);
  assert.equal(bucket.calls, 1);
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.deepEqual(history.map(x => x.action), ["completed", "streamed", "authorized", "requested"]);
  assert.equal(history[0].bytes_sent, zipBytes.byteLength);
  assert.ok(history.every(x => x.licensee_id === undefined));
  assert.equal(sqlite.prepare("SELECT count(*) AS count FROM download_attempt_events").get().count, 4);
  close();
});

test("unauthenticated request is rejected before database or storage access", async () => {
  const { db, close } = database();
  let reads = 0;
  const { order, grant } = await seedPaidDownloadOrder(db, "buyer-a", "002");
  const result = await handlePrivateSourceDownload(args(db, order, grant, {
    request: new Request("https://atlas.example/api/private-download"),
    sessionVerifier: { verifySession: async () => { throw new Error("invalid session"); } },
    bucket: { get: async () => { reads += 1; return null; } }
  }));
  assert.equal(result.status, 401);
  assert.equal(reads, 0);
  close();
});

test("foreign account order/grant identifiers return the same not-found response and never resolve artifacts", async () => {
  const { db, close } = database();
  await seedPaidDownloadOrder(db, "buyer-b", "003");
  const foreign = await (async () => {
    const licensee = await licenseeId("buyer-b");
    const list = await listCommerceOrdersForLicensee({ db, authenticatedLicenseeId: licensee });
    return list.orders[0];
  })();
  let resolved = false;
  const response = await handlePrivateSourceDownload(args(db, foreign, { grantId: "dl-grant-003" }, {
    loadDeliveryScope: async () => { resolved = true; return { packageManifest, artifact }; }
  }));
  assert.equal(response.status, 404);
  assert.equal(resolved, false);
  close();
});

test("a query-string licensee ID cannot override trusted session ownership", async () => {
  const { db, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "004");
  const response = await handlePrivateSourceDownload(args(db, order, grant, {
    request: new Request("https://atlas.example/api/private-download?licenseeId=forged-owner", { headers: { "x-test-subject": "buyer-a" } })
  }));
  assert.equal(response.status, 200);
  await response.arrayBuffer();
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.equal(history.length, 4);
  assert.ok(history.every(x => x.action !== "denied"));
  close();
});

test("rate limit denies the next request before object reads and appends a denial event", async () => {
  const { db, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "005");
  const first = await handlePrivateSourceDownload(args(db, order, grant, { rateLimit: 1 }));
  assert.equal(first.status, 200);
  await first.arrayBuffer();
  const bucket = fakeBucket();
  const second = await handlePrivateSourceDownload(args(db, order, grant, { rateLimit: 1, bucket }));
  assert.equal(second.status, 429);
  assert.equal(bucket.calls, 0);
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.ok(history.some(x => x.action === "denied" && x.reason_code === "download_rate_limit_exceeded"));
  close();
});

test("withdrawn artifacts and grants revoked during scope resolution fail closed before private reads", async () => {
  const { db, close } = database();
  const { order, grant } = await seedPaidDownloadOrder(db, "buyer-a", "006");
  const bucket = fakeBucket();
  const withdrawn = await handlePrivateSourceDownload(args(db, order, grant, {
    bucket, loadDeliveryScope: async () => ({ packageManifest, artifact: { ...artifact, status: "withdrawn", withdrawnAt: nowIso } })
  }));
  assert.equal(withdrawn.status, 404);
  assert.equal(bucket.calls, 0);

  const racedBucket = fakeBucket();
  const revokedDuringResolution = await handlePrivateSourceDownload(args(db, order, grant, {
    bucket: racedBucket,
    loadDeliveryScope: async () => {
      db.prepare("UPDATE entitlement_grants SET status='revoked' WHERE grant_id=?").bind(grant.grantId).run();
      return { packageManifest, artifact };
    }
  }));
  assert.equal(revokedDuringResolution.status, 403);
  assert.equal(racedBucket.calls, 0);
  close();
});

test("missing R2 object returns safe 404 and records a failed attempt", async () => {
  const { db, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "007");
  const response = await handlePrivateSourceDownload(args(db, order, grant, { bucket: fakeBucket({ missing: true }) }));
  assert.equal(response.status, 404);
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.deepEqual(history.map(x => x.action), ["failed", "authorized", "requested"]);
  close();
});

test("short object streams are aborted rather than marked completed", async () => {
  const { db, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "008");
  const smaller = zipBytes.slice(0, zipBytes.byteLength - 2);
  const bucket = fakeBucket({ body: smaller, storedSize: zipBytes.byteLength });
  const response = await handlePrivateSourceDownload(args(db, order, grant, { bucket }));
  assert.equal(response.status, 200);
  await assert.rejects(() => response.arrayBuffer());
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.ok(history.some(x => x.action === "failed" && x.reason_code === "source_stream_size_mismatch"));
  assert.equal(history.some(x => x.action === "completed"), false);
  close();
});

test("non-GET methods are rejected without invoking the session verifier", async () => {
  const { db, close } = database();
  let verified = false;
  const response = await handlePrivateSourceDownload({
    request: new Request("https://atlas.example/api/private-download", { method: "POST" }),
    db, bucket: fakeBucket(), sessionVerifier: { verifySession: async () => { verified = true; return {}; } }
  });
  assert.equal(response.status, 405);
  assert.equal(verified, false);
  close();
});


test("delivery scope is resolved again before R2 read so a withdrawn artifact cannot use a stale snapshot", async () => {
  const { db, close } = database();
  const { order, grant, licensee } = await seedPaidDownloadOrder(db, "buyer-a", "withdrawal-recheck");
  const bucket = fakeBucket();
  let resolutionCount = 0;
  const result = await handlePrivateSourceDownload(args(db, order, grant, {
    bucket,
    loadDeliveryScope: async () => {
      resolutionCount++;
      return resolutionCount === 1 ? { packageManifest, artifact } : null;
    }
  }));

  assert.equal(result.status, 404);
  assert.equal(resolutionCount, 2);
  assert.equal(bucket.calls, 0);
  const history = await listDownloadHistoryForLicensee({ db, authenticatedLicenseeId: licensee });
  assert.ok(history.some(event => event.action === "denied"
    && event.reason_code === "source_artifact_not_available"));
  assert.equal(history.some(event => event.action === "authorized"), false);
  close();
});

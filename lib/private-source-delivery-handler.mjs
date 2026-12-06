import { resolveLicenseeContext } from "./licensee-auth-context.mjs";
import { getCommerceOrderForLicensee, getEntitlementGrantForLicensee } from "./d1-commerce-repository.mjs";
import { appendDownloadAttemptEvent, consumeDownloadRateLimit } from "./d1-commerce-lifecycle-repository.mjs";
import { authorizeSourceDownload } from "./source-delivery.mjs";
import { readAuthorizedSourceObject } from "./private-source-object-store.mjs";
import { createPrivateSourceResponse } from "./private-source-response.mjs";

const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const SHA256 = /^[a-f0-9]{64}$/;
const PAID_ORDER_STATES = new Set(["paid", "partially_refunded"]);

function response(status, message, headers = {}) {
  return new Response(message, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "Pragma": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...headers
    }
  });
}

function createId(idFactory) {
  try {
    const value = idFactory();
    return ID.test(value || "") ? value : null;
  } catch {
    return null;
  }
}

function safeReason(value) {
  return typeof value === "string" && /^[a-z][a-z0-9._-]{1,95}$/.test(value)
    ? value
    : "source_delivery_denied";
}

function normalizeNow(now) {
  const value = now instanceof Date ? now.getTime() : now;
  if (!Number.isFinite(value)) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? { ms: value, iso: date.toISOString() } : null;
}

async function auditEvent({ db, licenseeId, attemptId, order, grant, eventId, sequenceNo, action, occurredAt, artifactSha256, bytesSent, reasonCode }) {
  const event = {
    eventId, attemptId, sequenceNo,
    orderId: order.orderId, grantId: grant.grantId,
    packageId: order.packageId, packageVersion: order.packageVersion,
    licenseVersion: order.licenseVersion, action, occurredAt,
    ...(SHA256.test(artifactSha256 || "") ? { artifactSha256 } : {}),
    ...(bytesSent === undefined ? {} : { bytesSent }),
    ...(reasonCode ? { reasonCode: safeReason(reasonCode) } : {})
  };
  try {
    return await appendDownloadAttemptEvent({ db, authenticatedLicenseeId: licenseeId, event });
  } catch {
    return { recorded: false, reason: "download_audit_unavailable" };
  }
}

function auditedBody({ body, expectedBytes, appendTerminalEvent }) {
  const reader = body.getReader();
  let sent = 0;
  let terminal = false;

  async function finish(action, reasonCode) {
    if (terminal) return false;
    terminal = true;
    try {
      return await appendTerminalEvent({ action, bytesSent: sent, reasonCode });
    } catch {
      return false;
    }
  }

  return new ReadableStream({
    async pull(controller) {
      if (terminal) return;
      try {
        const part = await reader.read();
        if (part.done) {
          if (sent !== expectedBytes) {
            await finish("failed", "source_stream_size_mismatch");
            controller.error(new Error("Private source stream size mismatch."));
            return;
          }
          const recorded = await finish("completed");
          if (!recorded) {
            controller.error(new Error("Private source completion audit failed."));
            return;
          }
          controller.close();
          return;
        }
        const chunk = part.value instanceof Uint8Array ? part.value : new Uint8Array(part.value);
        if (sent + chunk.byteLength > expectedBytes) {
          try { await reader.cancel(); } catch {}
          await finish("failed", "source_stream_size_mismatch");
          controller.error(new Error("Private source stream exceeded its declared size."));
          return;
        }
        sent += chunk.byteLength;
        controller.enqueue(chunk);
      } catch {
        await finish("failed", "source_stream_failed");
        controller.error(new Error("Private source stream failed."));
      }
    },
    async cancel(reason) {
      if (terminal) return;
      try { await reader.cancel(reason); } catch {}
      await finish("failed", "client_aborted");
    }
  }, { highWaterMark: 0 });
}

/**
 * Route-ready private source download handler. It deliberately is not mounted
 * by worker.js: production authentication, D1/R2 bindings and rights approval
 * remain separate rollout gates.
 *
 * Route parameters contain only orderId/grantId and optional projectId/seatId.
 * Licensee identity is derived exclusively from the injected trusted session verifier.
 */
export async function handlePrivateSourceDownload({
  request, params, db, bucket, sessionVerifier, identityKey,
  expectedIssuer, expectedAudience, loadDeliveryScope,
  now = Date.now(), rateLimit = 5, rateWindowMs = 60000,
  idFactory = () => globalThis.crypto?.randomUUID?.()
} = {}) {
  if (!request || typeof request.headers?.get !== "function") return response(400, "Invalid request.");
  if (request.method !== "GET") return response(405, "Method not allowed.", { Allow: "GET" });
  const orderId = params?.orderId;
  const grantId = params?.grantId;
  if (!ID.test(orderId || "") || !ID.test(grantId || "")) return response(404, "Source artifact was not found.");
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function"
    || !bucket || typeof bucket.get !== "function" || typeof loadDeliveryScope !== "function") {
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!Number.isInteger(rateLimit) || rateLimit < 1 || rateLimit > 100
    || !Number.isSafeInteger(rateWindowMs) || rateWindowMs < 1000 || rateWindowMs > 3600000) {
    return response(503, "Source delivery is temporarily unavailable.");
  }
  const clock = normalizeNow(now);
  if (!clock) return response(503, "Source delivery is temporarily unavailable.");

  const identity = await resolveLicenseeContext({
    request, sessionVerifier, identityKey, expectedIssuer, expectedAudience, now: clock.ms
  });
  if (!identity.authenticated) return response(401, "Authentication is required.");

  let order;
  let grant;
  try {
    [order, grant] = await Promise.all([
      getCommerceOrderForLicensee({ db, orderId, authenticatedLicenseeId: identity.licenseeId }),
      getEntitlementGrantForLicensee({ db, grantId, authenticatedLicenseeId: identity.licenseeId })
    ]);
  } catch {
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!order || !grant || grant.orderId !== order.orderId
    || grant.licenseeId !== identity.licenseeId || order.licenseeId !== identity.licenseeId
    || grant.packageId !== order.packageId || grant.packageVersion !== order.packageVersion
    || grant.licenseVersion !== order.licenseVersion) {
    return response(404, "Source artifact was not found.");
  }

  const attemptId = createId(idFactory);
  if (!attemptId) return response(503, "Source delivery is temporarily unavailable.");
  const eventId = () => createId(idFactory);
  const occurredAt = clock.iso;
  const base = { db, licenseeId: identity.licenseeId, attemptId, order, grant, occurredAt };
  const record = async (sequenceNo, action, extra = {}) => {
    const id = eventId();
    if (!id) return { recorded: false, reason: "download_event_id_unavailable" };
    return auditEvent({ ...base, eventId: id, sequenceNo, action, ...extra });
  };

  const requested = await record(1, "requested");
  if (!requested.recorded) return response(503, "Source delivery is temporarily unavailable.");

  const deny = async (status, reasonCode, headers = {}) => {
    await record(2, "denied", { reasonCode });
    return response(status, status === 404 ? "Source artifact was not found." : "Source download is not authorized.", headers);
  };

  if (!PAID_ORDER_STATES.has(order.status)) return deny(403, "order_not_paid");
  if (grant.status !== "active") return deny(403, "grant_not_active");

  let scope;
  try {
    scope = await loadDeliveryScope({
      packageId: order.packageId,
      packageVersion: order.packageVersion,
      licenseVersion: order.licenseVersion
    });
  } catch {
    await record(2, "failed", { reasonCode: "delivery_scope_unavailable" });
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!scope?.packageManifest || !scope?.artifact) return deny(404, "source_artifact_not_available");

  let authorization = authorizeSourceDownload({
    grant, packageManifest: scope.packageManifest, artifact: scope.artifact,
    licenseeId: identity.licenseeId, projectId: params?.projectId,
    seatId: params?.seatId, now: new Date(clock.ms)
  });
  if (!authorization.allowed) {
    const missing = ["source_artifact_not_available", "source_artifact_withdrawn"].includes(authorization.reason);
    return deny(missing ? 404 : 403, authorization.reason);
  }

  const windowStart = new Date(Math.floor(clock.ms / rateWindowMs) * rateWindowMs).toISOString();
  let quota;
  try {
    quota = await consumeDownloadRateLimit({
      db, authenticatedLicenseeId: identity.licenseeId,
      windowStart, now: occurredAt, limit: rateLimit
    });
  } catch {
    await record(2, "failed", { reasonCode: "download_rate_limit_unavailable", artifactSha256: authorization.sha256 });
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!quota.allowed) return deny(429, "download_rate_limit_exceeded", { "Retry-After": String(Math.max(1, Math.ceil(rateWindowMs / 1000))) });

  let currentOrder;
  let currentGrant;
  try {
    [currentOrder, currentGrant] = await Promise.all([
      getCommerceOrderForLicensee({ db, orderId, authenticatedLicenseeId: identity.licenseeId }),
      getEntitlementGrantForLicensee({ db, grantId, authenticatedLicenseeId: identity.licenseeId })
    ]);
  } catch {
    await record(2, "failed", { artifactSha256: authorization.sha256, reasonCode: "entitlement_recheck_unavailable" });
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!currentOrder || !currentGrant || !PAID_ORDER_STATES.has(currentOrder.status)
    || currentGrant.status !== "active" || currentGrant.orderId !== currentOrder.orderId
    || currentOrder.orderId !== order.orderId || currentGrant.grantId !== grant.grantId
    || currentOrder.licenseeId !== identity.licenseeId || currentGrant.licenseeId !== identity.licenseeId
    || currentOrder.packageId !== order.packageId || currentOrder.packageVersion !== order.packageVersion
    || currentOrder.licenseVersion !== order.licenseVersion
    || currentGrant.packageId !== order.packageId || currentGrant.packageVersion !== order.packageVersion
    || currentGrant.licenseVersion !== order.licenseVersion) {
    return deny(403, "entitlement_changed_before_download");
  }
  order = currentOrder;
  grant = currentGrant;
  base.order = order;
  base.grant = grant;

  // Re-resolve the server-side delivery scope at the last possible point before
  // reading private storage. This makes an artifact withdrawal or rights mismatch
  // observed after the initial lookup fail closed instead of using a stale snapshot.
  try {
    scope = await loadDeliveryScope({
      packageId: order.packageId,
      packageVersion: order.packageVersion,
      licenseVersion: order.licenseVersion
    });
  } catch {
    await record(2, "failed", { artifactSha256: authorization.sha256, reasonCode: "artifact_recheck_unavailable" });
    return response(503, "Source delivery is temporarily unavailable.");
  }
  if (!scope?.packageManifest || !scope?.artifact) return deny(404, "source_artifact_not_available");

  authorization = authorizeSourceDownload({
    grant, packageManifest: scope.packageManifest, artifact: scope.artifact,
    licenseeId: identity.licenseeId, projectId: params?.projectId,
    seatId: params?.seatId, now: new Date(clock.ms)
  });
  if (!authorization.allowed) {
    const missing = ["source_artifact_not_available", "source_artifact_withdrawn"].includes(authorization.reason);
    return deny(missing ? 404 : 403, authorization.reason);
  }

  const authorized = await record(2, "authorized", { artifactSha256: authorization.sha256 });
  if (!authorized.recorded) return response(503, "Source delivery is temporarily unavailable.");

  let objectResult;
  try {
    objectResult = await readAuthorizedSourceObject({ bucket, authorization });
  } catch {
    objectResult = { found: false, reason: "private_source_storage_unavailable" };
  }
  if (!objectResult?.found) {
    await record(3, "failed", { artifactSha256: authorization.sha256, reasonCode: objectResult?.reason || "source_object_unavailable" });
    return createPrivateSourceResponse({ authorization, objectResult });
  }

  const streamed = await record(3, "streamed", { artifactSha256: authorization.sha256, bytesSent: 0 });
  if (!streamed.recorded) {
    try { await objectResult.body.cancel(); } catch {}
    return response(503, "Source delivery is temporarily unavailable.");
  }

  const body = auditedBody({
    body: objectResult.body,
    expectedBytes: objectResult.bytes,
    appendTerminalEvent: async ({ action, bytesSent, reasonCode }) => {
      const terminalId = eventId();
      if (!terminalId) return false;
      const result = await auditEvent({
        ...base, eventId: terminalId, sequenceNo: 4,
        action, occurredAt: new Date(Math.max(clock.ms, Date.now())).toISOString(),
        artifactSha256: authorization.sha256, bytesSent, reasonCode
      });
      return result.recorded === true;
    }
  });
  return createPrivateSourceResponse({
    authorization,
    objectResult: { ...objectResult, body }
  });
}

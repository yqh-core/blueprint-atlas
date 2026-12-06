const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const PACKAGE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const SHA256 = /^[a-f0-9]{64}$/;
const PROVIDER = /^[a-z][a-z0-9-]{1,31}$/;
const DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;
const ACTIONS = new Set([
  "payment.refund.partial", "payment.refund.full",
  "payment.dispute.opened", "payment.dispute.won",
  "payment.dispute.lost", "payment.chargeback"
]);
const deny = reason => ({ applied: false, reason });
function requireDb(db) {
  if (!db || typeof db.prepare !== "function") throw new TypeError("A D1-compatible database binding is required.");
}

/**
 * Apply a provider-normalized refund/dispute/chargeback outcome. Raw webhook
 * signature verification and provider-account checks must happen upstream.
 * Order state, event finalization, grant state, audit and outbox are one D1 batch.
 */
export async function applyVerifiedCommerceLifecycleEvent({
  db, provider, eventId, processedAt, auditId, outboxId
} = {}) {
  requireDb(db);
  if (typeof db.batch !== "function") throw new TypeError("A transactional D1 batch binding is required.");
  if (!PROVIDER.test(provider || "") || !ID.test(eventId || "") || !DATE.test(processedAt || "")
    || !ID.test(auditId || "") || !ID.test(outboxId || "")) return deny("lifecycle_input_invalid");

  const event = await db.prepare("SELECT * FROM payment_events WHERE provider=? AND event_id=?")
    .bind(provider,eventId).first();
  if (!event) return deny("lifecycle_event_not_found");
  if (event.processing_status === "processed") {
    const audit = await db.prepare("SELECT audit_id FROM commerce_audit_events WHERE provider=? AND event_id=?")
      .bind(provider,eventId).first();
    return audit ? { applied: true, duplicate: true, auditId: audit.audit_id } : deny("lifecycle_event_already_processed_without_audit");
  }
  if (event.processing_status !== "received" || !ACTIONS.has(event.event_type)) return deny("lifecycle_event_not_applicable");
  const eventOccurredAtMs = Date.parse(event.occurred_at);
  if (!Number.isFinite(eventOccurredAtMs)) return deny("lifecycle_event_time_invalid");
  if (!event.currency || !/^[A-Z]{3}$/.test(event.currency)) return deny("lifecycle_currency_missing");
  if (["payment.refund.partial","payment.refund.full"].includes(event.event_type)
    && (!Number.isSafeInteger(event.refund_amount_minor) || event.refund_amount_minor < 1)) return deny("refund_amount_missing");

  let orderStatement;
  if (event.event_type === "payment.refund.partial" || event.event_type === "payment.refund.full") {
    orderStatement = db.prepare(`UPDATE commerce_orders
      SET refunded_amount_minor=refunded_amount_minor+?,
          status=CASE WHEN refunded_amount_minor+? >= amount_minor THEN 'refunded' ELSE 'partially_refunded' END,
          refunded_at=CASE WHEN refunded_amount_minor+? >= amount_minor THEN ? ELSE refunded_at END,
          updated_at=?,last_provider_event_at=?,last_provider_event_id=?
      WHERE order_id=? AND currency=? AND status IN ('paid','partially_refunded')
        AND ? <= amount_minor-refunded_amount_minor
        AND (? != 'payment.refund.full' OR ? = amount_minor-refunded_amount_minor)
        AND (? > COALESCE(last_provider_event_at,0))
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND order_id=?
          AND processing_status='received' AND event_type IN ('payment.refund.partial','payment.refund.full')
          AND refund_amount_minor=? AND currency=?)`)
      .bind(event.refund_amount_minor,event.refund_amount_minor,event.refund_amount_minor,processedAt,
        processedAt,eventOccurredAtMs,eventId,event.order_id,event.currency,event.refund_amount_minor,
        event.event_type,event.refund_amount_minor,eventOccurredAtMs,provider,eventId,event.order_id,
        event.refund_amount_minor,event.currency);
  } else if (event.event_type === "payment.dispute.opened") {
    orderStatement = db.prepare(`UPDATE commerce_orders
      SET status='disputed',disputed_at=?,updated_at=?,last_provider_event_at=?,last_provider_event_id=?
      WHERE order_id=? AND currency=? AND status IN ('paid','partially_refunded')
        AND ? > COALESCE(last_provider_event_at,0)
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND order_id=?
          AND processing_status='received' AND event_type='payment.dispute.opened' AND currency=?)`)
      .bind(processedAt,processedAt,eventOccurredAtMs,eventId,event.order_id,event.currency,eventOccurredAtMs,
        provider,eventId,event.order_id,event.currency);
  } else if (event.event_type === "payment.dispute.won") {
    orderStatement = db.prepare(`UPDATE commerce_orders
      SET status=CASE WHEN refunded_amount_minor>0 THEN 'partially_refunded' ELSE 'paid' END,
          updated_at=?,last_provider_event_at=?,last_provider_event_id=?
      WHERE order_id=? AND currency=? AND status='disputed'
        AND ? > COALESCE(last_provider_event_at,0)
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND order_id=?
          AND processing_status='received' AND event_type='payment.dispute.won' AND currency=?)`)
      .bind(processedAt,eventOccurredAtMs,eventId,event.order_id,event.currency,eventOccurredAtMs,
        provider,eventId,event.order_id,event.currency);
  } else {
    const statusPredicate = event.event_type === "payment.dispute.lost"
      ? "status='disputed'"
      : "status IN ('paid','partially_refunded','disputed')";
    orderStatement = db.prepare(`UPDATE commerce_orders
      SET status='chargeback',chargeback_at=?,updated_at=?,last_provider_event_at=?,last_provider_event_id=?
      WHERE order_id=? AND currency=? AND ${statusPredicate}
        AND ? > COALESCE(last_provider_event_at,0)
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND order_id=?
          AND processing_status='received' AND event_type IN ('payment.dispute.lost','payment.chargeback') AND currency=?)`)
      .bind(processedAt,processedAt,eventOccurredAtMs,eventId,event.order_id,event.currency,eventOccurredAtMs,
        provider,eventId,event.order_id,event.currency);
  }

  const eventUpdate = db.prepare(`UPDATE payment_events
    SET processing_status='processed',processed_at=?,
        grant_id=(SELECT grant_id FROM entitlement_grants WHERE order_id=?)
    WHERE provider=? AND event_id=? AND processing_status='received'
      AND EXISTS (SELECT 1 FROM commerce_orders WHERE order_id=? AND last_provider_event_id=?)`)
    .bind(processedAt,event.order_id,provider,eventId,event.order_id,eventId);

  let grantUpdate;
  if (["payment.refund.partial","payment.refund.full","payment.dispute.lost","payment.chargeback"].includes(event.event_type)) {
    grantUpdate = db.prepare(`UPDATE entitlement_grants SET status='revoked',suspension_reason=NULL
      WHERE order_id=? AND status IN ('active','suspended')
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND processing_status='processed')
        AND EXISTS (SELECT 1 FROM commerce_orders WHERE order_id=? AND last_provider_event_id=? AND status IN ('refunded','chargeback'))`)
      .bind(event.order_id,provider,eventId,event.order_id,eventId);
  } else if (event.event_type === "payment.dispute.opened") {
    grantUpdate = db.prepare(`UPDATE entitlement_grants SET status='suspended',suspension_reason='payment_dispute_open'
      WHERE order_id=? AND status='active'
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND processing_status='processed')
        AND EXISTS (SELECT 1 FROM commerce_orders WHERE order_id=? AND last_provider_event_id=? AND status='disputed')`)
      .bind(event.order_id,provider,eventId,event.order_id,eventId);
  } else if (event.event_type === "payment.dispute.won") {
    grantUpdate = db.prepare(`UPDATE entitlement_grants SET status='active',suspension_reason=NULL
      WHERE order_id=? AND status='suspended' AND suspension_reason='payment_dispute_open'
        AND EXISTS (SELECT 1 FROM payment_events WHERE provider=? AND event_id=? AND processing_status='processed')
        AND EXISTS (SELECT 1 FROM commerce_orders WHERE order_id=? AND last_provider_event_id=? AND status IN ('paid','partially_refunded'))`)
      .bind(event.order_id,provider,eventId,event.order_id,eventId);
  } else {
    grantUpdate = db.prepare("SELECT 1 WHERE 0");
  }

  const details = JSON.stringify({
    ...(event.refund_amount_minor !== null ? { refundAmountMinor: event.refund_amount_minor } : {}),
    currency: event.currency
  });
  const auditInsert = db.prepare(`INSERT OR IGNORE INTO commerce_audit_events
    (audit_id,licensee_id,order_id,grant_id,provider,event_id,action,outcome,occurred_at,recorded_at,details_json)
    SELECT ?,o.licensee_id,o.order_id,(SELECT grant_id FROM entitlement_grants WHERE order_id=o.order_id),
      ?,?,?,'applied',?,?,?
    FROM commerce_orders o
    JOIN payment_events p ON p.order_id=o.order_id
    WHERE o.order_id=? AND o.last_provider_event_id=? AND p.provider=? AND p.event_id=? AND p.processing_status='processed'`)
    .bind(auditId,provider,eventId,event.event_type,event.occurred_at,processedAt,details,event.order_id,eventId,provider,eventId);

  const dedupeKey = provider + ":" + eventId + ":" + event.event_type;
  const outboxPayload = JSON.stringify({ orderId: event.order_id, provider, eventId, eventType: event.event_type });
  const outboxInsert = db.prepare(`INSERT OR IGNORE INTO commerce_outbox
    (outbox_id,dedupe_key,aggregate_type,aggregate_id,event_type,payload_json,status,attempt_count,max_attempts,available_at,created_at)
    SELECT ?,?,?,?, ?,?,'pending',0,8,?,?
    WHERE EXISTS (SELECT 1 FROM commerce_audit_events WHERE audit_id=?)`)
    .bind(outboxId,dedupeKey,"order",event.order_id,event.event_type,outboxPayload,processedAt,processedAt,auditId);

  let results;
  try {
    results = await db.batch([orderStatement,eventUpdate,grantUpdate,auditInsert,outboxInsert]);
  } catch {
    return deny("lifecycle_transaction_rolled_back");
  }
  if (results?.[1]?.meta?.changes !== 1) return deny("lifecycle_precondition_failed");
  return { applied: true, duplicate: false, auditId, grantChanges: results?.[2]?.meta?.changes || 0 };
}

/** Record one immutable download state transition. Never accept URLs, tokens or object keys. */
export async function appendDownloadAttemptEvent({ db, event, authenticatedLicenseeId } = {}) {
  requireDb(db);
  // Ownership is supplied by trusted server authentication context, never by event JSON.
  const allowed = new Set(["eventId","attemptId","sequenceNo","orderId","grantId","packageId","packageVersion","licenseVersion","artifactSha256","action","bytesSent","reasonCode","occurredAt"]);
  if (!event || typeof event !== "object" || Object.keys(event).some(key => !allowed.has(key))
    || !ID.test(event.eventId || "") || !ID.test(event.attemptId || "") || !ID.test(authenticatedLicenseeId || "")
    || !Number.isSafeInteger(event.sequenceNo) || event.sequenceNo < 1
    || !PACKAGE.test(event.packageId || "") || !SEMVER.test(event.packageVersion || "") || !SEMVER.test(event.licenseVersion || "")
    || !["requested","authorized","denied","streamed","completed","failed"].includes(event.action)
    || !DATE.test(event.occurredAt || "")
    || (event.orderId !== undefined && !ID.test(event.orderId))
    || (event.grantId !== undefined && !ID.test(event.grantId))
    || (event.artifactSha256 !== undefined && !SHA256.test(event.artifactSha256))
    || (event.bytesSent !== undefined && (!Number.isSafeInteger(event.bytesSent) || event.bytesSent < 0))
    || (event.reasonCode !== undefined && !/^[a-z][a-z0-9._-]{1,95}$/.test(event.reasonCode))) {
    return { recorded: false, reason: "download_attempt_event_invalid" };
  }
  if (["authorized","streamed","completed"].includes(event.action) && (!event.orderId || !event.grantId || !event.artifactSha256)) {
    return { recorded: false, reason: "download_attempt_scope_required" };
  }
  const result = await db.prepare(`INSERT OR IGNORE INTO download_attempt_events
    (event_id,attempt_id,sequence_no,licensee_id,order_id,grant_id,package_id,package_version,license_version,
     artifact_sha256,action,bytes_sent,reason_code,occurred_at)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?
    WHERE (? IS NULL OR EXISTS (SELECT 1 FROM commerce_orders
      WHERE order_id=? AND licensee_id=? AND package_id=? AND package_version=? AND license_version=?))
      AND (? IS NULL OR EXISTS (SELECT 1 FROM entitlement_grants
      WHERE grant_id=? AND licensee_id=? AND order_id=? AND package_id=? AND package_version=? AND license_version=?))
      AND (? NOT IN ('authorized','streamed','completed') OR (
        EXISTS (SELECT 1 FROM commerce_orders WHERE order_id=? AND licensee_id=? AND status IN ('paid','partially_refunded'))
        AND EXISTS (SELECT 1 FROM entitlement_grants WHERE grant_id=? AND licensee_id=? AND order_id=? AND status='active')
      ))`)
    .bind(event.eventId,event.attemptId,event.sequenceNo,authenticatedLicenseeId,event.orderId ?? null,event.grantId ?? null,
      event.packageId,event.packageVersion,event.licenseVersion,event.artifactSha256 ?? null,event.action,
      event.bytesSent ?? null,event.reasonCode ?? null,event.occurredAt,
      event.orderId ?? null,event.orderId ?? null,authenticatedLicenseeId,event.packageId,event.packageVersion,event.licenseVersion,
      event.grantId ?? null,event.grantId ?? null,authenticatedLicenseeId,event.orderId ?? null,event.packageId,event.packageVersion,event.licenseVersion,
      event.action,event.orderId ?? null,authenticatedLicenseeId,event.grantId ?? null,authenticatedLicenseeId,event.orderId ?? null).run();
  if (result?.meta?.changes === 1) return { recorded: true, duplicate: false, eventId: event.eventId };
  const existing = await db.prepare("SELECT * FROM download_attempt_events WHERE event_id=? AND licensee_id=?")
    .bind(event.eventId,authenticatedLicenseeId).first();
  if (existing) {
    const same = existing.attempt_id === event.attemptId
      && existing.sequence_no === event.sequenceNo
      && existing.order_id === (event.orderId ?? null)
      && existing.grant_id === (event.grantId ?? null)
      && existing.package_id === event.packageId
      && existing.package_version === event.packageVersion
      && existing.license_version === event.licenseVersion
      && existing.artifact_sha256 === (event.artifactSha256 ?? null)
      && existing.action === event.action
      && existing.bytes_sent === (event.bytesSent ?? null)
      && existing.reason_code === (event.reasonCode ?? null)
      && existing.occurred_at === event.occurredAt;
    return same
      ? { recorded: true, duplicate: true, eventId: event.eventId }
      : { recorded: false, reason: "download_attempt_event_identity_conflict" };
  }
  return { recorded: false, reason: "download_attempt_scope_mismatch" };
}

/** Buyer-facing history query; the authenticated account is always part of the WHERE clause. */
export async function listDownloadHistoryForLicensee({ db, authenticatedLicenseeId, limit = 25 } = {}) {
  requireDb(db);
  if (!ID.test(authenticatedLicenseeId || "")) return [];
  const size = Number.isInteger(limit) ? Math.max(1,Math.min(100,limit)) : 25;
  const rows = await db.prepare(`SELECT event_id,attempt_id,sequence_no,order_id,grant_id,package_id,package_version,
    license_version,artifact_sha256,action,bytes_sent,reason_code,occurred_at
    FROM download_attempt_events WHERE licensee_id=? ORDER BY occurred_at DESC,event_id DESC LIMIT ?`)
    .bind(authenticatedLicenseeId,size).all();
  return rows?.results || [];
}

/** Atomic per-account fixed-window quota. Window IDs are supplied by trusted server time, not the browser. */
export async function consumeDownloadRateLimit({ db, authenticatedLicenseeId, windowStart, now, limit = 5 } = {}) {
  requireDb(db);
  if (!ID.test(authenticatedLicenseeId || "") || !DATE.test(windowStart || "") || !DATE.test(now || "")
    || !Number.isInteger(limit) || limit < 1 || limit > 100) return { allowed: false, reason: "download_rate_limit_input_invalid" };
  const row = await db.prepare(`INSERT INTO download_rate_buckets (licensee_id,window_start,attempt_count,updated_at)
    VALUES (?,?,1,?)
    ON CONFLICT (licensee_id,window_start) DO UPDATE SET attempt_count=attempt_count+1,updated_at=excluded.updated_at
    WHERE download_rate_buckets.attempt_count < ?
    RETURNING attempt_count`)
    .bind(authenticatedLicenseeId,windowStart,now,limit).first();
  return row ? { allowed: true, attemptCount: row.attempt_count } : { allowed: false, reason: "download_rate_limit_exceeded" };
}

/** Lease one ready or expired outbox item. A lease token fences stale workers from acknowledging it. */
export async function claimCommerceOutboxItem({ db, leaseToken, now, leaseExpiresAt } = {}) {
  requireDb(db);
  if (!ID.test(leaseToken || "") || !DATE.test(now || "") || !DATE.test(leaseExpiresAt || "")
    || Date.parse(leaseExpiresAt) <= Date.parse(now)) return null;
  return db.prepare(`UPDATE commerce_outbox
    SET status='processing',attempt_count=attempt_count+1,lease_token=?,lease_expires_at=?
    WHERE outbox_id=(
      SELECT outbox_id FROM commerce_outbox
      WHERE attempt_count < max_attempts AND
        ((status='pending' AND available_at<=?) OR (status='processing' AND lease_expires_at<=?))
      ORDER BY available_at,created_at,outbox_id LIMIT 1
    )
    RETURNING outbox_id,dedupe_key,aggregate_type,aggregate_id,event_type,payload_json,status,attempt_count,max_attempts,available_at,lease_expires_at`)
    .bind(leaseToken,leaseExpiresAt,now,now).first();
}

/** Acknowledge only the currently leased item. Old or competing workers cannot settle it. */
export async function completeCommerceOutboxItem({ db, outboxId, leaseToken, deliveredAt } = {}) {
  requireDb(db);
  if (!ID.test(outboxId || "") || !ID.test(leaseToken || "") || !DATE.test(deliveredAt || "")) return false;
  const result = await db.prepare(`UPDATE commerce_outbox SET status='delivered',delivered_at=?,lease_token=NULL,lease_expires_at=NULL
    WHERE outbox_id=? AND status='processing' AND lease_token=?`).bind(deliveredAt,outboxId,leaseToken).run();
  return result?.meta?.changes === 1;
}

/** Retry with a caller-computed backoff time, or move to dead letter after max attempts. */
export async function failCommerceOutboxItem({ db, outboxId, leaseToken, retryAt, failedAt, errorCode } = {}) {
  requireDb(db);
  if (!ID.test(outboxId || "") || !ID.test(leaseToken || "") || !DATE.test(retryAt || "") || !DATE.test(failedAt || "")
    || !/^[a-z][a-z0-9._-]{1,95}$/.test(errorCode || "")) return { updated: false, reason: "outbox_failure_input_invalid" };
  const result = await db.prepare(`UPDATE commerce_outbox
    SET status=CASE WHEN attempt_count>=max_attempts THEN 'dead' ELSE 'pending' END,
        available_at=?,last_error_code=?,lease_token=NULL,lease_expires_at=NULL
    WHERE outbox_id=? AND status='processing' AND lease_token=?`)
    .bind(retryAt,errorCode,outboxId,leaseToken).run();
  if (result?.meta?.changes !== 1) return { updated: false, reason: "outbox_lease_lost" };
  const row = await db.prepare("SELECT status,attempt_count FROM commerce_outbox WHERE outbox_id=?").bind(outboxId).first();
  return { updated: true, status: row.status, attemptCount: row.attempt_count };
}

/** Move exhausted workers whose final lease expired into the dead-letter state. */
export async function reapExhaustedCommerceOutboxItems({ db, now, limit = 100 } = {}) {
  requireDb(db);
  if (!DATE.test(now || "")) return { reaped: [], count: 0 };
  const size = Number.isInteger(limit) ? Math.max(1,Math.min(500,limit)) : 100;
  const result = await db.prepare(`UPDATE commerce_outbox
    SET status='dead',lease_token=NULL,lease_expires_at=NULL,
        last_error_code=COALESCE(last_error_code,'lease_expired_after_max_attempts')
    WHERE outbox_id IN (
      SELECT outbox_id FROM commerce_outbox
      WHERE status='processing' AND lease_expires_at<=? AND attempt_count>=max_attempts
      ORDER BY lease_expires_at,outbox_id LIMIT ?
    )
    RETURNING outbox_id`)
    .bind(now,size).all();
  const reaped = (result?.results || []).map(row => row.outbox_id);
  return { reaped, count: reaped.length };
}

/** Operator-only read model; findings are identifiers and reason codes, never PII or payloads. */
export async function listCommerceReconciliationFindings({ db, olderThan, limit = 50 } = {}) {
  requireDb(db);
  if (!DATE.test(olderThan || "")) return { paidWithoutGrant: [], staleEvents: [], deadOutbox: [] };
  const size = Number.isInteger(limit) ? Math.max(1,Math.min(200,limit)) : 50;
  const [paid,events,outbox] = await Promise.all([
    db.prepare(`SELECT order_id AS id,'paid_without_grant' AS reason,status FROM commerce_orders o
      WHERE status IN ('paid','partially_refunded') AND NOT EXISTS
        (SELECT 1 FROM entitlement_grants g WHERE g.order_id=o.order_id)
      ORDER BY updated_at LIMIT ?`).bind(size).all(),
    db.prepare(`SELECT provider||':'||event_id AS id,'stale_received_event' AS reason,processing_status AS status
      FROM payment_events WHERE processing_status='received' AND received_at<? ORDER BY received_at LIMIT ?`)
      .bind(olderThan,size).all(),
    db.prepare(`SELECT outbox_id AS id,'dead_outbox_item' AS reason,status FROM commerce_outbox
      WHERE status='dead' ORDER BY created_at LIMIT ?`).bind(size).all()
  ]);
  return { paidWithoutGrant: paid?.results || [], staleEvents: events?.results || [], deadOutbox: outbox?.results || [] };
}

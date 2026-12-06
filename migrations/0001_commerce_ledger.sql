PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS commerce_orders (
  order_id TEXT PRIMARY KEY,
  licensee_id TEXT NOT NULL,
  sku_id TEXT NOT NULL,
  package_id TEXT NOT NULL,
  package_version TEXT NOT NULL,
  license_version TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  currency TEXT NOT NULL CHECK (currency GLOB '[A-Z][A-Z][A-Z]'),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'partially_refunded', 'failed', 'canceled', 'refunded', 'disputed', 'chargeback')),
  provider TEXT,
  provider_account_id TEXT,
  provider_environment TEXT CHECK (provider_environment IS NULL OR provider_environment IN ('test','live')),
  provider_checkout_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  paid_at TEXT,
  refunded_at TEXT,
  disputed_at TEXT,
  chargeback_at TEXT,
  refunded_amount_minor INTEGER NOT NULL DEFAULT 0 CHECK (refunded_amount_minor >= 0 AND refunded_amount_minor <= amount_minor),
  last_provider_event_at INTEGER,
  last_provider_event_id TEXT,
  CHECK ((provider IS NULL) = (provider_checkout_id IS NULL)),
  CHECK ((provider IS NULL) = (provider_account_id IS NULL)),
  CHECK ((provider IS NULL) = (provider_environment IS NULL)),
  CHECK ((last_provider_event_at IS NULL) = (last_provider_event_id IS NULL)),
  CHECK (status NOT IN ('paid','partially_refunded','refunded','disputed','chargeback') OR paid_at IS NOT NULL),
  CHECK (status != 'partially_refunded' OR (refunded_amount_minor > 0 AND refunded_amount_minor < amount_minor)),
  CHECK (status != 'refunded' OR (refunded_at IS NOT NULL AND refunded_amount_minor = amount_minor)),
  CHECK (status != 'disputed' OR disputed_at IS NOT NULL),
  CHECK (status != 'chargeback' OR chargeback_at IS NOT NULL),
  UNIQUE (provider, provider_account_id, provider_environment, provider_checkout_id)
) STRICT;

CREATE TABLE IF NOT EXISTS payment_events (
  provider TEXT NOT NULL,
  event_id TEXT NOT NULL,
  provider_account_id TEXT NOT NULL CHECK (length(provider_account_id) BETWEEN 3 AND 128),
  environment TEXT NOT NULL CHECK (environment IN ('test','live')),
  event_type TEXT NOT NULL,
  order_id TEXT NOT NULL REFERENCES commerce_orders(order_id),
  occurred_at TEXT NOT NULL,
  received_at TEXT NOT NULL,
  payload_sha256 TEXT NOT NULL CHECK (length(payload_sha256) = 64 AND payload_sha256 NOT GLOB '*[^a-f0-9]*'),
  amount_minor INTEGER CHECK (amount_minor IS NULL OR amount_minor > 0),
  refund_amount_minor INTEGER CHECK (refund_amount_minor IS NULL OR refund_amount_minor > 0),
  currency TEXT CHECK (currency IS NULL OR currency GLOB '[A-Z][A-Z][A-Z]'),
  processing_status TEXT NOT NULL DEFAULT 'received' CHECK (processing_status IN ('received', 'processed', 'ignored', 'failed')),
  processed_at TEXT,
  grant_id TEXT,
  failure_code TEXT,
  PRIMARY KEY (provider, event_id),
  CHECK (event_type != 'payment.succeeded' OR (amount_minor IS NOT NULL AND currency IS NOT NULL)),
  CHECK (event_type NOT IN ('payment.refund.partial','payment.refund.full') OR (refund_amount_minor IS NOT NULL AND currency IS NOT NULL)),
  CHECK (processing_status != 'processed' OR processed_at IS NOT NULL),
  CHECK (processing_status != 'failed' OR failure_code IS NOT NULL)
) STRICT;

CREATE TABLE IF NOT EXISTS entitlement_grants (
  grant_id TEXT PRIMARY KEY,
  licensee_id TEXT NOT NULL,
  package_id TEXT NOT NULL,
  package_version TEXT NOT NULL,
  license_version TEXT NOT NULL,
  permissions_json TEXT NOT NULL CHECK (json_valid(permissions_json) AND json_type(permissions_json) = 'object'),
  max_projects INTEGER CHECK (max_projects IS NULL OR max_projects > 0),
  project_ids_json TEXT CHECK (project_ids_json IS NULL OR (json_valid(project_ids_json) AND json_type(project_ids_json) = 'array')),
  max_seats INTEGER CHECK (max_seats IS NULL OR max_seats > 0),
  seat_ids_json TEXT CHECK (seat_ids_json IS NULL OR (json_valid(seat_ids_json) AND json_type(seat_ids_json) = 'array')),
  issued_at TEXT NOT NULL,
  valid_from TEXT,
  expires_at TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'revoked')),
  suspension_reason TEXT CHECK (suspension_reason IS NULL OR suspension_reason GLOB '[a-z][a-z0-9._-]*'),
  order_id TEXT UNIQUE REFERENCES commerce_orders(order_id),
  payment_provider TEXT,
  payment_event_id TEXT,
  source_release_commit TEXT CHECK (source_release_commit IS NULL OR (length(source_release_commit) = 40 AND source_release_commit NOT GLOB '*[^a-f0-9]*')),
  CHECK ((max_projects IS NULL) = (project_ids_json IS NULL)),
  CHECK ((max_seats IS NULL) = (seat_ids_json IS NULL)),
  CHECK ((payment_provider IS NULL) = (payment_event_id IS NULL)),
  FOREIGN KEY (payment_provider, payment_event_id) REFERENCES payment_events(provider, event_id),
  CHECK ((status = 'suspended') = (suspension_reason IS NOT NULL)),
  CHECK (expires_at IS NULL OR expires_at > issued_at)
) STRICT;


-- Append-only records for provider/admin lifecycle actions and buyer-facing delivery history.
CREATE TABLE IF NOT EXISTS commerce_settlement_receipts (
  provider TEXT NOT NULL,event_id TEXT NOT NULL,
  order_id TEXT NOT NULL UNIQUE REFERENCES commerce_orders(order_id),
  grant_id TEXT NOT NULL UNIQUE REFERENCES entitlement_grants(grant_id),
  settled_at TEXT NOT NULL,PRIMARY KEY(provider,event_id),
  FOREIGN KEY(provider,event_id) REFERENCES payment_events(provider,event_id)
) STRICT;

CREATE TABLE IF NOT EXISTS commerce_audit_events (
  audit_id TEXT PRIMARY KEY,
  licensee_id TEXT NOT NULL,
  order_id TEXT NOT NULL REFERENCES commerce_orders(order_id),
  grant_id TEXT REFERENCES entitlement_grants(grant_id),
  provider TEXT,
  event_id TEXT,
  action TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('applied','ignored','rejected','reconciled')),
  reason_code TEXT,
  occurred_at TEXT NOT NULL,
  recorded_at TEXT NOT NULL,
  details_json TEXT NOT NULL CHECK (json_valid(details_json) AND json_type(details_json) = 'object'),
  FOREIGN KEY (provider,event_id) REFERENCES payment_events(provider,event_id),
  UNIQUE (provider,event_id,action)
) STRICT;

CREATE TABLE IF NOT EXISTS commerce_outbox (
  outbox_id TEXT PRIMARY KEY,
  dedupe_key TEXT NOT NULL UNIQUE,
  aggregate_type TEXT NOT NULL CHECK (aggregate_type IN ('order','grant','download')),
  aggregate_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  payload_json TEXT NOT NULL CHECK (json_valid(payload_json) AND json_type(payload_json) = 'object'),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','processing','delivered','dead')),
  attempt_count INTEGER NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
  max_attempts INTEGER NOT NULL DEFAULT 8 CHECK (max_attempts > 0),
  available_at TEXT NOT NULL,
  lease_token TEXT,
  lease_expires_at TEXT,
  created_at TEXT NOT NULL,
  delivered_at TEXT,
  last_error_code TEXT,
  CHECK ((status = 'processing') = (lease_token IS NOT NULL AND lease_expires_at IS NOT NULL)),
  CHECK (status = 'processing' OR (lease_token IS NULL AND lease_expires_at IS NULL)),
  CHECK ((status = 'delivered') = (delivered_at IS NOT NULL))
) STRICT;

CREATE TABLE IF NOT EXISTS download_attempt_events (
  event_id TEXT PRIMARY KEY,
  attempt_id TEXT NOT NULL,
  sequence_no INTEGER NOT NULL CHECK (sequence_no > 0),
  licensee_id TEXT NOT NULL,
  order_id TEXT REFERENCES commerce_orders(order_id),
  grant_id TEXT REFERENCES entitlement_grants(grant_id),
  package_id TEXT NOT NULL,
  package_version TEXT NOT NULL,
  license_version TEXT NOT NULL,
  artifact_sha256 TEXT,
  action TEXT NOT NULL CHECK (action IN ('requested','authorized','denied','streamed','completed','failed')),
  bytes_sent INTEGER CHECK (bytes_sent IS NULL OR bytes_sent >= 0),
  reason_code TEXT CHECK (reason_code IS NULL OR reason_code GLOB '[a-z][a-z0-9._-]*'),
  occurred_at TEXT NOT NULL,
  UNIQUE (attempt_id,sequence_no),
  CHECK (artifact_sha256 IS NULL OR (length(artifact_sha256)=64 AND artifact_sha256 NOT GLOB '*[^a-f0-9]*'))
) STRICT;

CREATE TABLE IF NOT EXISTS download_rate_buckets (
  licensee_id TEXT NOT NULL,
  window_start TEXT NOT NULL,
  attempt_count INTEGER NOT NULL CHECK (attempt_count > 0),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (licensee_id,window_start)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_commerce_audit_licensee_time
  ON commerce_audit_events (licensee_id, recorded_at DESC, audit_id DESC);
CREATE INDEX IF NOT EXISTS idx_download_history_licensee_time
  ON download_attempt_events (licensee_id, occurred_at DESC, event_id DESC);
CREATE INDEX IF NOT EXISTS idx_outbox_pending
  ON commerce_outbox (status, available_at, created_at);

CREATE TRIGGER IF NOT EXISTS commerce_audit_append_only_update
BEFORE UPDATE ON commerce_audit_events BEGIN
  SELECT RAISE(ABORT, 'commerce audit history is append-only');
END;
CREATE TRIGGER IF NOT EXISTS commerce_audit_append_only_delete
BEFORE DELETE ON commerce_audit_events BEGIN
  SELECT RAISE(ABORT, 'commerce audit history is append-only');
END;
CREATE TRIGGER IF NOT EXISTS download_attempt_append_only_update
BEFORE UPDATE ON download_attempt_events BEGIN
  SELECT RAISE(ABORT, 'download attempt history is append-only');
END;
CREATE TRIGGER IF NOT EXISTS download_attempt_append_only_delete
BEFORE DELETE ON download_attempt_events BEGIN
  SELECT RAISE(ABORT, 'download attempt history is append-only');
END;
CREATE TRIGGER IF NOT EXISTS download_attempt_scope_guard
BEFORE INSERT ON download_attempt_events
WHEN (NEW.order_id IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM commerce_orders WHERE order_id=NEW.order_id AND licensee_id=NEW.licensee_id
    AND package_id=NEW.package_id AND package_version=NEW.package_version AND license_version=NEW.license_version
)) OR (NEW.grant_id IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM entitlement_grants WHERE grant_id=NEW.grant_id AND licensee_id=NEW.licensee_id
    AND order_id=NEW.order_id AND package_id=NEW.package_id
    AND package_version=NEW.package_version AND license_version=NEW.license_version
))
BEGIN
  SELECT RAISE(ABORT, 'download attempt must match account, order and grant scope');
END;
CREATE TRIGGER IF NOT EXISTS commerce_outbox_identity_immutable
BEFORE UPDATE OF dedupe_key,aggregate_type,aggregate_id,event_type,payload_json,created_at ON commerce_outbox
BEGIN
  SELECT RAISE(ABORT, 'commerce outbox event identity is immutable');
END;

CREATE INDEX IF NOT EXISTS idx_commerce_orders_licensee_created
  ON commerce_orders (licensee_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_commerce_orders_status_updated
  ON commerce_orders (status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_payment_events_order_received
  ON payment_events (order_id, received_at DESC);
CREATE INDEX IF NOT EXISTS idx_entitlement_grants_licensee_status
  ON entitlement_grants (licensee_id, status);

CREATE TRIGGER IF NOT EXISTS commerce_order_checkout_identity_immutable
BEFORE UPDATE OF provider, provider_account_id, provider_environment, provider_checkout_id ON commerce_orders
WHEN OLD.provider IS NOT NULL AND (
  NEW.provider IS NOT OLD.provider OR NEW.provider_account_id IS NOT OLD.provider_account_id
  OR NEW.provider_environment IS NOT OLD.provider_environment OR NEW.provider_checkout_id IS NOT OLD.provider_checkout_id
)
BEGIN SELECT RAISE(ABORT, 'provider checkout identity is immutable once attached'); END;

CREATE TRIGGER IF NOT EXISTS commerce_order_snapshot_immutable
BEFORE UPDATE OF licensee_id, sku_id, package_id, package_version, license_version, amount_minor, currency
ON commerce_orders
BEGIN
  SELECT RAISE(ABORT, 'commercial order snapshot is immutable');
END;

CREATE TRIGGER IF NOT EXISTS payment_event_checkout_binding_guard
BEFORE INSERT ON payment_events
WHEN NOT EXISTS (
  SELECT 1 FROM commerce_orders WHERE order_id=NEW.order_id AND provider=NEW.provider
    AND provider_account_id=NEW.provider_account_id AND provider_environment=NEW.environment
    AND provider_checkout_id IS NOT NULL
)
BEGIN SELECT RAISE(ABORT, 'payment event must match a server-bound provider checkout'); END;

CREATE TRIGGER IF NOT EXISTS payment_event_identity_immutable
BEFORE UPDATE OF provider, event_id, provider_account_id, environment, event_type, order_id, occurred_at, received_at, payload_sha256, amount_minor, refund_amount_minor, currency
ON payment_events
BEGIN
  SELECT RAISE(ABORT, 'payment event identity and digest are immutable');
END;

CREATE TRIGGER IF NOT EXISTS entitlement_grant_scope_immutable
BEFORE UPDATE OF licensee_id, package_id, package_version, license_version, permissions_json,
  max_projects, project_ids_json, max_seats, seat_ids_json, issued_at, valid_from, expires_at,
  order_id, payment_provider, payment_event_id, source_release_commit
ON entitlement_grants
BEGIN
  SELECT RAISE(ABORT, 'entitlement grant scope is immutable; issue a new grant for changes');
END;

CREATE TRIGGER IF NOT EXISTS entitlement_grant_requires_matching_paid_order
BEFORE INSERT ON entitlement_grants
WHEN NEW.order_id IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM commerce_orders
  WHERE order_id = NEW.order_id
    AND status = 'paid'
    AND licensee_id = NEW.licensee_id
    AND package_id = NEW.package_id
    AND package_version = NEW.package_version
    AND license_version = NEW.license_version
)
BEGIN
  SELECT RAISE(ABORT, 'entitlement grant must match a paid order and its immutable scope');
END;

-- Enforce lifecycle transitions even if a future caller bypasses the repository helper.
CREATE TRIGGER IF NOT EXISTS commerce_order_status_transition
BEFORE UPDATE OF status ON commerce_orders
WHEN NEW.status != OLD.status AND NOT (
  (OLD.status = 'pending' AND NEW.status IN ('paid','failed','canceled'))
  OR (OLD.status = 'paid' AND NEW.status IN ('partially_refunded','refunded','disputed','chargeback'))
  OR (OLD.status = 'partially_refunded' AND NEW.status IN ('refunded','disputed','chargeback'))
  OR (OLD.status = 'disputed' AND NEW.status IN ('paid','partially_refunded','refunded','chargeback'))
)
BEGIN
  SELECT RAISE(ABORT, 'commerce order status transition is not allowed');
END;

CREATE TRIGGER IF NOT EXISTS payment_event_status_transition
BEFORE UPDATE OF processing_status ON payment_events
WHEN NEW.processing_status != OLD.processing_status
  AND NOT (OLD.processing_status = 'received' AND NEW.processing_status IN ('processed','ignored','failed'))
BEGIN
  SELECT RAISE(ABORT, 'payment event is already finalized');
END;

CREATE TRIGGER IF NOT EXISTS entitlement_grant_status_transition
BEFORE UPDATE OF status, suspension_reason ON entitlement_grants
WHEN NEW.status != OLD.status OR NEW.suspension_reason IS NOT OLD.suspension_reason
BEGIN
  SELECT CASE WHEN NOT (
    (OLD.status='active' AND NEW.status IN ('suspended','revoked'))
    OR (OLD.status='suspended' AND NEW.status IN ('active','revoked'))
    OR (OLD.status=NEW.status)
  ) THEN RAISE(ABORT, 'entitlement grant status transition is not allowed') END;
END;

CREATE TRIGGER IF NOT EXISTS entitlement_grant_requires_processed_payment_event
BEFORE INSERT ON entitlement_grants
WHEN NEW.payment_provider IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM payment_events
  WHERE provider = NEW.payment_provider
    AND event_id = NEW.payment_event_id
    AND order_id = NEW.order_id
    AND processing_status = 'processed'
)
BEGIN
  SELECT RAISE(ABORT, 'entitlement grant must reference a processed payment event for its order');
END;

CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_requires_complete_settlement
BEFORE INSERT ON commerce_settlement_receipts
WHEN NOT EXISTS (
 SELECT 1 FROM commerce_orders o JOIN payment_events p ON p.order_id=o.order_id
 JOIN entitlement_grants g ON g.order_id=o.order_id
 WHERE o.order_id=NEW.order_id AND o.status='paid'
 AND p.provider=NEW.provider AND p.event_id=NEW.event_id AND p.processing_status='processed' AND p.grant_id=NEW.grant_id
 AND g.grant_id=NEW.grant_id AND g.licensee_id=o.licensee_id AND g.package_id=o.package_id
 AND g.package_version=o.package_version AND g.license_version=o.license_version
 AND g.payment_provider=NEW.provider AND g.payment_event_id=NEW.event_id
)
BEGIN SELECT RAISE(ABORT,'settlement receipt requires an exact paid order, processed event and matching grant'); END;
CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_append_only_update
BEFORE UPDATE ON commerce_settlement_receipts BEGIN SELECT RAISE(ABORT,'commerce settlement receipt is append-only'); END;
CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_append_only_delete
BEFORE DELETE ON commerce_settlement_receipts BEGIN SELECT RAISE(ABORT,'commerce settlement receipt is append-only'); END;

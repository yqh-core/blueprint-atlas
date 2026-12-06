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
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'canceled', 'refunded', 'disputed')),
  provider TEXT,
  provider_checkout_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  paid_at TEXT,
  refunded_at TEXT,
  disputed_at TEXT,
  CHECK ((provider IS NULL) = (provider_checkout_id IS NULL)),
  CHECK (status != 'paid' OR paid_at IS NOT NULL),
  CHECK (status != 'refunded' OR (paid_at IS NOT NULL AND refunded_at IS NOT NULL)),
  CHECK (status != 'disputed' OR (paid_at IS NOT NULL AND disputed_at IS NOT NULL)),
  UNIQUE (provider, provider_checkout_id)
) STRICT;

CREATE TABLE IF NOT EXISTS payment_events (
  provider TEXT NOT NULL,
  event_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  order_id TEXT NOT NULL REFERENCES commerce_orders(order_id),
  occurred_at TEXT NOT NULL,
  received_at TEXT NOT NULL,
  payload_sha256 TEXT NOT NULL CHECK (length(payload_sha256) = 64 AND payload_sha256 NOT GLOB '*[^a-f0-9]*'),
  amount_minor INTEGER CHECK (amount_minor IS NULL OR amount_minor > 0),
  currency TEXT CHECK (currency IS NULL OR currency GLOB '[A-Z][A-Z][A-Z]'),
  processing_status TEXT NOT NULL DEFAULT 'received' CHECK (processing_status IN ('received', 'processed', 'ignored', 'failed')),
  processed_at TEXT,
  grant_id TEXT,
  failure_code TEXT,
  PRIMARY KEY (provider, event_id),
  CHECK (event_type != 'payment.succeeded' OR (amount_minor IS NOT NULL AND currency IS NOT NULL)),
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
  order_id TEXT UNIQUE REFERENCES commerce_orders(order_id),
  payment_provider TEXT,
  payment_event_id TEXT,
  source_release_commit TEXT CHECK (source_release_commit IS NULL OR (length(source_release_commit) = 40 AND source_release_commit NOT GLOB '*[^a-f0-9]*')),
  CHECK ((max_projects IS NULL) = (project_ids_json IS NULL)),
  CHECK ((max_seats IS NULL) = (seat_ids_json IS NULL)),
  CHECK ((payment_provider IS NULL) = (payment_event_id IS NULL)),
  FOREIGN KEY (payment_provider, payment_event_id) REFERENCES payment_events(provider, event_id),
  CHECK (expires_at IS NULL OR expires_at > issued_at)
) STRICT;

CREATE TABLE IF NOT EXISTS commerce_settlement_receipts (
  provider TEXT NOT NULL,
  event_id TEXT NOT NULL,
  order_id TEXT NOT NULL UNIQUE REFERENCES commerce_orders(order_id),
  grant_id TEXT NOT NULL UNIQUE REFERENCES entitlement_grants(grant_id),
  settled_at TEXT NOT NULL,
  PRIMARY KEY (provider,event_id),
  FOREIGN KEY (provider,event_id) REFERENCES payment_events(provider,event_id)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_commerce_orders_licensee_created
  ON commerce_orders (licensee_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_commerce_orders_status_updated
  ON commerce_orders (status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_payment_events_order_received
  ON payment_events (order_id, received_at DESC);
CREATE INDEX IF NOT EXISTS idx_entitlement_grants_licensee_status
  ON entitlement_grants (licensee_id, status);

CREATE TRIGGER IF NOT EXISTS commerce_order_snapshot_immutable
BEFORE UPDATE OF licensee_id, sku_id, package_id, package_version, license_version, amount_minor, currency
ON commerce_orders
BEGIN
  SELECT RAISE(ABORT, 'commercial order snapshot is immutable');
END;

CREATE TRIGGER IF NOT EXISTS payment_event_identity_immutable
BEFORE UPDATE OF provider, event_id, event_type, order_id, occurred_at, received_at, payload_sha256, amount_minor, currency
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
  OR (OLD.status = 'paid' AND NEW.status IN ('refunded','disputed'))
  OR (OLD.status = 'disputed' AND NEW.status IN ('paid','refunded'))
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
BEFORE UPDATE OF status ON entitlement_grants
WHEN NEW.status != OLD.status AND NOT (
  (OLD.status = 'active' AND NEW.status IN ('suspended','revoked'))
  OR (OLD.status = 'suspended' AND NEW.status IN ('active','revoked'))
)
BEGIN
  SELECT RAISE(ABORT, 'entitlement grant status transition is not allowed');
END;

CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_requires_complete_settlement
BEFORE INSERT ON commerce_settlement_receipts
WHEN NOT EXISTS (
  SELECT 1 FROM commerce_orders o
  JOIN payment_events p ON p.order_id=o.order_id
  JOIN entitlement_grants g ON g.order_id=o.order_id
  WHERE o.order_id=NEW.order_id AND o.status='paid'
    AND p.provider=NEW.provider AND p.event_id=NEW.event_id
    AND p.processing_status='processed' AND p.grant_id=NEW.grant_id
    AND g.grant_id=NEW.grant_id AND g.licensee_id=o.licensee_id
    AND g.package_id=o.package_id AND g.package_version=o.package_version
    AND g.license_version=o.license_version
    AND g.payment_provider=NEW.provider AND g.payment_event_id=NEW.event_id
)
BEGIN
  SELECT RAISE(ABORT, 'settlement receipt requires an exact paid order, processed event and matching grant');
END;

CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_append_only_update
BEFORE UPDATE ON commerce_settlement_receipts BEGIN
  SELECT RAISE(ABORT, 'commerce settlement receipt is append-only');
END;
CREATE TRIGGER IF NOT EXISTS commerce_settlement_receipt_append_only_delete
BEFORE DELETE ON commerce_settlement_receipts BEGIN
  SELECT RAISE(ABORT, 'commerce settlement receipt is append-only');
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

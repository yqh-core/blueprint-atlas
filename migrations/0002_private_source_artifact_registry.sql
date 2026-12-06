PRAGMA foreign_keys = ON;

-- Test-only migration; do not apply to production D1 before the release gates pass.
CREATE TABLE IF NOT EXISTS private_source_artifacts (
  artifact_id TEXT PRIMARY KEY CHECK (length(artifact_id) BETWEEN 12 AND 128),
  package_id TEXT NOT NULL CHECK (package_id GLOB '[a-z0-9]*' AND package_id NOT GLOB '*[^a-z0-9-]*'),
  package_version TEXT NOT NULL,
  license_version TEXT NOT NULL,
  source_commit TEXT NOT NULL CHECK (length(source_commit)=40 AND source_commit NOT GLOB '*[^a-f0-9]*'),
  object_key TEXT NOT NULL UNIQUE,
  sha256 TEXT NOT NULL CHECK (length(sha256)=64 AND sha256 NOT GLOB '*[^a-f0-9]*'),
  bytes INTEGER NOT NULL CHECK (bytes > 0),
  release_manifest_sha256 TEXT NOT NULL CHECK (length(release_manifest_sha256)=64 AND release_manifest_sha256 NOT GLOB '*[^a-f0-9]*'),
  source_inventory_commit TEXT NOT NULL CHECK (length(source_inventory_commit)=40 AND source_inventory_commit NOT GLOB '*[^a-f0-9]*'),
  source_tree_sha TEXT NOT NULL CHECK (length(source_tree_sha)=40 AND source_tree_sha NOT GLOB '*[^a-f0-9]*'),
  source_inventory_files_sha256 TEXT NOT NULL CHECK (length(source_inventory_files_sha256)=64 AND source_inventory_files_sha256 NOT GLOB '*[^a-f0-9]*'),
  package_inventory_files_sha256 TEXT NOT NULL CHECK (length(package_inventory_files_sha256)=64 AND package_inventory_files_sha256 NOT GLOB '*[^a-f0-9]*'),
  package_source_file_count INTEGER NOT NULL CHECK (package_source_file_count > 0),
  package_source_total_bytes INTEGER NOT NULL CHECK (package_source_total_bytes > 0),
  repository_license TEXT NOT NULL CHECK (length(repository_license) BETWEEN 4 AND 256),
  external_use TEXT NOT NULL CHECK (external_use IN ('granted','not granted')),
  commercial_license TEXT NOT NULL CHECK (commercial_license IN ('not granted','personal','commercial','client','agency','custom')),
  rights_approval_id TEXT,
  rights_approval_reference TEXT,
  rights_approval_sha256 TEXT,
  signing_key_fingerprint_sha256 TEXT,
  revocation_registry_sha256 TEXT,
  authority_evidence_reference TEXT,
  rights_verified_at TEXT,
  status TEXT NOT NULL CHECK (status IN ('staged','available','withdrawn')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  available_at TEXT,
  withdrawn_at TEXT,
  created_event_id TEXT NOT NULL,
  last_transition_event_id TEXT NOT NULL,
  CHECK (object_key = 'private/blueprints/' || package_id || '/' || package_version || '/' || sha256 || '.zip'),
  CHECK (
    (rights_approval_id IS NULL AND rights_approval_reference IS NULL AND rights_approval_sha256 IS NULL
      AND signing_key_fingerprint_sha256 IS NULL AND revocation_registry_sha256 IS NULL
      AND authority_evidence_reference IS NULL AND rights_verified_at IS NULL)
    OR
    (rights_approval_id IS NOT NULL AND rights_approval_reference IS NOT NULL AND rights_approval_sha256 IS NOT NULL
      AND signing_key_fingerprint_sha256 IS NOT NULL AND revocation_registry_sha256 IS NOT NULL
      AND authority_evidence_reference IS NOT NULL AND rights_verified_at IS NOT NULL)
  ),
  CHECK (
    (status='staged' AND available_at IS NULL AND withdrawn_at IS NULL)
    OR (status='available' AND available_at IS NOT NULL AND withdrawn_at IS NULL
      AND rights_approval_id IS NOT NULL AND external_use='granted'
      AND commercial_license IN ('commercial','client','agency','custom'))
    OR (status='withdrawn' AND withdrawn_at IS NOT NULL)
  ),
  UNIQUE (package_id,package_version,license_version)
) STRICT;

CREATE TABLE IF NOT EXISTS private_source_artifact_events (
  event_id TEXT PRIMARY KEY CHECK (length(event_id) BETWEEN 3 AND 128),
  artifact_id TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('registered','promoted','withdrawn')),
  from_status TEXT CHECK (from_status IS NULL OR from_status IN ('staged','available','withdrawn')),
  to_status TEXT NOT NULL CHECK (to_status IN ('staged','available','withdrawn')),
  actor_ref TEXT NOT NULL CHECK (length(actor_ref) BETWEEN 3 AND 128),
  reason_code TEXT,
  occurred_at TEXT NOT NULL,
  release_manifest_sha256 TEXT NOT NULL CHECK (length(release_manifest_sha256)=64 AND release_manifest_sha256 NOT GLOB '*[^a-f0-9]*'),
  artifact_sha256 TEXT NOT NULL CHECK (length(artifact_sha256)=64 AND artifact_sha256 NOT GLOB '*[^a-f0-9]*'),
  approval_id TEXT,
  approval_reference TEXT,
  approval_record_sha256 TEXT,
  signing_key_fingerprint_sha256 TEXT,
  revocation_registry_sha256 TEXT,
  authority_evidence_reference TEXT,
  rights_verified_at TEXT,
  evidence_sha256 TEXT,
  FOREIGN KEY (artifact_id) REFERENCES private_source_artifacts(artifact_id) DEFERRABLE INITIALLY DEFERRED,
  UNIQUE (artifact_id,to_status),
  CHECK (
    (action='registered' AND from_status IS NULL AND to_status='staged' AND reason_code IS NULL
      AND approval_id IS NULL AND approval_reference IS NULL AND approval_record_sha256 IS NULL
      AND signing_key_fingerprint_sha256 IS NULL AND revocation_registry_sha256 IS NULL
      AND authority_evidence_reference IS NULL AND rights_verified_at IS NULL)
    OR
    (action='promoted' AND from_status='staged' AND to_status='available' AND reason_code IS NULL
      AND approval_id IS NOT NULL AND approval_reference IS NOT NULL AND approval_record_sha256 IS NOT NULL
      AND signing_key_fingerprint_sha256 IS NOT NULL AND revocation_registry_sha256 IS NOT NULL
      AND authority_evidence_reference IS NOT NULL AND rights_verified_at IS NOT NULL)
    OR
    (action='withdrawn' AND from_status IN ('staged','available') AND to_status='withdrawn'
      AND reason_code GLOB '[a-z][a-z0-9._-]*' AND evidence_sha256 IS NOT NULL
      AND length(evidence_sha256)=64 AND evidence_sha256 NOT GLOB '*[^a-f0-9]*')
  )
) STRICT;

CREATE INDEX IF NOT EXISTS idx_private_source_artifacts_lookup
  ON private_source_artifacts(package_id,package_version,license_version,status);

CREATE INDEX IF NOT EXISTS idx_private_source_artifact_events_time
  ON private_source_artifact_events(artifact_id,occurred_at,event_id);

CREATE TRIGGER IF NOT EXISTS private_source_artifact_event_transition_guard
BEFORE INSERT ON private_source_artifact_events
WHEN
  (NEW.action='registered' AND (
    NEW.from_status IS NOT NULL OR NEW.to_status!='staged'
    OR EXISTS (SELECT 1 FROM private_source_artifacts WHERE artifact_id=NEW.artifact_id)
  ))
  OR
  (NEW.action='promoted' AND (
    NEW.from_status!='staged' OR NEW.to_status!='available'
    OR NOT EXISTS (
      SELECT 1 FROM private_source_artifacts a
      WHERE a.artifact_id=NEW.artifact_id AND a.status='staged'
        AND a.release_manifest_sha256=NEW.release_manifest_sha256
        AND a.sha256=NEW.artifact_sha256
        AND a.external_use='granted'
        AND a.commercial_license IN ('commercial','client','agency','custom')
    )
  ))
  OR
  (NEW.action='withdrawn' AND (
    NEW.from_status NOT IN ('staged','available') OR NEW.to_status!='withdrawn'
    OR NOT EXISTS (
      SELECT 1 FROM private_source_artifacts a
      WHERE a.artifact_id=NEW.artifact_id AND a.status=NEW.from_status
        AND a.release_manifest_sha256=NEW.release_manifest_sha256
        AND a.sha256=NEW.artifact_sha256
    )
  ))
BEGIN
  SELECT RAISE(ABORT,'private source artifact event does not match the permitted lifecycle transition');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_registration_guard
BEFORE INSERT ON private_source_artifacts
WHEN NOT EXISTS (
  SELECT 1 FROM private_source_artifact_events e
  WHERE e.event_id=NEW.created_event_id AND e.artifact_id=NEW.artifact_id
    AND e.action='registered' AND e.from_status IS NULL AND e.to_status='staged'
    AND e.occurred_at=NEW.created_at
    AND e.release_manifest_sha256=NEW.release_manifest_sha256
    AND e.artifact_sha256=NEW.sha256
)
BEGIN
  SELECT RAISE(ABORT,'private source artifact requires a matching registration event');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_event_apply
AFTER INSERT ON private_source_artifact_events
WHEN NEW.action IN ('promoted','withdrawn')
BEGIN
  UPDATE private_source_artifacts
  SET status=NEW.to_status,
      updated_at=NEW.occurred_at,
      available_at=CASE WHEN NEW.to_status='available' THEN NEW.occurred_at ELSE available_at END,
      withdrawn_at=CASE WHEN NEW.to_status='withdrawn' THEN NEW.occurred_at ELSE withdrawn_at END,
      last_transition_event_id=NEW.event_id,
      rights_approval_id=CASE WHEN NEW.action='promoted' THEN NEW.approval_id ELSE rights_approval_id END,
      rights_approval_reference=CASE WHEN NEW.action='promoted' THEN NEW.approval_reference ELSE rights_approval_reference END,
      rights_approval_sha256=CASE WHEN NEW.action='promoted' THEN NEW.approval_record_sha256 ELSE rights_approval_sha256 END,
      signing_key_fingerprint_sha256=CASE WHEN NEW.action='promoted' THEN NEW.signing_key_fingerprint_sha256 ELSE signing_key_fingerprint_sha256 END,
      revocation_registry_sha256=CASE WHEN NEW.action='promoted' THEN NEW.revocation_registry_sha256 ELSE revocation_registry_sha256 END,
      authority_evidence_reference=CASE WHEN NEW.action='promoted' THEN NEW.authority_evidence_reference ELSE authority_evidence_reference END,
      rights_verified_at=CASE WHEN NEW.action='promoted' THEN NEW.rights_verified_at ELSE rights_verified_at END
  WHERE artifact_id=NEW.artifact_id AND status=NEW.from_status;

  SELECT CASE WHEN changes()!=1 THEN RAISE(ABORT,'private source artifact transition lost its status precondition') END;
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_identity_immutable
BEFORE UPDATE OF artifact_id,package_id,package_version,license_version,source_commit,object_key,sha256,bytes,
  release_manifest_sha256,source_inventory_commit,source_tree_sha,source_inventory_files_sha256,
  package_inventory_files_sha256,package_source_file_count,package_source_total_bytes,
  repository_license,external_use,commercial_license,created_at,created_event_id
ON private_source_artifacts
BEGIN
  SELECT RAISE(ABORT,'private source artifact identity is immutable');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_state_requires_event
BEFORE UPDATE ON private_source_artifacts
WHEN (
  NEW.status IS NOT OLD.status OR NEW.updated_at IS NOT OLD.updated_at
  OR NEW.available_at IS NOT OLD.available_at OR NEW.withdrawn_at IS NOT OLD.withdrawn_at
  OR NEW.last_transition_event_id IS NOT OLD.last_transition_event_id
  OR NEW.rights_approval_id IS NOT OLD.rights_approval_id
  OR NEW.rights_approval_reference IS NOT OLD.rights_approval_reference
  OR NEW.rights_approval_sha256 IS NOT OLD.rights_approval_sha256
  OR NEW.signing_key_fingerprint_sha256 IS NOT OLD.signing_key_fingerprint_sha256
  OR NEW.revocation_registry_sha256 IS NOT OLD.revocation_registry_sha256
  OR NEW.authority_evidence_reference IS NOT OLD.authority_evidence_reference
  OR NEW.rights_verified_at IS NOT OLD.rights_verified_at
)
AND NOT EXISTS (
  SELECT 1 FROM private_source_artifact_events e
  WHERE e.event_id=NEW.last_transition_event_id AND e.artifact_id=OLD.artifact_id
    AND e.from_status=OLD.status AND e.to_status=NEW.status
    AND e.occurred_at=NEW.updated_at AND e.release_manifest_sha256=OLD.release_manifest_sha256
    AND e.artifact_sha256=OLD.sha256
)
BEGIN
  SELECT RAISE(ABORT,'private source artifact state requires an append-only lifecycle event');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_delete_guard
BEFORE DELETE ON private_source_artifacts
BEGIN
  SELECT RAISE(ABORT,'private source artifact registry records are retained; withdraw instead');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_events_append_only_update
BEFORE UPDATE ON private_source_artifact_events
BEGIN
  SELECT RAISE(ABORT,'private source artifact events are append-only');
END;

CREATE TRIGGER IF NOT EXISTS private_source_artifact_events_append_only_delete
BEFORE DELETE ON private_source_artifact_events
BEGIN
  SELECT RAISE(ABORT,'private source artifact events are append-only');
END;

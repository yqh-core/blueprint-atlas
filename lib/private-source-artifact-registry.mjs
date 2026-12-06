import { validateSourceArtifact } from "./source-delivery.mjs";
import { verifyPrivateSourceObjectMetadata } from "./private-source-object-store.mjs";

const ID = /^[A-Za-z0-9][A-Za-z0-9._:/-]{2,127}$/;
const SHA1 = /^[a-f0-9]{40}$/;
const SHA256 = /^[a-f0-9]{64}$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const APPROVAL_REF = /^rights\/approvals\/[a-z0-9][a-z0-9.-]*\.json$/;
const COMMERCIAL_LICENSES = new Set(["commercial", "client", "agency", "custom"]);
const LICENSES = new Set(["not granted", "personal", "commercial", "client", "agency", "custom"]);
const deny = reason => ({ ok: false, reason });

function isIsoUtc(value) {
  return typeof value === "string"
    && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value)
    && Number.isFinite(Date.parse(value));
}

function bytesView(value) {
  if (typeof value === "string") return new TextEncoder().encode(value);
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  return null;
}

async function sha256(bytes) {
  if (!globalThis.crypto?.subtle) throw new Error("webcrypto_unavailable");
  const hash = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function readReleaseManifest(releaseManifestBytes) {
  const bytes = bytesView(releaseManifestBytes);
  if (!bytes || bytes.byteLength < 2 || bytes.byteLength > 1024 * 1024) return deny("release_manifest_bytes_invalid");
  let manifest;
  try { manifest = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); }
  catch { return deny("release_manifest_json_invalid"); }
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest) || manifest.schemaVersion !== "1.0.0") {
    return deny("release_manifest_schema_invalid");
  }
  let digest;
  try { digest = await sha256(bytes); } catch { return deny("release_manifest_digest_unavailable"); }
  return { ok: true, bytes, manifest, sha256: digest };
}

function packageBinding(artifact, manifest) {
  const top = manifest.sourceInventory;
  if (!SHA1.test(manifest.sourceCommit || "") || !top
    || top.path !== "assets/package-source-manifest.json"
    || !SHA1.test(top.sourceCommit || "") || !SHA1.test(top.sourceTreeSha || "")
    || !SHA256.test(top.filesSha256 || "")
    || !Number.isSafeInteger(top.fileCount) || top.fileCount < 1
    || !Number.isSafeInteger(top.totalBytes) || top.totalBytes < 1
    || artifact.sourceCommit !== manifest.sourceCommit) return null;

  if (!Array.isArray(manifest.packages)) return null;
  const matches = manifest.packages.filter(item => item?.id === artifact.packageId);
  if (matches.length !== 1) return null;
  const pkg = matches[0];
  if (pkg.version !== artifact.packageVersion
    || pkg.archive !== artifact.packageId + "-v" + artifact.packageVersion + ".zip"
    || pkg.sha256 !== artifact.sha256 || pkg.bytes !== artifact.bytes
    || !pkg.sourceInventory
    || pkg.sourceInventory.sourceCommit !== top.sourceCommit
    || pkg.sourceInventory.sourceTreeSha !== top.sourceTreeSha
    || !SHA256.test(pkg.sourceInventory.filesSha256 || "")
    || !Number.isSafeInteger(pkg.sourceInventory.fileCount) || pkg.sourceInventory.fileCount < 1
    || !Number.isSafeInteger(pkg.sourceInventory.totalBytes) || pkg.sourceInventory.totalBytes < 1
    || !pkg.rights || typeof pkg.rights.repositoryLicense !== "string"
    || !["granted", "not granted"].includes(pkg.rights.externalUse)
    || !LICENSES.has(pkg.rights.commercialLicense)
    || (pkg.rights.licenseVersion !== null && pkg.rights.licenseVersion !== undefined
      && pkg.rights.licenseVersion !== artifact.licenseVersion)) return null;
  return { top, pkg };
}

function rowArtifact(row) {
  if (!row) return null;
  return {
    schemaVersion: "1.0.0",
    packageId: row.package_id,
    packageVersion: row.package_version,
    licenseVersion: row.license_version,
    sourceCommit: row.source_commit,
    objectKey: row.object_key,
    sha256: row.sha256,
    bytes: row.bytes,
    status: row.status,
    createdAt: row.created_at,
    ...(row.withdrawn_at ? { withdrawnAt: row.withdrawn_at } : {})
  };
}

function approvalContext(artifact, manifest, binding) {
  const approval = manifest.rightsApproval;
  if (!approval || approval.status !== "approved" || approval.signatureVerified !== true
    || approval.licenseVersion !== artifact.licenseVersion
    || !/^[a-z0-9][a-z0-9.-]{2,79}$/.test(approval.approvalId || "")
    || !APPROVAL_REF.test(approval.approvalReference || "")
    || !SHA256.test(approval.recordSha256 || "")
    || !SHA256.test(approval.signingKeyFingerprintSha256 || "")
    || !SHA256.test(approval.revocationRegistrySha256 || "")
    || approval.sourceInventory?.path !== binding.top.path
    || approval.sourceInventory?.sourceCommit !== binding.top.sourceCommit
    || approval.sourceInventory?.sourceTreeSha !== binding.top.sourceTreeSha
    || approval.sourceInventory?.filesSha256 !== binding.top.filesSha256) return null;
  if (binding.pkg.rights.externalUse !== "granted"
    || binding.pkg.rights.licenseVersion !== artifact.licenseVersion
    || !COMMERCIAL_LICENSES.has(binding.pkg.rights.commercialLicense)) return null;
  return approval;
}

function sameIdentity(row, values) {
  return !!row
    && row.artifact_id === values.artifactId
    && row.package_id === values.packageId
    && row.package_version === values.packageVersion
    && row.license_version === values.licenseVersion
    && row.source_commit === values.sourceCommit
    && row.object_key === values.objectKey
    && row.sha256 === values.sha256
    && row.bytes === values.bytes
    && row.release_manifest_sha256 === values.releaseManifestSha256
    && row.source_inventory_commit === values.sourceInventoryCommit
    && row.source_tree_sha === values.sourceTreeSha
    && row.source_inventory_files_sha256 === values.sourceInventoryFilesSha256
    && row.package_inventory_files_sha256 === values.packageInventoryFilesSha256
    && row.package_source_file_count === values.packageSourceFileCount
    && row.package_source_total_bytes === values.packageSourceTotalBytes
    && row.repository_license === values.repositoryLicense
    && row.external_use === values.externalUse
    && row.commercial_license === values.commercialLicense;
}

async function makeArtifactId(identity) {
  const material = new TextEncoder().encode([
    identity.packageId, identity.packageVersion, identity.licenseVersion, identity.sha256
  ].join("\0"));
  return "artifact-" + await sha256(material);
}

async function getArtifactRow(db, artifactId) {
  return db.prepare("SELECT * FROM private_source_artifacts WHERE artifact_id=?")
    .bind(artifactId).first();
}

async function ensureObject(bucket, artifact) {
  try { return await verifyPrivateSourceObjectMetadata({ bucket, artifact }); }
  catch { return { verified: false, reason: "private_source_object_verification_unavailable" }; }
}

/** Register an immutable R2 object as staged. Rights approval is checked only at promotion. */
export async function registerPrivateSourceArtifact({
  db, bucket, artifact, stageReceipt, releaseManifestBytes,
  registeredAt, eventId, actorRef
} = {}) {
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function") return deny("artifact_registry_database_unavailable");
  const validation = validateSourceArtifact(artifact);
  if (!validation.valid || artifact.status !== "staged") return deny(validation.valid ? "artifact_must_be_staged" : validation.reason);
  if (!isIsoUtc(registeredAt) || !ID.test(eventId || "") || !ID.test(actorRef || "")) return deny("artifact_registration_input_invalid");
  if (!stageReceipt || stageReceipt.staged !== true
    || stageReceipt.objectKey !== artifact.objectKey || stageReceipt.packageId !== artifact.packageId
    || stageReceipt.packageVersion !== artifact.packageVersion || stageReceipt.licenseVersion !== artifact.licenseVersion
    || stageReceipt.sourceCommit !== artifact.sourceCommit || stageReceipt.sha256 !== artifact.sha256
    || stageReceipt.bytes !== artifact.bytes) return deny("artifact_stage_receipt_mismatch");

  const release = await readReleaseManifest(releaseManifestBytes);
  if (!release.ok) return release;
  const binding = packageBinding(artifact, release.manifest);
  if (!binding) return deny("artifact_release_manifest_mismatch");
  const storage = await ensureObject(bucket, artifact);
  if (!storage.verified) return deny(storage.reason || "private_source_object_verification_failed");

  const identity = {
    packageId: artifact.packageId,
    packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion,
    sourceCommit: artifact.sourceCommit,
    objectKey: artifact.objectKey,
    sha256: artifact.sha256,
    bytes: artifact.bytes,
    releaseManifestSha256: release.sha256,
    sourceInventoryCommit: binding.top.sourceCommit,
    sourceTreeSha: binding.top.sourceTreeSha,
    sourceInventoryFilesSha256: binding.top.filesSha256,
    packageInventoryFilesSha256: binding.pkg.sourceInventory.filesSha256,
    packageSourceFileCount: binding.pkg.sourceInventory.fileCount,
    packageSourceTotalBytes: binding.pkg.sourceInventory.totalBytes,
    repositoryLicense: binding.pkg.rights.repositoryLicense,
    externalUse: binding.pkg.rights.externalUse,
    commercialLicense: binding.pkg.rights.commercialLicense
  };
  let artifactId;
  try { artifactId = await makeArtifactId(identity); } catch { return deny("artifact_registry_identity_unavailable"); }

  let existing;
  try { existing = await getArtifactRow(db, artifactId); }
  catch { return deny("artifact_registry_lookup_unavailable"); }
  if (existing) {
    if (!sameIdentity(existing, { ...identity, artifactId })) return deny("artifact_identity_conflict");
    const previous = await db.prepare("SELECT * FROM private_source_artifact_events WHERE artifact_id=? AND action='registered'")
      .bind(artifactId).first();
    return previous
      ? { ok: true, registered: true, duplicate: true, artifactId, status: existing.status }
      : deny("artifact_registration_event_missing");
  }

  const event = db.prepare("INSERT INTO private_source_artifact_events "
    + "(event_id,artifact_id,action,from_status,to_status,actor_ref,reason_code,occurred_at,release_manifest_sha256,artifact_sha256) "
    + "VALUES (?,?,'registered',NULL,'staged',?,NULL,?,?,?)")
    .bind(eventId, artifactId, actorRef, registeredAt, release.sha256, artifact.sha256);
  const insert = db.prepare("INSERT INTO private_source_artifacts "
    + "(artifact_id,package_id,package_version,license_version,source_commit,object_key,sha256,bytes,"
    + "release_manifest_sha256,source_inventory_commit,source_tree_sha,source_inventory_files_sha256,"
    + "package_inventory_files_sha256,package_source_file_count,package_source_total_bytes,"
    + "repository_license,external_use,commercial_license,status,created_at,updated_at,"
    + "available_at,withdrawn_at,created_event_id,last_transition_event_id) "
    + "VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'staged',?,?,NULL,NULL,?,?)")
    .bind(artifactId, artifact.packageId, artifact.packageVersion, artifact.licenseVersion, artifact.sourceCommit,
      artifact.objectKey, artifact.sha256, artifact.bytes, release.sha256,
      binding.top.sourceCommit, binding.top.sourceTreeSha, binding.top.filesSha256,
      binding.pkg.sourceInventory.filesSha256, binding.pkg.sourceInventory.fileCount,
      binding.pkg.sourceInventory.totalBytes, binding.pkg.rights.repositoryLicense,
      binding.pkg.rights.externalUse, binding.pkg.rights.commercialLicense,
      registeredAt, registeredAt, eventId, eventId);
  try { await db.batch([event, insert]); }
  catch {
    const row = await getArtifactRow(db, artifactId).catch(() => null);
    const previous = await db.prepare("SELECT event_id FROM private_source_artifact_events WHERE artifact_id=? AND action='registered'")
      .bind(artifactId).first().catch(() => null);
    return row && sameIdentity(row, { ...identity, artifactId }) && previous
      ? { ok: true, registered: true, duplicate: true, artifactId, status: row.status }
      : deny("artifact_registration_transaction_failed");
  }
  return { ok: true, registered: true, duplicate: false, artifactId, status: "staged" };
}

async function verifiedRights({ verifyRightsApproval, artifact, manifest, binding, now }) {
  const approval = approvalContext(artifact, manifest, binding);
  if (!approval) return deny("artifact_rights_approval_missing_or_out_of_scope");
  if (typeof verifyRightsApproval !== "function") return deny("artifact_rights_verifier_unavailable");
  let proof;
  try {
    proof = await verifyRightsApproval({
      approvalReference: approval.approvalReference,
      approvalId: approval.approvalId,
      packageId: artifact.packageId,
      packageVersion: artifact.packageVersion,
      licenseVersion: artifact.licenseVersion,
      commercialLicense: binding.pkg.rights.commercialLicense,
      sourceInventory: binding.top,
      releaseManifest: manifest,
      now
    });
  } catch { return deny("artifact_rights_verification_failed"); }
  if (!proof || proof.verified !== true || proof.signatureVerified !== true
    || proof.notRevoked !== true || proof.signerAuthorityVerified !== true
    || proof.packageApproved !== true || proof.packageEntitlementApproved !== true
    || proof.approvalId !== approval.approvalId
    || proof.licenseVersion !== artifact.licenseVersion
    || proof.approvalRecordSha256 !== approval.recordSha256
    || proof.signingKeyFingerprintSha256 !== approval.signingKeyFingerprintSha256
    || proof.revocationRegistrySha256 !== approval.revocationRegistrySha256
    || proof.sourceInventoryFilesSha256 !== binding.top.filesSha256
    || !ID.test(proof.authorityEvidenceReference || "")
    || !isIsoUtc(proof.verifiedAt)
    || Date.parse(proof.verifiedAt) > Date.parse(now)) return deny("artifact_rights_proof_invalid_or_revoked");
  return {
    approved: true,
    approvalId: approval.approvalId,
    approvalReference: approval.approvalReference,
    approvalRecordSha256: approval.recordSha256,
    signingKeyFingerprintSha256: approval.signingKeyFingerprintSha256,
    revocationRegistrySha256: approval.revocationRegistrySha256,
    authorityEvidenceReference: proof.authorityEvidenceReference,
    rightsVerifiedAt: proof.verifiedAt
  };
}

export async function promotePrivateSourceArtifact({
  db, bucket, artifactId, releaseManifestBytes, verifyRightsApproval,
  promotedAt, eventId, actorRef
} = {}) {
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function") return deny("artifact_registry_database_unavailable");
  if (!ID.test(artifactId || "") || !isIsoUtc(promotedAt) || !ID.test(eventId || "") || !ID.test(actorRef || "")) {
    return deny("artifact_promotion_input_invalid");
  }
  let row;
  try { row = await getArtifactRow(db, artifactId); } catch { return deny("artifact_registry_lookup_unavailable"); }
  if (!row) return deny("artifact_not_found");
  if (row.status !== "staged") return deny(row.status === "withdrawn" ? "artifact_withdrawn_terminal" : "artifact_not_staged");

  const artifact = rowArtifact(row);
  const release = await readReleaseManifest(releaseManifestBytes);
  if (!release.ok) return release;
  if (release.sha256 !== row.release_manifest_sha256) return deny("artifact_release_manifest_digest_mismatch");
  const binding = packageBinding(artifact, release.manifest);
  if (!binding || binding.top.sourceCommit !== row.source_inventory_commit
    || binding.top.sourceTreeSha !== row.source_tree_sha
    || binding.top.filesSha256 !== row.source_inventory_files_sha256
    || binding.pkg.sourceInventory.filesSha256 !== row.package_inventory_files_sha256
    || binding.pkg.sourceInventory.fileCount !== row.package_source_file_count
    || binding.pkg.sourceInventory.totalBytes !== row.package_source_total_bytes
    || binding.pkg.rights.repositoryLicense !== row.repository_license
    || binding.pkg.rights.externalUse !== row.external_use
    || binding.pkg.rights.commercialLicense !== row.commercial_license) return deny("artifact_release_manifest_binding_mismatch");

  const proof = await verifiedRights({ verifyRightsApproval, artifact, manifest: release.manifest, binding, now: promotedAt });
  if (!proof.approved) return deny(proof.reason);
  const storage = await ensureObject(bucket, artifact);
  if (!storage.verified) return deny(storage.reason || "private_source_object_verification_failed");

  const event = db.prepare("INSERT INTO private_source_artifact_events "
    + "(event_id,artifact_id,action,from_status,to_status,actor_ref,reason_code,occurred_at,release_manifest_sha256,artifact_sha256,"
    + "approval_id,approval_reference,approval_record_sha256,signing_key_fingerprint_sha256,revocation_registry_sha256,"
    + "authority_evidence_reference,rights_verified_at,evidence_sha256) "
    + "VALUES (?,?,'promoted','staged','available',?,NULL,?,?,?,?,?,?,?,?,?,?,NULL)")
    .bind(eventId, artifactId, actorRef, promotedAt, row.release_manifest_sha256, row.sha256,
      proof.approvalId, proof.approvalReference, proof.approvalRecordSha256,
      proof.signingKeyFingerprintSha256, proof.revocationRegistrySha256,
      proof.authorityEvidenceReference, proof.rightsVerifiedAt);
  try { await db.batch([event]); }
  catch {
    const current = await getArtifactRow(db, artifactId).catch(() => null);
    const prior = await db.prepare("SELECT event_id FROM private_source_artifact_events WHERE artifact_id=? AND action='promoted'")
      .bind(artifactId).first().catch(() => null);
    return current?.status === "available" && prior?.event_id === eventId
      ? { ok: true, promoted: true, duplicate: true, artifactId, status: "available" }
      : deny("artifact_promotion_transaction_failed");
  }
  return { ok: true, promoted: true, duplicate: false, artifactId, status: "available" };
}

export async function withdrawPrivateSourceArtifact({
  db, artifactId, withdrawnAt, eventId, actorRef, reasonCode, evidenceSha256
} = {}) {
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function") return deny("artifact_registry_database_unavailable");
  if (!ID.test(artifactId || "") || !isIsoUtc(withdrawnAt) || !ID.test(eventId || "")
    || !ID.test(actorRef || "") || !/^[a-z][a-z0-9._-]{1,95}$/.test(reasonCode || "")
    || !SHA256.test(evidenceSha256 || "")) return deny("artifact_withdrawal_input_invalid");
  let row;
  try { row = await getArtifactRow(db, artifactId); } catch { return deny("artifact_registry_lookup_unavailable"); }
  if (!row) return deny("artifact_not_found");
  if (row.status === "withdrawn") {
    const prior = await db.prepare("SELECT event_id FROM private_source_artifact_events WHERE artifact_id=? AND action='withdrawn'")
      .bind(artifactId).first();
    return prior?.event_id === eventId
      ? { ok: true, withdrawn: true, duplicate: true, artifactId, status: "withdrawn" }
      : deny("artifact_withdrawn_terminal");
  }
  const event = db.prepare("INSERT INTO private_source_artifact_events "
    + "(event_id,artifact_id,action,from_status,to_status,actor_ref,reason_code,occurred_at,release_manifest_sha256,artifact_sha256,"
    + "approval_id,approval_reference,approval_record_sha256,signing_key_fingerprint_sha256,revocation_registry_sha256,"
    + "authority_evidence_reference,rights_verified_at,evidence_sha256) "
    + "VALUES (?,?,'withdrawn',?,'withdrawn',?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(eventId, artifactId, row.status, actorRef, reasonCode, withdrawnAt,
      row.release_manifest_sha256, row.sha256, row.rights_approval_id, row.rights_approval_reference,
      row.rights_approval_sha256, row.signing_key_fingerprint_sha256, row.revocation_registry_sha256,
      row.authority_evidence_reference, row.rights_verified_at, evidenceSha256);
  try { await db.batch([event]); }
  catch {
    const current = await getArtifactRow(db, artifactId).catch(() => null);
    const prior = await db.prepare("SELECT event_id FROM private_source_artifact_events WHERE artifact_id=? AND action='withdrawn'")
      .bind(artifactId).first().catch(() => null);
    return current?.status === "withdrawn" && prior?.event_id === eventId
      ? { ok: true, withdrawn: true, duplicate: true, artifactId, status: "withdrawn" }
      : deny("artifact_withdrawal_transaction_failed");
  }
  return { ok: true, withdrawn: true, duplicate: false, artifactId, status: "withdrawn" };
}

export async function getAvailablePrivateSourceArtifactRecord({ db, packageId, packageVersion, licenseVersion } = {}) {
  if (!db || typeof db.prepare !== "function" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(packageId || "")
    || !SEMVER.test(packageVersion || "") || !SEMVER.test(licenseVersion || "")) return null;
  const row = await db.prepare("SELECT * FROM private_source_artifacts "
    + "WHERE package_id=? AND package_version=? AND license_version=? AND status='available'")
    .bind(packageId, packageVersion, licenseVersion).first();
  if (!row) return null;
  return {
    artifact: rowArtifact(row),
    rights: {
      externalUse: row.external_use,
      commercialLicense: row.commercial_license
    }
  };
}

export async function getAvailablePrivateSourceArtifact({ db, packageId, packageVersion, licenseVersion } = {}) {
  const record = await getAvailablePrivateSourceArtifactRecord({ db, packageId, packageVersion, licenseVersion });
  return record?.artifact ?? null;
}

export async function getPrivateSourceArtifactRecord({ db, artifactId } = {}) {
  if (!db || typeof db.prepare !== "function" || !ID.test(artifactId || "")) return null;
  const row = await getArtifactRow(db, artifactId);
  if (!row) return null;
  return {
    artifact: rowArtifact(row),
    artifactId: row.artifact_id,
    releaseManifestSha256: row.release_manifest_sha256,
    sourceInventory: {
      sourceCommit: row.source_inventory_commit,
      sourceTreeSha: row.source_tree_sha,
      filesSha256: row.source_inventory_files_sha256,
      packageFilesSha256: row.package_inventory_files_sha256,
      packageFileCount: row.package_source_file_count,
      packageBytes: row.package_source_total_bytes
    },
    rights: {
      externalUse: row.external_use,
      commercialLicense: row.commercial_license,
      approvalId: row.rights_approval_id,
      approvalReference: row.rights_approval_reference,
      approvalRecordSha256: row.rights_approval_sha256,
      signingKeyFingerprintSha256: row.signing_key_fingerprint_sha256,
      revocationRegistrySha256: row.revocation_registry_sha256,
      authorityEvidenceReference: row.authority_evidence_reference,
      verifiedAt: row.rights_verified_at
    }
  };
}

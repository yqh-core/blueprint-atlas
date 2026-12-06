import { validateEntitlementGrant, evaluateEntitlement } from "./entitlements.mjs";

const OPAQUE_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const SEMVER = /^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?$/;
const SHA256 = /^[a-f0-9]{64}$/;
const SHA1 = /^[a-f0-9]{40}$/;
const OBJECT_KEY = /^private\\/blueprints\\/[a-z0-9]+(?:-[a-z0-9]+)*\\/\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?\\/[a-f0-9]{64}\\.zip$/;

const deny = reason => ({ allowed: false, reason });

/** Validate immutable private object metadata. This does not check object existence or storage ACLs. */
export function validateSourceArtifact(artifact) {
  if (!artifact || typeof artifact !== "object" || Array.isArray(artifact)) return { valid: false, reason: "artifact_not_object" };
  const allowed = new Set(["schemaVersion", "packageId", "packageVersion", "licenseVersion", "sourceCommit", "objectKey", "sha256", "bytes", "status", "createdAt", "withdrawnAt"]);
  if (Object.keys(artifact).some(key => !allowed.has(key))) return { valid: false, reason: "artifact_has_unknown_fields" };
  if (artifact.schemaVersion !== "1.0.0") return { valid: false, reason: "artifact_unsupported_schema" };
  if (typeof artifact.packageId !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(artifact.packageId)) return { valid: false, reason: "artifact_invalid_package_id" };
  if (!SEMVER.test(artifact.packageVersion || "") || !SEMVER.test(artifact.licenseVersion || "")) return { valid: false, reason: "artifact_invalid_version" };
  if (!SHA1.test(artifact.sourceCommit || "")) return { valid: false, reason: "artifact_invalid_source_commit" };
  if (!OBJECT_KEY.test(artifact.objectKey || "")) return { valid: false, reason: "artifact_invalid_object_key" };
  if (!SHA256.test(artifact.sha256 || "") || !artifact.objectKey.endsWith("/" + artifact.sha256 + ".zip")) return { valid: false, reason: "artifact_digest_key_mismatch" };
  if (!Number.isSafeInteger(artifact.bytes) || artifact.bytes < 1) return { valid: false, reason: "artifact_invalid_size" };
  if (!["staged", "available", "withdrawn"].includes(artifact.status)) return { valid: false, reason: "artifact_invalid_status" };
  if (artifact.status === "withdrawn" && (typeof artifact.withdrawnAt !== "string" || !Number.isFinite(Date.parse(artifact.withdrawnAt)))) return { valid: false, reason: "artifact_missing_withdrawn_at" };
  if (artifact.createdAt !== undefined && (typeof artifact.createdAt !== "string" || !Number.isFinite(Date.parse(artifact.createdAt)))) return { valid: false, reason: "artifact_invalid_created_at" };
  return { valid: true, reason: "artifact_metadata_valid" };
}

/**
 * Authorize a private source download after the caller has authenticated the licensee
 * and loaded a trusted server-side grant, package manifest and artifact record.
 *
 * Returns an opaque storage key only. It deliberately does not mint URLs, stream bytes,
 * query storage, authenticate users, or issue grants.
 */
export function authorizeSourceDownload({ grant, packageManifest, artifact, licenseeId, projectId, seatId, now = new Date() } = {}) {
  const artifactValidation = validateSourceArtifact(artifact);
  if (!artifactValidation.valid) return deny(artifactValidation.reason);
  if (artifact.status !== "available") return deny(artifact.status === "withdrawn" ? "source_artifact_withdrawn" : "source_artifact_not_available");
  if (!packageManifest?.id || !packageManifest?.version || !packageManifest?.commercial?.licenseVersion) return deny("package_manifest_missing");
  if (artifact.packageId !== packageManifest.id || artifact.packageVersion !== packageManifest.version
    || artifact.licenseVersion !== packageManifest.commercial.licenseVersion) return deny("source_artifact_version_mismatch");
  const decision = evaluateEntitlement({
    grant, packageManifest, useCase: "sourceDownload", licenseeId, projectId, seatId, now
  });
  if (!decision.allowed) return decision;
  return {
    allowed: true,
    reason: "source_download_authorized",
    packageId: artifact.packageId,
    packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion,
    objectKey: artifact.objectKey,
    sha256: artifact.sha256,
    bytes: artifact.bytes
  };
}

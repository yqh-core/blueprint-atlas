import { validateSourceArtifact } from "./source-delivery.mjs";

const OBJECT_KEY = /^private\/blueprints\/[a-z0-9]+(?:-[a-z0-9]+)*\/\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\/[a-f0-9]{64}\.zip$/;
const SHA256 = /^[a-f0-9]{64}$/;

const denied = reason => ({ found: false, reason });

const rejected = reason => ({ staged: false, reason });

function bytesView(value) {
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  return null;
}

/**
 * Stage an immutable private archive. The caller must build and hash the archive
 * from the approved source release. This function verifies those exact bytes,
 * asks R2 to verify SHA-256 again, and refuses to overwrite an existing object.
 * It does not activate the artifact or create a download URL.
 */
export async function stagePrivateSourceObject({ bucket, artifact, bodyBytes } = {}) {
  const validation = validateSourceArtifact(artifact);
  if (!validation.valid) return rejected(validation.reason);
  if (artifact.status !== "staged") return rejected("private_source_artifact_must_be_staged");
  if (!bucket || typeof bucket.put !== "function") return rejected("private_bucket_unavailable");
  const bytes = bytesView(bodyBytes);
  if (!bytes || bytes.byteLength < 1 || bytes.byteLength !== artifact.bytes) {
    return rejected("private_source_upload_size_mismatch");
  }
  if (!globalThis.crypto?.subtle) return rejected("webcrypto_unavailable");
  let digestBuffer;
  try {
    digestBuffer = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  } catch {
    return rejected("private_source_upload_digest_failed");
  }
  const digest = checksumHex(digestBuffer);
  if (digest !== artifact.sha256 || !artifact.objectKey.endsWith("/" + digest + ".zip")) {
    return rejected("private_source_upload_digest_mismatch");
  }
  let stored;
  try {
    stored = await bucket.put(artifact.objectKey, bytes, {
      onlyIf: { etagDoesNotMatch: "*" },
      sha256: digest,
      httpMetadata: { contentType: "application/zip", cacheControl: "private, no-store, max-age=0" },
      customMetadata: {
        sha256: digest,
        packageId: artifact.packageId,
        packageVersion: artifact.packageVersion,
        licenseVersion: artifact.licenseVersion,
        sourceCommit: artifact.sourceCommit
      }
    });
  } catch {
    return rejected("private_source_storage_unavailable");
  }
  if (!stored) return rejected("private_source_object_already_exists");
  const storedDigest = checksumHex(stored.checksums?.sha256);
  if (stored.size !== artifact.bytes || storedDigest !== digest
    || stored.customMetadata?.sha256 !== digest
    || stored.customMetadata?.packageId !== artifact.packageId
    || stored.customMetadata?.packageVersion !== artifact.packageVersion
    || stored.customMetadata?.licenseVersion !== artifact.licenseVersion
    || stored.customMetadata?.sourceCommit !== artifact.sourceCommit) {
    return rejected("private_source_upload_verification_failed");
  }
  return {
    staged: true,
    objectKey: artifact.objectKey,
    bytes: stored.size,
    sha256: digest,
    packageId: artifact.packageId,
    packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion,
    sourceCommit: artifact.sourceCommit
  };
}



/**
 * Verify a staged archive with an R2 metadata-only HEAD operation before registry
 * registration or promotion. This does not read, buffer or expose archive bytes.
 */
export async function verifyPrivateSourceObjectMetadata({ bucket, artifact } = {}) {
  const validation = validateSourceArtifact(artifact);
  if (!validation.valid) return { verified: false, reason: validation.reason };
  if (artifact.status !== "staged") return { verified: false, reason: "private_source_artifact_must_be_staged" };
  if (!bucket || typeof bucket.head !== "function") return { verified: false, reason: "private_bucket_unavailable" };
  let object;
  try { object = await bucket.head(artifact.objectKey); }
  catch { return { verified: false, reason: "private_source_storage_unavailable" }; }
  if (!object) return { verified: false, reason: "private_source_object_missing" };
  const metadata = object.customMetadata || {};
  if ((object.key !== undefined && object.key !== artifact.objectKey)
    || object.size !== artifact.bytes
    || metadata.sha256 !== artifact.sha256
    || metadata.packageId !== artifact.packageId
    || metadata.packageVersion !== artifact.packageVersion
    || metadata.licenseVersion !== artifact.licenseVersion
    || metadata.sourceCommit !== artifact.sourceCommit) {
    return { verified: false, reason: "private_source_object_metadata_mismatch" };
  }
  const storedSha256 = checksumHex(object.checksums?.sha256);
  if (!storedSha256) return { verified: false, reason: "private_source_object_checksum_missing" };
  if (storedSha256 !== artifact.sha256) return { verified: false, reason: "private_source_object_checksum_mismatch" };
  return {
    verified: true, objectKey: artifact.objectKey, bytes: object.size,
    sha256: storedSha256, packageId: artifact.packageId,
    packageVersion: artifact.packageVersion, licenseVersion: artifact.licenseVersion,
    sourceCommit: artifact.sourceCommit
  };
}

function checksumHex(value) {
  if (value instanceof ArrayBuffer) {
    return Array.from(new Uint8Array(value), byte => byte.toString(16).padStart(2,"0")).join("");
  }
  if (ArrayBuffer.isView(value)) {
    return Array.from(new Uint8Array(value.buffer,value.byteOffset,value.byteLength), byte => byte.toString(16).padStart(2,"0")).join("");
  }
  return null;
}

/**
 * Read an already-authorized immutable source artifact from a private R2-compatible
 * bucket binding. The caller must authenticate the licensee and run
 * authorizeSourceDownload() before calling this adapter.
 *
 * This adapter never creates public URLs, signed URLs, or storage credentials.
 */
export async function readAuthorizedSourceObject({ bucket, authorization } = {}) {
  if (!authorization || authorization.allowed !== true) return denied("source_download_not_authorized");
  if (!bucket || typeof bucket.get !== "function") return denied("private_bucket_unavailable");

  const { objectKey, packageId, packageVersion, licenseVersion, sha256, bytes } = authorization;
  if (typeof packageId !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(packageId)
    || typeof packageVersion !== "string" || typeof licenseVersion !== "string"
    || !SHA256.test(sha256 || "") || !Number.isSafeInteger(bytes) || bytes < 1
    || !OBJECT_KEY.test(objectKey || "") || !objectKey.endsWith("/" + sha256 + ".zip")) {
    return denied("source_download_authorization_malformed");
  }

  let object;
  try {
    object = await bucket.get(objectKey);
  } catch {
    return denied("private_source_storage_unavailable");
  }
  if (!object) return denied("private_source_object_missing");

  const metadata = object.customMetadata || {};
  if (object.size !== bytes || metadata.sha256 !== sha256
    || metadata.packageId !== packageId
    || metadata.packageVersion !== packageVersion
    || metadata.licenseVersion !== licenseVersion) {
    return denied("private_source_object_metadata_mismatch");
  }
  // Require the checksum R2 verified during put(); custom metadata alone is not
  // proof that the stored bytes match the manifest digest.
  const storedSha256 = checksumHex(object.checksums?.sha256);
  if (!storedSha256) return denied("private_source_object_checksum_missing");
  if (storedSha256 !== sha256) return denied("private_source_object_checksum_mismatch");
  if (!object.body) return denied("private_source_object_body_missing");

  return {
    found: true,
    body: object.body,
    bytes: object.size,
    etag: typeof object.etag === "string" ? object.etag : undefined,
    sha256,
    packageId,
    packageVersion,
    licenseVersion,
    contentType: "application/zip",
    filename: packageId + "-" + packageVersion + ".zip"
  };
}

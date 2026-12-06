const OBJECT_KEY = /^private\/blueprints\/[a-z0-9]+(?:-[a-z0-9]+)*\/\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\/[a-f0-9]{64}\.zip$/;
const SHA256 = /^[a-f0-9]{64}$/;

const denied = reason => ({ found: false, reason });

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

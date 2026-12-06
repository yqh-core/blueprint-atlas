const PACKAGE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

function plain(status, message, headers = {}) {
  return new Response(message, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...headers
    }
  });
}

/**
 * Build a non-cacheable HTTP attachment response after authorization and private
 * object retrieval have both succeeded. Authentication, authorization, storage
 * access and routing remain the caller's responsibility.
 */
export function createPrivateSourceResponse({ authorization, objectResult } = {}) {
  if (!authorization || authorization.allowed !== true) {
    return plain(403, "Source download is not authorized.");
  }
  if (!objectResult || objectResult.found !== true) {
    if (objectResult?.reason === "private_source_storage_unavailable"
      || objectResult?.reason === "private_bucket_unavailable") {
      return plain(503, "Source delivery is temporarily unavailable.");
    }
    if (objectResult?.reason === "private_source_object_missing") {
      return plain(404, "Source artifact was not found.");
    }
    return plain(502, "Source artifact could not be delivered.");
  }

  const { packageId, packageVersion, bytes, body, contentType } = objectResult;
  if (!PACKAGE_ID.test(packageId || "") || !SEMVER.test(packageVersion || "")
    || packageId !== authorization.packageId
    || packageVersion !== authorization.packageVersion
    || !Number.isSafeInteger(bytes) || bytes < 1
    || contentType !== "application/zip"
    || !body || typeof body.getReader !== "function") {
    return plain(502, "Source artifact could not be delivered.");
  }

  const filename = packageId + "-" + packageVersion + ".zip";
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Length": String(bytes),
      "Content-Disposition": 'attachment; filename="' + filename + '"',
      "Cache-Control": "private, no-store, max-age=0",
      "Pragma": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    }
  });
}

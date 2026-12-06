import { getAvailablePrivateSourceArtifactRecord } from "./private-source-artifact-registry.mjs";

const PACKAGE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

/**
 * Create the trusted server-side scope resolver used by
 * handlePrivateSourceDownload(). Package manifests must come from a server-side
 * catalogue/repository lookup, never from request data or a caller-supplied path.
 *
 * The resolver returns only an artifact whose registry status is currently
 * available and whose package/version/licence and rights fields match the
 * immutable registry record. Registry/storage errors intentionally propagate so
 * the HTTP handler can fail closed with a service-unavailable response.
 */
export function createPrivateSourceDeliveryScopeResolver({ db, loadPackageManifest } = {}) {
  if (!db || typeof db.prepare !== "function") {
    throw new TypeError("A private source artifact registry database is required.");
  }
  if (typeof loadPackageManifest !== "function") {
    throw new TypeError("A trusted server-side package manifest loader is required.");
  }

  return async function loadDeliveryScope({ packageId, packageVersion, licenseVersion } = {}) {
    if (!PACKAGE_ID.test(packageId || "")
      || !SEMVER.test(packageVersion || "")
      || !SEMVER.test(licenseVersion || "")) return null;

    const record = await getAvailablePrivateSourceArtifactRecord({
      db, packageId, packageVersion, licenseVersion
    });
    if (!record || record.artifact?.status !== "available") return null;

    const packageManifest = await loadPackageManifest({ packageId, packageVersion, licenseVersion });
    if (!packageManifest
      || packageManifest.id !== packageId
      || packageManifest.version !== packageVersion
      || packageManifest.commercial?.licenseVersion !== licenseVersion
      || packageManifest.commercial?.commercialLicense !== record.rights.commercialLicense
      || packageManifest.provenance?.rights?.externalUse !== record.rights.externalUse) return null;

    return { packageManifest, artifact: record.artifact };
  };
}

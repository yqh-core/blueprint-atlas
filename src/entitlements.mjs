export const ENTITLEMENT_USE_CASES = Object.freeze(["personalUse", "commercialUse", "clientDelivery", "agencyUse", "saasEmbedding", "sourceRedistribution", "resale"]);
const deny = reason => ({ allowed: false, reason });

/** Fail-closed evaluator. It never issues grants or processes payments. */
export function evaluateEntitlement({ grant, packageManifest, useCase, projectId, seatId, now = new Date() } = {}) {
  if (!packageManifest?.id || !packageManifest?.version) return deny("package_manifest_missing");
  if (!ENTITLEMENT_USE_CASES.includes(useCase)) return deny("unknown_use_case");
  const rights = packageManifest.provenance?.rights;
  if (packageManifest.commercial?.commercialLicense === "not granted" || packageManifest.provenance?.source?.publisherAttestation !== "confirmed" || rights?.externalUse !== "granted" || !packageManifest.commercial?.licenseVersion) return deny("package_rights_not_approved");
  if (!grant || grant.status !== "active") return deny("no_active_grant");
  if (grant.packageId !== packageManifest.id || grant.packageVersion !== packageManifest.version) return deny("package_version_mismatch");
  if (grant.licenseVersion !== packageManifest.commercial.licenseVersion) return deny("license_version_mismatch");
  if (!grant.grantId || !grant.issuedAt || grant.permissions?.[useCase] !== true) return deny("permission_not_granted");
  const current = new Date(now).getTime();
  const starts = new Date(grant.validFrom || grant.issuedAt).getTime();
  const ends = grant.expiresAt ? new Date(grant.expiresAt).getTime() : Number.POSITIVE_INFINITY;
  if (!Number.isFinite(current) || !Number.isFinite(starts) || current < starts) return deny("grant_not_yet_valid");
  if (grant.expiresAt && !Number.isFinite(ends)) return deny("invalid_expiry");
  if (current >= ends) return deny("grant_expired");
  if (grant.maxProjects !== undefined && (!Number.isInteger(grant.maxProjects) || grant.maxProjects < 1 || !projectId || !Array.isArray(grant.projectIds) || !grant.projectIds.includes(projectId) || grant.projectIds.length > grant.maxProjects)) return deny("project_scope_exceeded");
  if (grant.maxSeats !== undefined && (!Number.isInteger(grant.maxSeats) || grant.maxSeats < 1 || !seatId || !Array.isArray(grant.seatIds) || !grant.seatIds.includes(seatId) || grant.seatIds.length > grant.maxSeats)) return deny("seat_scope_exceeded");
  return { allowed: true, reason: "explicit_grant_valid", grantId: grant.grantId, packageId: packageManifest.id, packageVersion: packageManifest.version, licenseVersion: grant.licenseVersion };
}

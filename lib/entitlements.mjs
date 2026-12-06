export const ENTITLEMENT_USE_CASES = Object.freeze(["sourceDownload", "personalUse", "commercialUse", "clientDelivery", "agencyUse", "saasEmbedding", "sourceRedistribution", "resale"]);
const GRANT_FIELDS = new Set([
  "schemaVersion", "grantId", "status", "packageId", "packageVersion", "licenseVersion", "licenseeId",
  "permissions", "issuedAt", "validFrom", "expiresAt", "suspensionReason", "maxProjects", "projectIds",
  "maxSeats", "seatIds", "orderId", "paymentProvider", "paymentEventId", "sourceReleaseCommit"
]);
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const OPAQUE_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

function invalidGrant(reason) { return { valid: false, reason }; }
function validDate(value) { return typeof value === "string" && ISO_DATE.test(value) && Number.isFinite(Date.parse(value)); }

/** Structural validation for trusted server-issued grants; it does not authenticate the issuer. */
export function validateEntitlementGrant(grant) {
  if (!grant || typeof grant !== "object" || Array.isArray(grant)) return invalidGrant("grant_not_object");
  if (Object.keys(grant).some(key => !GRANT_FIELDS.has(key))) return invalidGrant("grant_has_unknown_fields");
  if (grant.schemaVersion !== "1.0.0") return invalidGrant("grant_unsupported_schema");
  for (const key of ["grantId", "packageId", "packageVersion", "licenseVersion", "licenseeId"]) {
    if (typeof grant[key] !== "string" || !grant[key].trim()) return invalidGrant("grant_missing_" + key);
  }
  if (!OPAQUE_ID.test(grant.grantId) || !OPAQUE_ID.test(grant.licenseeId)) return invalidGrant("grant_invalid_identifier");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(grant.packageId)) return invalidGrant("grant_invalid_package_id");
  if (!SEMVER.test(grant.packageVersion) || !SEMVER.test(grant.licenseVersion)) return invalidGrant("grant_invalid_version");
  if (grant.status !== "active" && grant.status !== "suspended" && grant.status !== "revoked") return invalidGrant("grant_invalid_status");
  if (grant.status === "suspended" && !/^[a-z][a-z0-9._-]{1,95}$/.test(grant.suspensionReason || "")) {
    return invalidGrant("grant_suspension_reason_required");
  }
  if (grant.status !== "suspended" && grant.suspensionReason !== undefined) {
    return invalidGrant("grant_suspension_reason_unexpected");
  }
  if (!validDate(grant.issuedAt) || (grant.validFrom !== undefined && !validDate(grant.validFrom))
    || (grant.expiresAt !== undefined && !validDate(grant.expiresAt))) return invalidGrant("grant_invalid_dates");
  if (grant.expiresAt && Date.parse(grant.expiresAt) <= Date.parse(grant.issuedAt)) return invalidGrant("grant_invalid_expiry_order");
  if (grant.validFrom && Date.parse(grant.validFrom) < Date.parse(grant.issuedAt)) return invalidGrant("grant_invalid_valid_from");
  if (!grant.permissions || typeof grant.permissions !== "object" || Array.isArray(grant.permissions)) return invalidGrant("grant_invalid_permissions");
  const permissionKeys = Object.keys(grant.permissions);
  if (!permissionKeys.length || permissionKeys.some(key => !ENTITLEMENT_USE_CASES.includes(key))
    || permissionKeys.some(key => typeof grant.permissions[key] !== "boolean")
    || !permissionKeys.some(key => grant.permissions[key] === true)) return invalidGrant("grant_invalid_permissions");
  if (grant.maxProjects !== undefined || grant.projectIds !== undefined) {
    if (!Number.isInteger(grant.maxProjects) || grant.maxProjects < 1 || !Array.isArray(grant.projectIds)
      || !grant.projectIds.length || grant.projectIds.length > grant.maxProjects
      || grant.projectIds.some(id => typeof id !== "string" || !OPAQUE_ID.test(id))
      || new Set(grant.projectIds).size !== grant.projectIds.length) return invalidGrant("grant_invalid_project_scope");
  }
  if (grant.maxSeats !== undefined || grant.seatIds !== undefined) {
    if (!Number.isInteger(grant.maxSeats) || grant.maxSeats < 1 || !Array.isArray(grant.seatIds)
      || !grant.seatIds.length || grant.seatIds.length > grant.maxSeats
      || grant.seatIds.some(id => typeof id !== "string" || !OPAQUE_ID.test(id))
      || new Set(grant.seatIds).size !== grant.seatIds.length) return invalidGrant("grant_invalid_seat_scope");
  }
  if (grant.paymentProvider !== undefined || grant.paymentEventId !== undefined || grant.orderId !== undefined) {
    if (typeof grant.paymentProvider !== "string" || !/^[a-z][a-z0-9-]{1,31}$/.test(grant.paymentProvider)
      || typeof grant.paymentEventId !== "string" || !OPAQUE_ID.test(grant.paymentEventId)
      || typeof grant.orderId !== "string" || !OPAQUE_ID.test(grant.orderId)) return invalidGrant("grant_invalid_payment_reference");
  }
  if (grant.sourceReleaseCommit !== undefined && !/^[a-f0-9]{40}$/.test(grant.sourceReleaseCommit)) return invalidGrant("grant_invalid_source_commit");
  return { valid: true, reason: "grant_structure_valid" };
}

const deny = reason => ({ allowed: false, reason });

/** Fail-closed evaluator. It never issues grants or processes payments. */
export function evaluateEntitlement({ grant, packageManifest, useCase, licenseeId, projectId, seatId, now = new Date() } = {}) {
  if (!packageManifest?.id || !packageManifest?.version) return deny("package_manifest_missing");
  if (!ENTITLEMENT_USE_CASES.includes(useCase)) return deny("unknown_use_case");
  const rights = packageManifest.provenance?.rights;
  if (packageManifest.commercial?.commercialLicense === "not granted" || packageManifest.provenance?.source?.publisherAttestation !== "confirmed" || rights?.externalUse !== "granted" || !packageManifest.commercial?.licenseVersion) return deny("package_rights_not_approved");
  if (!grant || grant.status !== "active") return deny("no_active_grant");
  if (grant.expiresAt && !Number.isFinite(new Date(grant.expiresAt).getTime())) return deny("invalid_expiry");
  const grantValidation = validateEntitlementGrant(grant);
  if (!grantValidation.valid) return deny("grant_malformed");
  if (!licenseeId || grant.licenseeId !== licenseeId) return deny("licensee_mismatch");
  if (grant.packageId !== packageManifest.id || grant.packageVersion !== packageManifest.version) return deny("package_version_mismatch");
  if (grant.licenseVersion !== packageManifest.commercial.licenseVersion) return deny("license_version_mismatch");
  if (!grant.grantId || !grant.issuedAt || grant.permissions?.[useCase] !== true) return deny("permission_not_granted");
  const current = new Date(now).getTime();
  const starts = new Date(grant.validFrom || grant.issuedAt).getTime();
  const ends = grant.expiresAt ? new Date(grant.expiresAt).getTime() : Number.POSITIVE_INFINITY;
  if (!Number.isFinite(current) || !Number.isFinite(starts) || current < starts) return deny("grant_not_yet_valid");
  if (current >= ends) return deny("grant_expired");
  if (grant.maxProjects !== undefined && (!Number.isInteger(grant.maxProjects) || grant.maxProjects < 1 || !projectId || !Array.isArray(grant.projectIds) || !grant.projectIds.includes(projectId) || grant.projectIds.length > grant.maxProjects)) return deny("project_scope_exceeded");
  if (grant.maxSeats !== undefined && (!Number.isInteger(grant.maxSeats) || grant.maxSeats < 1 || !seatId || !Array.isArray(grant.seatIds) || !grant.seatIds.includes(seatId) || grant.seatIds.length > grant.maxSeats)) return deny("seat_scope_exceeded");
  return { allowed: true, reason: "explicit_grant_valid", grantId: grant.grantId, packageId: packageManifest.id, packageVersion: packageManifest.version, licenseVersion: grant.licenseVersion };
}

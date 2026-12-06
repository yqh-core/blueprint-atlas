import test from "node:test";
import assert from "node:assert/strict";
import { evaluateEntitlement, validateEntitlementGrant } from "../lib/entitlements.mjs";
const now = new Date("2026-12-04T12:00:00Z");
const base = { id: "sample-kit", version: "1.2.3", commercial: { commercialLicense: "not granted" }, provenance: { source: { publisherAttestation: "pending" }, rights: { externalUse: "not granted" } } };
const grant = { schemaVersion: "1.0.0", grantId: "grant-001", status: "active", packageId: "sample-kit", packageVersion: "1.2.3", licenseVersion: "1.0.0", licenseeId: "licensee-001", issuedAt: "2026-12-01T00:00:00Z", expiresAt: "2027-12-01T00:00:00Z", permissions: { personalUse: true, commercialUse: false }, maxProjects: 1, projectIds: ["project-001"] };
const approved = { ...base, commercial: { commercialLicense: "personal", licenseVersion: "1.0.0" }, provenance: { source: { publisherAttestation: "confirmed" }, rights: { externalUse: "granted" } } };
test("denies by default until package rights are approved", () => { assert.equal(evaluateEntitlement({ grant, packageManifest: base, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "package_rights_not_approved"); assert.equal(evaluateEntitlement({ packageManifest: base, licenseeId: "licensee-001", useCase: "personalUse", now }).allowed, false); });
test("allows only explicit permissions for exact package and version", () => { assert.equal(evaluateEntitlement({ grant, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).allowed, true); assert.equal(evaluateEntitlement({ grant, packageManifest: approved, licenseeId: "licensee-001", useCase: "commercialUse", projectId: "project-001", now }).reason, "permission_not_granted"); assert.equal(evaluateEntitlement({ grant: { ...grant, packageVersion: "1.2.2" }, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "package_version_mismatch"); });
test("rejects expired and out-of-scope grants", () => { assert.equal(evaluateEntitlement({ grant: { ...grant, expiresAt: "2026-12-04T11:59:59Z" }, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "grant_expired"); assert.equal(evaluateEntitlement({ grant, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "other", now }).reason, "project_scope_exceeded"); });
test("rejects malformed expiry dates", () => { assert.equal(evaluateEntitlement({ grant: { ...grant, expiresAt: "not-a-date" }, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "invalid_expiry"); });
test("rejects future grants and unapproved use cases", () => { assert.equal(evaluateEntitlement({ grant: { ...grant, validFrom: "2026-12-05T00:00:00Z" }, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "grant_not_yet_valid"); assert.equal(evaluateEntitlement({ grant, packageManifest: approved, licenseeId: "licensee-001", useCase: "resale", projectId: "project-001", now }).reason, "permission_not_granted"); });

test("validates server-issued grant structure and rejects unknown fields", () => {
 assert.deepEqual(validateEntitlementGrant(grant), { valid: true, reason: "grant_structure_valid" });
 assert.equal(validateEntitlementGrant({ ...grant, unexpected: true }).reason, "grant_has_unknown_fields");
 assert.equal(validateEntitlementGrant({ ...grant, schemaVersion: "9.9.9" }).reason, "grant_unsupported_schema");
 assert.equal(validateEntitlementGrant({ ...grant, licenseeId: "" }).reason, "grant_missing_licenseeId");
 assert.equal(validateEntitlementGrant({ ...grant, licenseVersion: "1x0x0" }).reason, "grant_invalid_version");
});
test("requires project and seat scope declarations to be internally consistent", () => {
 assert.equal(validateEntitlementGrant({ ...grant, maxProjects: 2, projectIds: ["project-001"] }).valid, true);
 assert.equal(validateEntitlementGrant({ ...grant, maxProjects: 1, projectIds: ["project-001", "project-002"] }).reason, "grant_invalid_project_scope");
 assert.equal(validateEntitlementGrant({ ...grant, maxSeats: 2, seatIds: ["seat-001"] }).valid, true);
 assert.equal(validateEntitlementGrant({ ...grant, maxSeats: 1, seatIds: ["seat-001", "seat-001"] }).reason, "grant_invalid_seat_scope");
});
test("requires payment provider, order and event references as an all-or-none tuple", () => {
 assert.equal(validateEntitlementGrant({ ...grant, orderId: "order-001", paymentProvider: "paddle", paymentEventId: "evt-001" }).valid, true);
 assert.equal(validateEntitlementGrant({ ...grant, paymentProvider: "paddle" }).reason, "grant_invalid_payment_reference");
});
test("fails closed on malformed grant records before granting a use case", () => {
 assert.equal(evaluateEntitlement({ grant: { ...grant, unexpected: true }, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "grant_malformed");
});

test("binds each grant to the authenticated licensee", () => {
 assert.equal(evaluateEntitlement({ grant, packageManifest: approved, useCase: "personalUse", licenseeId: "another-licensee", projectId: "project-001", now }).reason, "licensee_mismatch");
 assert.equal(evaluateEntitlement({ grant, packageManifest: approved, useCase: "personalUse", projectId: "project-001", now }).reason, "licensee_mismatch");
});

test("suspended grants require an explicit reason and are denied by the entitlement evaluator", () => {
 const suspended = { ...grant, status: "suspended", suspensionReason: "payment_dispute_open" };
 assert.deepEqual(validateEntitlementGrant(suspended), { valid: true, reason: "grant_structure_valid" });
 assert.equal(validateEntitlementGrant({ ...grant, status: "suspended" }).reason, "grant_suspension_reason_required");
 assert.equal(validateEntitlementGrant({ ...grant, suspensionReason: "payment_dispute_open" }).reason, "grant_suspension_reason_unexpected");
 assert.equal(evaluateEntitlement({ grant: suspended, packageManifest: approved, licenseeId: "licensee-001", useCase: "personalUse", projectId: "project-001", now }).reason, "no_active_grant");
});

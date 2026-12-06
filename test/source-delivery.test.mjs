import test from "node:test";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { authorizeSourceDownload, validateSourceArtifact } from "../lib/source-delivery.mjs";

const packageManifest = {
  id: "sample-kit",
  version: "1.2.0",
  commercial: { licenseVersion: "1.0.0", commercialLicense: "granted" },
  provenance: {
    source: { publisherAttestation: "confirmed" },
    rights: { externalUse: "granted" }
  }
};
const artifact = {
  schemaVersion: "1.0.0",
  packageId: "sample-kit",
  packageVersion: "1.2.0",
  licenseVersion: "1.0.0",
  sourceCommit: "a".repeat(40),
  sha256: "b".repeat(64),
  objectKey: "private/blueprints/sample-kit/1.2.0/" + "b".repeat(64) + ".zip",
  bytes: 2048,
  status: "available",
  createdAt: "2026-12-06T00:00:00.000Z"
};
const grant = {
  schemaVersion: "1.0.0",
  grantId: "grant:sample:001",
  status: "active",
  packageId: "sample-kit",
  packageVersion: "1.2.0",
  licenseVersion: "1.0.0",
  licenseeId: "licensee:sample",
  permissions: { sourceDownload: true, commercialUse: true },
  issuedAt: "2026-12-06T00:00:00.000Z",
  orderId: "order:sample:001",
  paymentProvider: "provider-test",
  paymentEventId: "event:sample:001"
};

test("private source artifact metadata validates and is content-addressed", () => {
  assert.deepEqual(validateSourceArtifact(artifact), { valid: true, reason: "artifact_metadata_valid" });
  assert.equal(validateSourceArtifact({ ...artifact, objectKey: "https://example.com/file.zip" }).reason, "artifact_invalid_object_key");
  assert.equal(validateSourceArtifact({ ...artifact, objectKey: artifact.objectKey.replace("b".repeat(64), "c".repeat(64)) }).reason, "artifact_digest_key_mismatch");
  assert.equal(validateSourceArtifact({ ...artifact, objectKey: "private/blueprints/../secret.zip" }).reason, "artifact_invalid_object_key");
  assert.equal(validateSourceArtifact({ ...artifact, publicUrl: "https://example.com/file.zip" }).reason, "artifact_has_unknown_fields");
});

test("download authorization requires an active matching sourceDownload entitlement", () => {
  const result = authorizeSourceDownload({ grant, packageManifest, artifact, licenseeId: "licensee:sample", now: "2026-12-06T00:01:00.000Z" });
  assert.equal(result.allowed, true);
  assert.equal(result.objectKey, artifact.objectKey);
  assert.equal(result.sha256, artifact.sha256);
  assert.equal("url" in result, false);
  assert.equal("signedUrl" in result, false);
});

test("download authorization denies licensee, package and version mismatches", () => {
  assert.equal(authorizeSourceDownload({ grant, packageManifest, artifact, licenseeId: "licensee:other" }).reason, "licensee_mismatch");
  assert.equal(authorizeSourceDownload({ grant, packageManifest, artifact, licenseeId: "licensee:sample", artifact: { ...artifact, packageVersion: "2.0.0" } }).reason, "source_artifact_version_mismatch");
  assert.equal(authorizeSourceDownload({ grant: { ...grant, permissions: { commercialUse: true } }, packageManifest, artifact, licenseeId: "licensee:sample" }).reason, "permission_not_granted");
});

test("download authorization fails closed for missing rights, unapproved package and withdrawn artifact", () => {
  assert.equal(authorizeSourceDownload({ grant, packageManifest: { ...packageManifest, provenance: { rights: { externalUse: "not granted" } } }, artifact, licenseeId: "licensee:sample" }).reason, "package_rights_not_approved");
  assert.equal(authorizeSourceDownload({ grant, packageManifest, artifact: { ...artifact, status: "withdrawn", withdrawnAt: "2026-12-06T00:00:00.000Z" }, licenseeId: "licensee:sample" }).reason, "source_artifact_withdrawn");
  assert.equal(authorizeSourceDownload({ grant, packageManifest, artifact: { ...artifact, status: "staged" }, licenseeId: "licensee:sample" }).reason, "source_artifact_not_available");
});

test("download authorization rejects malformed grants and mismatched artifact licence versions", () => {
  assert.equal(authorizeSourceDownload({ grant: { ...grant, paymentEventId: undefined }, packageManifest, artifact, licenseeId: "licensee:sample" }).reason, "grant_malformed");
  assert.equal(authorizeSourceDownload({ grant, packageManifest, artifact: { ...artifact, licenseVersion: "2.0.0" }, licenseeId: "licensee:sample" }).reason, "source_artifact_version_mismatch");
});
 
test("source artifact and entitlement schemas preserve the private-download boundary", async () => {
  const sourceSchema = JSON.parse(await readFile(new URL("../schemas/source-artifact.schema.v1.json", import.meta.url), "utf8"));
  const grantSchema = JSON.parse(await readFile(new URL("../schemas/entitlement-grant.schema.v1.json", import.meta.url), "utf8"));
  assert.equal(sourceSchema.additionalProperties, false);
  assert.equal(sourceSchema.properties.objectKey.type, "string");
  assert.equal("url" in sourceSchema.properties, false);
  assert.equal("signedUrl" in sourceSchema.properties, false);
  assert.equal(grantSchema.properties.permissions.properties.sourceDownload.type, "boolean");
});

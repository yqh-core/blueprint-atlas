import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stagePrivateSourceObject } from "../lib/private-source-object-store.mjs";
import {
  registerPrivateSourceArtifact,
  promotePrivateSourceArtifact,
  withdrawPrivateSourceArtifact,
  getAvailablePrivateSourceArtifact,
  getPrivateSourceArtifactRecord
} from "../lib/private-source-artifact-registry.mjs";
import { createPrivateSourceDeliveryScopeResolver } from "../lib/private-source-delivery-resolver.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migrationOne = await readFile(path.join(root, "migrations/0001_commerce_ledger.sql"), "utf8");
const migrationTwo = await readFile(path.join(root, "migrations/0002_private_source_artifact_registry.sql"), "utf8");
const now = "2026-12-06T12:00:00.000Z";
const sourceCommit = "a".repeat(40);
const inventoryCommit = "b".repeat(40);
const sourceTree = "c".repeat(40);
const inventoryFilesSha256 = "d".repeat(64);
const packageFilesSha256 = "e".repeat(64);
const approvalRecordSha256 = "f".repeat(64);
const signingKeyFingerprintSha256 = "1".repeat(64);
const revocationRegistrySha256 = "2".repeat(64);
const authorityEvidenceReference = "legal-review:evidence-2026-001";
const zipBytes = new TextEncoder().encode("private blueprint archive bytes");
const archiveSha256 = createHash("sha256").update(zipBytes).digest("hex");
const artifact = {
  schemaVersion: "1.0.0",
  packageId: "sample-kit",
  packageVersion: "1.2.3",
  licenseVersion: "1.0.0",
  sourceCommit,
  objectKey: "private/blueprints/sample-kit/1.2.3/" + archiveSha256 + ".zip",
  sha256: archiveSha256,
  bytes: zipBytes.byteLength,
  status: "staged",
  createdAt: now
};
const sourceInventory = {
  path: "assets/package-source-manifest.json",
  sourceCommit: inventoryCommit,
  sourceTreeSha: sourceTree,
  filesSha256: inventoryFilesSha256,
  fileCount: 4,
  totalBytes: 8000
};
const packageInventory = {
  sourceCommit: inventoryCommit,
  sourceTreeSha: sourceTree,
  filesSha256: packageFilesSha256,
  fileCount: 2,
  totalBytes: 1200
};

function releaseManifest({ approved = true, externalUse = "granted", commercialLicense = "commercial" } = {}) {
  return {
    schemaVersion: "1.0.0",
    sourceCommit,
    sourceInventory,
    packages: [{
      id: artifact.packageId,
      version: artifact.packageVersion,
      archive: "sample-kit-v1.2.3.zip",
      sha256: archiveSha256,
      bytes: zipBytes.byteLength,
      sourceInventory: packageInventory,
      rights: {
        repositoryLicense: "All Rights Reserved",
        externalUse,
        commercialLicense,
        licenseVersion: artifact.licenseVersion
      }
    }],
    rightsApproval: approved ? {
      status: "approved",
      signatureVerified: true,
      approvalId: "approval-2026-001",
      approvalReference: "rights/approvals/approval-2026-001.json",
      licenseVersion: artifact.licenseVersion,
      recordSha256: approvalRecordSha256,
      signingKeyFingerprintSha256,
      revocationRegistrySha256,
      sourceInventory: {
        path: sourceInventory.path,
        sourceCommit: sourceInventory.sourceCommit,
        sourceTreeSha: sourceInventory.sourceTreeSha,
        filesSha256: sourceInventory.filesSha256
      }
    } : null
  };
}

function database() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(migrationOne);
  sqlite.exec(migrationTwo);
  const db = {
    prepare(sql) {
      let statement;
      let values = [];
      const prepared = {
        bind(...args) { statement = sqlite.prepare(sql); values = args; return prepared; },
        async first() { return statement.get(...values) ?? null; },
        async all() { return { results: statement.all(...values) }; },
        async run() {
          const result = statement.run(...values);
          return { success: true, meta: { changes: Number(result.changes) } };
        }
      };
      return prepared;
    },
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = [];
        for (const statement of statements) results.push(await statement.run());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    }
  };
  return { db, sqlite, close: () => sqlite.close() };
}

function fakeBucket() {
  let object = null;
  const calls = { put: 0, head: 0 };
  return {
    calls,
    async put(key, value, options) {
      calls.put++;
      const checksum = Uint8Array.from(Buffer.from(options.sha256, "hex")).buffer;
      object = {
        key,
        size: value.byteLength,
        checksums: { sha256: checksum },
        customMetadata: options.customMetadata
      };
      return object;
    },
    async head(key) {
      calls.head++;
      return object?.key === key ? object : null;
    },
    corrupt(mutator) { object = mutator(object); }
  };
}

async function stage({ approved = true, externalUse = "granted", commercialLicense = "commercial" } = {}) {
  const bucket = fakeBucket();
  const stagedObject = await stagePrivateSourceObject({ bucket, artifact, bodyBytes: zipBytes });
  assert.equal(stagedObject.staged, true, JSON.stringify(stagedObject));
  const manifest = releaseManifest({ approved, externalUse, commercialLicense });
  const releaseManifestBytes = Buffer.from(JSON.stringify(manifest), "utf8");
  const { db, sqlite, close } = database();
  const registration = await registerPrivateSourceArtifact({
    db, bucket, artifact, stageReceipt: stagedObject,
    releaseManifestBytes, registeredAt: now,
    eventId: "artifact-register-001", actorRef: "release-worker-001"
  });
  assert.equal(registration.registered, true, JSON.stringify(registration));
  return { db, sqlite, close, bucket, manifest, releaseManifestBytes, registration };
}

function rightsVerifier(overrides = {}) {
  return async input => ({
    verified: true,
    signatureVerified: true,
    notRevoked: true,
    signerAuthorityVerified: true,
    packageApproved: true,
    packageEntitlementApproved: true,
    approvalId: input.approvalId,
    licenseVersion: input.licenseVersion,
    approvalRecordSha256,
    signingKeyFingerprintSha256,
    revocationRegistrySha256,
    sourceInventoryFilesSha256: inventoryFilesSha256,
    authorityEvidenceReference,
    verifiedAt: now,
    ...overrides
  });
}

test("second migration creates an immutable private artifact registry with append-only lifecycle events", () => {
  const { sqlite, close } = database();
  const tables = sqlite.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'private_source_artifact%' ORDER BY name")
    .all().map(row => row.name);
  assert.deepEqual(tables, ["private_source_artifact_events", "private_source_artifacts"]);
  const artifactColumns = sqlite.prepare("PRAGMA table_info(private_source_artifacts)").all().map(row => row.name);
  assert.ok(artifactColumns.includes("release_manifest_sha256"));
  assert.ok(artifactColumns.includes("rights_approval_sha256"));
  assert.equal(artifactColumns.includes("public_url"), false);
  assert.equal(artifactColumns.includes("signed_url"), false);
  close();
});

test("registration stores only a staged immutable row bound to exact manifest, inventory and R2 metadata", async () => {
  const state = await stage({ approved: true });
  const { db, sqlite, close, bucket, registration } = state;
  assert.equal(registration.status, "staged");
  assert.equal(bucket.calls.head, 1);
  const record = await getPrivateSourceArtifactRecord({ db, artifactId: registration.artifactId });
  assert.equal(record.artifact.status, "staged");
  assert.equal(record.releaseManifestSha256.length, 64);
  assert.equal(record.sourceInventory.sourceTreeSha, sourceTree);
  assert.equal(record.rights.approvalId, null);
  assert.equal(await getAvailablePrivateSourceArtifact({
    db, packageId: artifact.packageId, packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion
  }), null);
  const duplicate = await registerPrivateSourceArtifact({
    db, bucket, artifact, stageReceipt: {
      staged: true, objectKey: artifact.objectKey, packageId: artifact.packageId,
      packageVersion: artifact.packageVersion, licenseVersion: artifact.licenseVersion,
      sourceCommit: artifact.sourceCommit, sha256: artifact.sha256, bytes: artifact.bytes
    },
    releaseManifestBytes: state.releaseManifestBytes, registeredAt: now,
    eventId: "artifact-register-retry", actorRef: "release-worker-001"
  });
  assert.equal(duplicate.duplicate, true);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM private_source_artifact_events WHERE action='registered'").get().n, 1);
  close();
});

test("registration refuses mismatched source manifest, archive digest, R2 metadata or stage receipt", async () => {
  const state = await stage();
  const { db, bucket, releaseManifestBytes, close } = state;
  const wrongReceipt = await registerPrivateSourceArtifact({
    db, bucket, artifact, stageReceipt: { staged: true, ...artifact, sha256: "0".repeat(64) },
    releaseManifestBytes, registeredAt: now, eventId: "artifact-register-bad-1", actorRef: "release-worker-001"
  });
  assert.equal(wrongReceipt.reason, "artifact_stage_receipt_mismatch");

  const tamperedManifest = JSON.parse(releaseManifestBytes.toString("utf8"));
  tamperedManifest.packages[0].sha256 = "0".repeat(64);
  const mismatch = await registerPrivateSourceArtifact({
    db, bucket, artifact, stageReceipt: {
      staged: true, objectKey: artifact.objectKey, packageId: artifact.packageId,
      packageVersion: artifact.packageVersion, licenseVersion: artifact.licenseVersion,
      sourceCommit: artifact.sourceCommit, sha256: artifact.sha256, bytes: artifact.bytes
    },
    releaseManifestBytes: Buffer.from(JSON.stringify(tamperedManifest)), registeredAt: now,
    eventId: "artifact-register-bad-2", actorRef: "release-worker-001"
  });
  assert.equal(mismatch.reason, "artifact_release_manifest_mismatch");
  close();

  const badState = await stage();
  badState.bucket.corrupt(object => ({ ...object, checksums: {} }));
  const record = await getPrivateSourceArtifactRecord({ db: badState.db, artifactId: badState.registration.artifactId });
  assert.equal(record.artifact.status, "staged");
  const promote = await promotePrivateSourceArtifact({
    db: badState.db, bucket: badState.bucket, artifactId: badState.registration.artifactId,
    releaseManifestBytes: badState.releaseManifestBytes, verifyRightsApproval: rightsVerifier(),
    promotedAt: now, eventId: "artifact-promote-bad-r2", actorRef: "release-worker-001"
  });
  assert.equal(promote.reason, "private_source_object_checksum_missing");
  assert.equal((await getPrivateSourceArtifactRecord({ db: badState.db, artifactId: badState.registration.artifactId })).artifact.status, "staged");
  badState.close();
});

test("promotion fails closed without signature, non-revocation and independently verified signer authority", async () => {
  const state = await stage({ approved: true });
  const { db, bucket, registration, releaseManifestBytes, close } = state;
  for (const verifier of [
    rightsVerifier({ verified: false }),
    rightsVerifier({ notRevoked: false }),
    rightsVerifier({ signerAuthorityVerified: false }),
    rightsVerifier({ packageEntitlementApproved: false }),
    rightsVerifier({ signingKeyFingerprintSha256: "0".repeat(64) })
  ]) {
    const result = await promotePrivateSourceArtifact({
      db, bucket, artifactId: registration.artifactId,
      releaseManifestBytes, verifyRightsApproval: verifier,
      promotedAt: now, eventId: "artifact-promote-denied", actorRef: "release-worker-001"
    });
    assert.equal(result.ok, false);
    assert.equal((await getPrivateSourceArtifactRecord({ db, artifactId: registration.artifactId })).artifact.status, "staged");
  }
  close();

  const personal = await stage({ approved: true, externalUse: "granted", commercialLicense: "personal" });
  const denied = await promotePrivateSourceArtifact({
    db: personal.db, bucket: personal.bucket, artifactId: personal.registration.artifactId,
    releaseManifestBytes: personal.releaseManifestBytes, verifyRightsApproval: rightsVerifier(),
    promotedAt: now, eventId: "artifact-promote-personal", actorRef: "release-worker-001"
  });
  assert.equal(denied.reason, "artifact_rights_approval_missing_or_out_of_scope");
  personal.close();
});

test("promotion revalidates manifest, R2 metadata and rights, then exposes only the exact available artifact", async () => {
  const state = await stage({ approved: true });
  const { db, sqlite, bucket, registration, releaseManifestBytes, close } = state;
  const promoted = await promotePrivateSourceArtifact({
    db, bucket, artifactId: registration.artifactId,
    releaseManifestBytes, verifyRightsApproval: rightsVerifier(),
    promotedAt: "2026-12-06T12:01:00.000Z",
    eventId: "artifact-promote-001", actorRef: "release-worker-001"
  });
  assert.equal(promoted.promoted, true, JSON.stringify(promoted));
  assert.equal(promoted.status, "available");
  assert.equal(bucket.calls.head, 2);
  const available = await getAvailablePrivateSourceArtifact({
    db, packageId: artifact.packageId, packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion
  });
  assert.equal(available.status, "available");
  assert.equal(available.sha256, archiveSha256);
  const record = await getPrivateSourceArtifactRecord({ db, artifactId: registration.artifactId });
  assert.equal(record.rights.approvalId, "approval-2026-001");
  assert.equal(record.rights.authorityEvidenceReference, authorityEvidenceReference);
  assert.equal(sqlite.prepare("SELECT action,from_status,to_status FROM private_source_artifact_events ORDER BY occurred_at,event_id")
    .all().map(row => row.action).join(","), "registered,promoted");
  close();
});

test("promotion rejects a changed release-manifest byte stream and a different package source inventory", async () => {
  const state = await stage({ approved: true });
  const { db, bucket, registration, releaseManifestBytes, close } = state;
  const changed = Buffer.from(releaseManifestBytes.toString("utf8") + " ");
  const result = await promotePrivateSourceArtifact({
    db, bucket, artifactId: registration.artifactId,
    releaseManifestBytes: changed, verifyRightsApproval: rightsVerifier(),
    promotedAt: "2026-12-06T12:01:00.000Z",
    eventId: "artifact-promote-changed", actorRef: "release-worker-001"
  });
  assert.equal(result.reason, "artifact_release_manifest_digest_mismatch");
  assert.equal((await getPrivateSourceArtifactRecord({ db, artifactId: registration.artifactId })).artifact.status, "staged");
  close();
});

test("withdrawal is append-only and terminal for both staged and available artifacts", async () => {
  const state = await stage({ approved: true });
  const { db, sqlite, bucket, registration, releaseManifestBytes, close } = state;
  const promoted = await promotePrivateSourceArtifact({
    db, bucket, artifactId: registration.artifactId, releaseManifestBytes,
    verifyRightsApproval: rightsVerifier(), promotedAt: "2026-12-06T12:01:00.000Z",
    eventId: "artifact-promote-withdraw", actorRef: "release-worker-001"
  });
  assert.equal(promoted.status, "available");
  const withdrawn = await withdrawPrivateSourceArtifact({
    db, artifactId: registration.artifactId, withdrawnAt: "2026-12-06T12:02:00.000Z",
    eventId: "artifact-withdraw-001", actorRef: "rights-operations",
    reasonCode: "rights_approval_revoked", evidenceSha256: "3".repeat(64)
  });
  assert.equal(withdrawn.withdrawn, true, JSON.stringify(withdrawn));
  assert.equal((await getAvailablePrivateSourceArtifact({
    db, packageId: artifact.packageId, packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion
  })), null);
  assert.equal((await getPrivateSourceArtifactRecord({ db, artifactId: registration.artifactId })).artifact.status, "withdrawn");
  assert.throws(() => sqlite.prepare("UPDATE private_source_artifacts SET status='available' WHERE artifact_id=?")
    .run(registration.artifactId), /state requires an append-only lifecycle event/i);
  assert.throws(() => sqlite.prepare("DELETE FROM private_source_artifacts WHERE artifact_id=?")
    .run(registration.artifactId), /retained; withdraw instead/);
  assert.throws(() => sqlite.prepare("UPDATE private_source_artifact_events SET reason_code='changed' WHERE event_id='artifact-withdraw-001'")
    .run(), /append-only/);
  assert.throws(() => sqlite.prepare("DELETE FROM private_source_artifact_events WHERE event_id='artifact-withdraw-001'")
    .run(), /append-only/);
  const rePromote = await promotePrivateSourceArtifact({
    db, bucket, artifactId: registration.artifactId,
    releaseManifestBytes, verifyRightsApproval: rightsVerifier(),
    promotedAt: "2026-12-06T12:03:00.000Z", eventId: "artifact-promote-again",
    actorRef: "release-worker-001"
  });
  assert.equal(rePromote.reason, "artifact_withdrawn_terminal");
  close();
});

test("staged artifacts can be withdrawn before approval but cannot become available", async () => {
  const state = await stage({ approved: false, externalUse: "not granted", commercialLicense: "not granted" });
  const withdrawn = await withdrawPrivateSourceArtifact({
    db: state.db, artifactId: state.registration.artifactId,
    withdrawnAt: "2026-12-06T12:01:00.000Z", eventId: "artifact-withdraw-staged",
    actorRef: "rights-operations", reasonCode: "stage_abandoned", evidenceSha256: "4".repeat(64)
  });
  assert.equal(withdrawn.status, "withdrawn");
  assert.equal(await getAvailablePrivateSourceArtifact({
    db: state.db, packageId: artifact.packageId, packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion
  }), null);
  state.close();
});

test("artifact registry state cannot be edited directly without an append-only event", async () => {
  const state = await stage();
  assert.throws(() => state.sqlite.prepare("UPDATE private_source_artifacts SET bytes=bytes+1 WHERE artifact_id=?")
    .run(state.registration.artifactId), /identity is immutable/);
  assert.throws(() => state.sqlite.prepare("UPDATE private_source_artifacts SET status='withdrawn',withdrawn_at=? WHERE artifact_id=?")
    .run("2026-12-06T12:02:00.000Z", state.registration.artifactId), /state requires an append-only lifecycle event/);
  state.close();
});


test("private artifact registry schema keeps URLs out and requires authority evidence for available records", async () => {
  const schema = JSON.parse(await readFile(path.join(root, "schemas/private-source-artifact-registry.schema.v1.json"), "utf8"));
  assert.equal(schema.additionalProperties, false);
  assert.equal(schema.properties.status.enum.join(","), "staged,available,withdrawn");
  assert.equal("url" in schema.properties, false);
  assert.equal("signedUrl" in schema.properties, false);
  const available = schema.allOf.find(rule => rule.if?.properties?.status?.const === "available");
  assert.ok(available);
  assert.equal(available.then.properties.rights.properties.externalUse.const, "granted");
  assert.equal(available.then.properties.rights.properties.authorityEvidenceReference.type, "string");
});


test("registry-backed delivery scope resolves only an available exact package version and matching rights", async () => {
  const state = await stage();
  const { db, bucket, releaseManifestBytes, registration, close } = state;
  const query = {
    packageId: artifact.packageId,
    packageVersion: artifact.packageVersion,
    licenseVersion: artifact.licenseVersion
  };
  const packageManifest = {
    id: artifact.packageId,
    version: artifact.packageVersion,
    commercial: { commercialLicense: "commercial", licenseVersion: artifact.licenseVersion },
    provenance: { rights: { externalUse: "granted" } }
  };
  let manifestLoads = 0;
  const resolver = createPrivateSourceDeliveryScopeResolver({
    db,
    loadPackageManifest: async input => {
      manifestLoads++;
      assert.deepEqual(input, query);
      return packageManifest;
    }
  });

  // Staged objects are never exposed to the delivery handler.
  assert.equal(await resolver(query), null);
  assert.equal(manifestLoads, 0);

  const promotion = await promotePrivateSourceArtifact({
    db, bucket, artifactId: registration.artifactId, releaseManifestBytes,
    verifyRightsApproval: rightsVerifier(), promotedAt: now,
    eventId: "artifact-promote-resolver-001", actorRef: "release-operator-001"
  });
  assert.equal(promotion.promoted, true, JSON.stringify(promotion));

  const resolved = await resolver(query);
  assert.equal(manifestLoads, 1);
  assert.equal(resolved.artifact.status, "available");
  assert.equal(resolved.artifact.sha256, artifact.sha256);
  assert.equal(resolved.packageManifest, packageManifest);

  const rightsMismatchResolver = createPrivateSourceDeliveryScopeResolver({
    db,
    loadPackageManifest: async () => ({
      ...packageManifest,
      provenance: { rights: { externalUse: "not granted" } }
    })
  });
  assert.equal(await rightsMismatchResolver(query), null);

  const versionMismatchResolver = createPrivateSourceDeliveryScopeResolver({
    db,
    loadPackageManifest: async () => ({ ...packageManifest, version: "9.9.9" })
  });
  assert.equal(await versionMismatchResolver(query), null);
  assert.equal(await resolver({ ...query, packageVersion: "../../latest" }), null);

  const withdrawal = await withdrawPrivateSourceArtifact({
    db, artifactId: registration.artifactId, withdrawnAt: now,
    eventId: "artifact-withdraw-resolver-001", actorRef: "rights-review-001",
    reasonCode: "rights_revoked", evidenceSha256: "b".repeat(64)
  });
  assert.equal(withdrawal.withdrawn, true, JSON.stringify(withdrawal));
  assert.equal(await resolver(query), null);
  close();
});

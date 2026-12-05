import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceManifest = JSON.parse(await readFile(path.join(root, "assets/package-source-manifest.json"), "utf8"));
const provenance = JSON.parse(await readFile(path.join(root, "assets/provenance.json"), "utf8"));

test("package source manifest is complete, unique and internally consistent", () => {
  assert.equal(sourceManifest.schemaVersion, "1.0.0");
  assert.equal(sourceManifest.inventoryType, "tracked-package-file-content-inventory");
  assert.match(sourceManifest.sourceCommit, /^[a-f0-9]{40}$/);
  assert.match(sourceManifest.sourceTreeSha, /^[a-f0-9]{40}$/);
  assert.equal(sourceManifest.publisherAttestation, "pending");
  assert.equal(sourceManifest.fileCount, sourceManifest.files.length);
  assert.equal(new Set(sourceManifest.files.map(item => item.path)).size, sourceManifest.files.length);

  const summary = {};
  for (const item of sourceManifest.files) {
    assert.ok(item.path.startsWith("blueprints/"));
    assert.equal(item.path.split("/").includes(".."), false);
    assert.equal(item.packageId, item.path.split("/")[1]);
    assert.ok(["100644", "100755"].includes(item.mode));
    assert.ok(Number.isInteger(item.bytes) && item.bytes >= 0);
    assert.match(item.gitBlobSha1, /^[a-f0-9]{40}$/);
    summary[item.packageId] ??= { fileCount: 0, totalBytes: 0 };
    summary[item.packageId].fileCount += 1;
    summary[item.packageId].totalBytes += item.bytes;
  }
  const packageIds = Object.keys(summary).sort();
  assert.deepEqual(packageIds, Object.keys(sourceManifest.packageSummaries).sort());
  assert.deepEqual(packageIds, provenance.packages.map(item => item.id).sort());
  assert.deepEqual(packageIds, [...new Set(sourceManifest.files.map(item => item.packageId))].sort());
  assert.deepEqual(summary, sourceManifest.packageSummaries);
  assert.equal(Object.values(summary).reduce((sum, item) => sum + item.totalBytes, 0), sourceManifest.totalBytes);

  assert.equal(provenance.packageSourceInventory.path, "assets/package-source-manifest.json");
  assert.equal(provenance.packageSourceInventory.sourceCommit, sourceManifest.sourceCommit);
  assert.equal(provenance.packageSourceInventory.sourceTreeSha, sourceManifest.sourceTreeSha);
  assert.equal(provenance.packageSourceInventory.fileCount, sourceManifest.fileCount);
  assert.equal(provenance.packageSourceInventory.totalBytes, sourceManifest.totalBytes);
});

test("all real package manifests remain fail-closed for external and commercial use", async () => {
  assert.equal(provenance.publisherAttestation, "pending");
  for (const entry of provenance.packages) {
    assert.equal(entry.publisherAttestation, "pending", entry.id);
    const manifest = JSON.parse(await readFile(path.join(root, "blueprints", entry.id, "manifest.json"), "utf8"));
    assert.equal(manifest.provenance.source.publisherAttestation, "pending", entry.id);
    assert.equal(manifest.provenance.rights.externalUse, "not granted", entry.id);
    assert.equal(manifest.commercial.commercialLicense, "not granted", entry.id);
  }
});

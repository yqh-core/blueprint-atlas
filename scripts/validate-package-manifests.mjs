import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const schema = JSON.parse(await readFile(path.join(root, "schemas/package-manifest.schema.v1.json"), "utf8"));
assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
assert.equal(schema.properties.schemaVersion.const, "1.0.0");
const required = new Set(schema.required);
for (const field of ["id", "version", "title", "summary", "status", "evidence", "runtime", "dependencies", "commercial", "limitations", "provenance"]) {
  assert.ok(required.has(field), `Shared manifest contract must require ${field}`);
}
const skill = await readFile(path.join(root, "skills/blueprint-atlas/SKILL.md"), "utf8");
assert.match(skill, /^---\nname: blueprint-atlas\ndescription: .+\n---/);
assert.match(skill, /commercial\.commercialLicense: not granted/);
assert.match(skill, /schemas\/package-manifest\.schema\.v1\.json/);
const packageDirs = (await readdir(path.join(root, "blueprints"), { withFileTypes: true })).filter(entry => entry.isDirectory());
const manifests = [];
for (const dir of packageDirs) {
  const file = path.join(root, "blueprints", dir.name, "manifest.json");
  let manifest;
  try { manifest = JSON.parse(await readFile(file, "utf8")); } catch { continue; }
  assert.equal(manifest.id, dir.name, `Manifest id must match folder: ${dir.name}`);
  assert.match(manifest.version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, `Invalid semantic version: ${dir.name}`);
  assert.ok(["concept", "built", "automated-verified", "human-reviewed", "user-observed"].includes(manifest.status), `Invalid status: ${dir.name}`);
  assert.ok(manifest.evidence && ["concept", "built", "automated-verified", "human-reviewed", "user-observed"].includes(manifest.evidence.level), `Invalid evidence level: ${dir.name}`);
  assert.equal(manifest.evidence.prompt?.path, "PROMPT.md", `Missing published prompt path: ${dir.name}`);
  assert.equal(manifest.evidence.prompt?.hashAlgorithm, "SHA-256", `Unsupported prompt hash algorithm: ${dir.name}`);
  assert.match(manifest.evidence.prompt?.sha256 || "", /^[a-f0-9]{64}$/, `Invalid prompt SHA-256: ${dir.name}`);
  assert.equal(manifest.evidence.prompt?.role, "published-build-brief", `Prompt evidence role must be explicit: ${dir.name}`);
  assert.ok(manifest.evidence.generation && ["not-recorded", "recorded"].includes(manifest.evidence.generation.status), `Missing generation provenance state: ${dir.name}`);
  assert.ok(["not-recorded", "AI-assisted", "manual", "hybrid"].includes(manifest.evidence.generation.method), `Invalid generation method: ${dir.name}`);
  assert.ok(["not-recorded", "yes", "no"].includes(manifest.evidence.generation.freshProject), `Invalid clean-project provenance: ${dir.name}`);
  assert.ok(["not-recorded", "none-declared", "recorded"].includes(manifest.evidence.generation.manualChangesStatus), `Invalid manual-change provenance: ${dir.name}`);
  assert.ok(typeof manifest.evidence.generation.note === "string" && manifest.evidence.generation.note.length >= 40, `Generation provenance note is required: ${dir.name}`);

  assert.ok(typeof manifest.title === "string" && manifest.title.trim());
  assert.ok(typeof manifest.summary === "string" && manifest.summary.trim());
  assert.ok(typeof manifest.runtime === "string" && manifest.runtime.trim());
  assert.ok(Array.isArray(manifest.dependencies));
  assert.ok(manifest.commercial && ["not granted", "personal", "commercial", "client", "agency", "custom"].includes(manifest.commercial.commercialLicense), `Missing/invalid rights field: ${dir.name}`);
  assert.ok(Array.isArray(manifest.limitations));
  assert.ok(manifest.provenance?.source?.publisherAttestation === "pending" || manifest.provenance?.source?.publisherAttestation === "confirmed", `Missing source provenance state: ${dir.name}`);
  for (const key of ["fonts", "icons", "images"]) assert.ok(manifest.provenance[key], `Missing ${key} provenance: ${dir.name}`);
  assert.ok(Array.isArray(manifest.provenance.runtimeDependencies));
  assert.ok(manifest.provenance.rights?.repositoryLicense === "All Rights Reserved");
  assert.equal(manifest.provenance.rights.externalUse, "not granted");
  if (manifest.evidence.userObserved === true) assert.equal(manifest.status, "user-observed", `User evidence must be reflected in status: ${dir.name}`);
  manifests.push(manifest);
}
assert.equal(manifests.length, 11, "Expected eleven runnable package manifests");
for (const manifest of manifests) assert.equal(manifest.commercial.commercialLicense, "not granted", "No external-use grant is active until approved licence text ships");
console.log(`Package contract OK: schema v1.0.0, ${manifests.length} manifests, rights fields enforced.`);

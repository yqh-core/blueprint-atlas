import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, lstat } from "node:fs/promises";
import path from "node:path";
import { verifyRightsApproval } from "./rights-approval.mjs";

const root = process.cwd();
const tag = process.env.BLUEPRINT_RELEASE_TAG || "";
const licenseVersion = process.env.BLUEPRINT_LICENSE_VERSION || "";
const approvalReference = (process.env.BLUEPRINT_RIGHTS_APPROVAL_REFERENCE || "").replaceAll("\\", "/");

function gitBlobSha1(content) {
  return createHash("sha1").update("blob " + content.length + String.fromCharCode(0)).update(content).digest("hex");
}
function sha256(value) { return createHash("sha256").update(value).digest("hex"); }
function keys(value) { return Object.keys(value || {}).sort(); }
function sameStringMap(actual, expected) {
  const actualKeys = keys(actual), expectedKeys = keys(expected);
  return JSON.stringify(actualKeys) === JSON.stringify(expectedKeys) && expectedKeys.every(key => actual[key] === expected[key]);
}
function sameEntitlements(actual, expected) {
  const actualKeys = keys(actual), expectedKeys = keys(expected);
  return JSON.stringify(actualKeys) === JSON.stringify(expectedKeys) && expectedKeys.every(id => {
    const received = actual[id], wanted = expected[id];
    return received && wanted
      && received.externalUse === wanted.externalUse
      && received.commercialLicense === wanted.commercialLicense
      && JSON.stringify(keys(received)) === JSON.stringify(["commercialLicense", "externalUse"]);
  });
}
function fail(message) { throw new Error(message); }
function requiredText(value, label) {
  if (typeof value !== "string" || value.trim().length < 4) fail(label + " is missing or too short.");
  return value.trim();
}
function validIsoDate(value, label) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value)) fail(label + " must be a UTC ISO-8601 timestamp.");
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) fail(label + " is invalid.");
  return parsed;
}
async function jsonFile(file, label) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { fail(label + " cannot be read as JSON: " + error.message); }
}

if (!/^atlas-\d{4}\.\d{2}\.\d{2}(?:-[a-z0-9.-]+)?$/.test(tag)) fail("Release tag must be atlas-YYYY.MM.DD with an optional lowercase prerelease suffix.");
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(licenseVersion)) fail("An approved, versioned licence is required.");
if (!/^rights\/approvals\/[a-z0-9][a-z0-9.-]*\.json$/.test(approvalReference)) {
  fail("BLUEPRINT_RIGHTS_APPROVAL_REFERENCE must point to a JSON record under rights/approvals/.");
}
const signedApproval = await verifyRightsApproval(root, approvalReference);
const approval = signedApproval.approval;
if (approval.schemaVersion !== "1.1.0") fail("Unsupported rights-owner approval schemaVersion.");
const approvalId = requiredText(approval.approvalId, "Approval ID");
if (!/^[a-z0-9][a-z0-9.-]{2,79}$/.test(approvalId)) fail("Approval ID must be a stable lowercase identifier.");
if (approval.status !== "approved") fail("Rights-owner approval record is not approved (status must be approved).");
const approvedAt = validIsoDate(approval.approvedAt, "approvedAt");
if (approvedAt > Date.now() + 5 * 60 * 1000) fail("Approval record is dated in the future.");
if (approval.expiresAt && validIsoDate(approval.expiresAt, "expiresAt") <= Date.now()) fail("Rights-owner approval record has expired.");
const owner = approval.rightsOwner || {};
requiredText(owner.legalName, "rightsOwner.legalName");
requiredText(owner.authorityBasis, "rightsOwner.authorityBasis");
requiredText(owner.evidenceReference, "rightsOwner.evidenceReference");
if (approval.licenseVersion !== licenseVersion) fail("Rights-owner approval licence version does not match BLUEPRINT_LICENSE_VERSION.");

const sourceManifestPath = "assets/package-source-manifest.json";
const sourceManifest = await jsonFile(path.resolve(root, sourceManifestPath), "Package source inventory");
const provenance = await jsonFile(path.resolve(root, "assets/provenance.json"), "Central provenance ledger");
if (sourceManifest.schemaVersion !== "1.0.0" || !Array.isArray(sourceManifest.files) || sourceManifest.files.length !== sourceManifest.fileCount) fail("Package source inventory is missing or inconsistent.");
const inventoryDigest = sha256(JSON.stringify(sourceManifest.files));
const expectedSource = {path: sourceManifestPath, sourceCommit: sourceManifest.sourceCommit, sourceTreeSha: sourceManifest.sourceTreeSha, filesSha256: inventoryDigest};
for (const [key, value] of Object.entries(expectedSource)) {
  if (approval.sourceInventory?.[key] !== value) fail("Approval record sourceInventory." + key + " does not match the current package source inventory.");
}
if (provenance.packageSourceInventory?.sourceCommit !== sourceManifest.sourceCommit
  || provenance.packageSourceInventory?.sourceTreeSha !== sourceManifest.sourceTreeSha
  || provenance.packageSourceInventory?.fileCount !== sourceManifest.fileCount
  || provenance.packageSourceInventory?.totalBytes !== sourceManifest.totalBytes) {
  fail("Central provenance packageSourceInventory does not match package-source-manifest.json.");
}

const expectedIds = Object.keys(sourceManifest.packageSummaries || {}).sort();
if (!expectedIds.length || expectedIds.some(id => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))) {
  fail("Canonical source inventory must declare at least one valid runnable package ID.");
}
const inventoryIds = new Set(expectedIds);
if (sourceManifest.files.some(record => !inventoryIds.has(record.packageId)
  || typeof record.path !== "string"
  || !record.path.startsWith("blueprints/" + record.packageId + "/"))) {
  fail("Package source inventory contains a file outside its canonical package summaries.");
}
for (const id of expectedIds) {
  const records = sourceManifest.files.filter(record => record.packageId === id);
  const summary = sourceManifest.packageSummaries[id];
  if (!summary || records.length !== summary.fileCount
    || records.reduce((total, record) => total + record.bytes, 0) !== summary.totalBytes) {
    fail(id + ": package source inventory summary is inconsistent.");
  }
}
const directories = (await readdir(path.resolve(root, "blueprints"), {withFileTypes: true})).filter(x => x.isDirectory()).map(x => x.name).sort();
if (JSON.stringify(directories) !== JSON.stringify(expectedIds)) fail("Runnable package folder set differs from canonical package-source-manifest.json packageSummaries.");
if (!Array.isArray(approval.approvedPackageIds) || JSON.stringify([...approval.approvedPackageIds].sort()) !== JSON.stringify(expectedIds)) {
  fail("Approval record must explicitly approve the exact package IDs in the canonical source inventory.");
}

const rootLicenseRecord = provenance.repositoryLicense;
if (!rootLicenseRecord || rootLicenseRecord.path !== "LICENSE") fail("Root repository licence is not recorded in the provenance ledger.");
const rootLicenseBytes = await readFile(path.resolve(rootLicenseRecord.path));
const rootLicenseHash = gitBlobSha1(rootLicenseBytes);
if (rootLicenseHash !== rootLicenseRecord.gitBlobSha1) fail("Root repository licence hash differs from the central provenance ledger.");
if (approval.repositoryLicenseGitBlobSha1 !== rootLicenseHash) fail("Approval record root licence hash does not match the current repository licence.");

const expectedPackageLicenseHashes = {};
const expectedEntitlements = {};
for (const id of expectedIds) {
  const folder = path.resolve(root, "blueprints", id);
  const manifest = await jsonFile(path.join(folder, "manifest.json"), id + " manifest");
  if (manifest.id !== id) fail("Package identity mismatch: " + id);
  if (manifest.provenance?.source?.publisherAttestation !== "confirmed") fail(id + ": publisher authorship attestation is not confirmed.");
  if (manifest.provenance?.rights?.externalUse !== "granted") fail(id + ": external-use rights are not granted.");
  if (!manifest.commercial || !["personal", "commercial", "client", "agency", "custom"].includes(manifest.commercial.commercialLicense)) fail(id + ": no approved licence class is declared.");
  if (manifest.commercial.licenseVersion !== licenseVersion) fail(id + ": licence version does not match " + licenseVersion);
  const licenseRecord = provenance.packages.find(item => item.id === id);
  const expectedLicensePath = "blueprints/" + id + "/LICENSE.md";
  if (!licenseRecord || licenseRecord.licenseFile !== expectedLicensePath) fail(id + ": package licence is not recorded in the central provenance ledger.");
  const licenseBytes = await readFile(path.resolve(root, expectedLicensePath));
  const licenseHash = gitBlobSha1(licenseBytes);
  if (licenseHash !== licenseRecord.licenseFileGitBlobSha1) fail(id + ": package licence hash differs from central provenance ledger.");
  const licenseText = licenseBytes.toString("utf8");
  if (!licenseText.includes("Blueprint Atlas Licence v" + licenseVersion) && !licenseText.includes("Blueprint Atlas License v" + licenseVersion)) fail(id + ": bundled LICENSE.md lacks the approved licence version.");
  expectedPackageLicenseHashes[id] = licenseHash;
  expectedEntitlements[id] = {externalUse: manifest.provenance.rights.externalUse, commercialLicense: manifest.commercial.commercialLicense};
}
if (!sameStringMap(approval.packageLicenseGitBlobSha1, expectedPackageLicenseHashes)) fail("Approval package licence fingerprints do not match the current package licences.");
if (!sameEntitlements(approval.packageEntitlements, expectedEntitlements)) fail("Approval packageEntitlements do not exactly match the current package manifests.");

const expectedSharedAssetHashes = {};
for (const asset of provenance.sharedAssets || []) {
  if (!asset.path || !/^[a-f0-9]{40}$/.test(asset.gitBlobSha1 || "")) fail("Shared asset provenance record is malformed.");
  const bytes = await readFile(path.resolve(root, asset.path));
  const hash = gitBlobSha1(bytes);
  if (hash !== asset.gitBlobSha1) fail("Shared asset bytes differ from central provenance: " + asset.path);
  expectedSharedAssetHashes[asset.path] = hash;
}
if (!sameStringMap(approval.sharedAssetGitBlobSha1, expectedSharedAssetHashes)) fail("Approval shared-asset fingerprints do not match the current shared asset inventory.");

console.log(JSON.stringify({
  releaseTag: tag, approvalId, approvalReference, approvedAt: approval.approvedAt,
  signingKeyId: signedApproval.signingKeyId, signingKeyFingerprintSha256: signedApproval.signingKeyFingerprintSha256,
  revocationRegistrySha256: signedApproval.revocationRegistrySha256,
  rightsOwner: owner.legalName, licenceVersion: licenseVersion,
  sourceCommit: sourceManifest.sourceCommit, sourceTreeSha: sourceManifest.sourceTreeSha,
  approvedPackageIds: expectedIds,
  notice: "The Ed25519 signature verifies against the repository trust keyring; key registration and the signer’s legal authority still require independent out-of-band verification."
}, null, 2));

import { createHash } from "node:crypto";
import { lstat, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve(process.env.BLUEPRINT_PACKAGE_OUTPUT || "/tmp/blueprint-atlas-packages");
const sourceCommit = process.env.GITHUB_SHA || process.env.BLUEPRINT_SOURCE_COMMIT || "local-unpinned-source";
const releaseTag = process.env.BLUEPRINT_RELEASE_TAG || null;
const sourceManifestPath = "assets/package-source-manifest.json";
const sourceInventory = JSON.parse(await readFile(path.resolve(sourceManifestPath), "utf8"));
if (sourceInventory.schemaVersion !== "1.0.0"
  || !/^[a-f0-9]{40}$/.test(sourceInventory.sourceCommit || "")
  || !/^[a-f0-9]{40}$/.test(sourceInventory.sourceTreeSha || "")
  || !Array.isArray(sourceInventory.files)
  || sourceInventory.files.length !== sourceInventory.fileCount) {
  throw new Error("Package source inventory is missing or inconsistent.");
}
const inventoryFilesSha256 = createHash("sha256").update(JSON.stringify(sourceInventory.files)).digest("hex");
const rightsApprovalReference = process.env.BLUEPRINT_RIGHTS_APPROVAL_REFERENCE || null;
const licenseVersion = process.env.BLUEPRINT_LICENSE_VERSION || null;
let rightsApproval = null;
if (rightsApprovalReference) {
  const normalizedReference = rightsApprovalReference.replaceAll("\\", "/");
  if (!/^rights\/approvals\/[a-z0-9][a-z0-9.-]*\.json$/.test(normalizedReference)) {
    throw new Error("BLUEPRINT_RIGHTS_APPROVAL_REFERENCE must point to a JSON record under rights/approvals/");
  }
  const approvalPath = path.resolve(normalizedReference);
  const approvalsRoot = path.resolve("rights", "approvals") + path.sep;
  if (!approvalPath.startsWith(approvalsRoot)) throw new Error("Rights approval path escapes rights/approvals.");
  const info = await lstat(approvalPath).catch(() => null);
  if (!info?.isFile() || info.isSymbolicLink()) throw new Error("Rights approval reference must be an existing regular JSON file (not a symlink).");
  const approvalBytes = await readFile(approvalPath);
  const approval = JSON.parse(approvalBytes.toString("utf8"));
  if (approval.status !== "approved" || typeof approval.approvalId !== "string" || !approval.approvalId.trim()) {
    throw new Error("Release manifest cannot include a pending or malformed rights approval record.");
  }
  if (!licenseVersion || approval.licenseVersion !== licenseVersion) {
    throw new Error("Release manifest approval licence version does not match BLUEPRINT_LICENSE_VERSION.");
  }
  if (approval.expiresAt && Date.parse(approval.expiresAt) <= Date.now()) {
    throw new Error("Release manifest approval record has expired.");
  }
  if (approval.sourceInventory?.path !== sourceManifestPath
    || approval.sourceInventory?.sourceCommit !== sourceInventory.sourceCommit
    || approval.sourceInventory?.sourceTreeSha !== sourceInventory.sourceTreeSha
    || approval.sourceInventory?.filesSha256 !== inventoryFilesSha256) {
    throw new Error("Release manifest approval does not match the current package source inventory.");
  }
  const approvedPackageIds = [...(approval.approvedPackageIds || [])].sort();
  if (JSON.stringify(approvedPackageIds) !== JSON.stringify(expectedPackageIds)) {
    throw new Error("Release manifest approval does not cover the exact runnable package set.");
  }
  rightsApproval = {
    status: "approved",
    approvalId: approval.approvalId,
    approvalReference: normalizedReference,
    approvedAt: approval.approvedAt,
    licenseVersion,
    recordSha256: createHash("sha256").update(approvalBytes).digest("hex"),
    recordGitBlobSha1: createHash("sha1").update("blob " + approvalBytes.length + String.fromCharCode(0)).update(approvalBytes).digest("hex"),
    sourceInventory: {
      path: sourceManifestPath,
      sourceCommit: sourceInventory.sourceCommit,
      sourceTreeSha: sourceInventory.sourceTreeSha,
      filesSha256: inventoryFilesSha256
    },
    notice: "Auditable rights-owner approval reference; not an independently verified electronic signature."
  };
}

const names = (await readdir(output)).filter(name => name.endsWith(".zip")).sort();
const expectedPackageIds = Object.keys(sourceInventory.packageSummaries || {}).sort();
if (names.length !== expectedPackageIds.length) throw new Error("Expected " + expectedPackageIds.length + " versioned archives, found " + names.length);

const packages = [], sums = [];
for (const archiveName of names) {
  const archivePath = path.join(output, archiveName);
  const bytes = await readFile(archivePath);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const sidecar = (await readFile(archivePath + ".sha256", "utf8")).trim();
  if (!sidecar.startsWith(sha256 + "  ")) throw new Error("Checksum sidecar mismatch: " + archiveName);
  const packageId = archiveName.replace(/-v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\.zip$/, "");
  const manifest = JSON.parse(await readFile(path.resolve("blueprints", packageId, "manifest.json"), "utf8"));
  if (manifest.id !== packageId) throw new Error("Package identity mismatch: " + packageId);

  const sourceFiles = sourceInventory.files.filter(item => item.packageId === packageId);
  const sourceSummary = sourceInventory.packageSummaries[packageId];
  if (!sourceSummary || sourceFiles.length !== sourceSummary.fileCount
    || sourceFiles.reduce((sum, item) => sum + item.bytes, 0) !== sourceSummary.totalBytes) {
    throw new Error("Package source inventory summary mismatch: " + packageId);
  }
  const sourceFilesSha256 = createHash("sha256").update(JSON.stringify(sourceFiles)).digest("hex");
  packages.push({
    id: manifest.id,
    title: manifest.title,
    version: manifest.version,
    archive: archiveName,
    bytes: (await stat(archivePath)).size,
    sha256,
    sourceInventory: {
      path: sourceManifestPath,
      sourceCommit: sourceInventory.sourceCommit,
      sourceTreeSha: sourceInventory.sourceTreeSha,
      fileCount: sourceFiles.length,
      totalBytes: sourceSummary.totalBytes,
      filesSha256: sourceFilesSha256
    },
    rights: {
      repositoryLicense: manifest.provenance?.rights?.repositoryLicense || "All Rights Reserved",
      externalUse: manifest.provenance?.rights?.externalUse || "not granted",
      commercialLicense: manifest.commercial?.commercialLicense || "not granted",
      licenseVersion: manifest.commercial?.licenseVersion || null
    }
  });
  sums.push(sha256 + "  " + archiveName);
}

const releaseManifest = {
  schemaVersion: "1.0.0",
  product: "Blueprint Atlas",
  repository: "https://github.com/yqh-core/blueprint-atlas",
  releaseTag,
  sourceCommit,
  rightsApproval,
  sourceInventory: {
    path: sourceManifestPath,
    sourceCommit: sourceInventory.sourceCommit,
    sourceTreeSha: sourceInventory.sourceTreeSha,
    fileCount: sourceInventory.fileCount,
    totalBytes: sourceInventory.totalBytes,
    filesSha256: inventoryFilesSha256
  },
  generatedAt: new Date().toISOString(),
  distributionNotice: "A package archive, checksum, or GitHub Release does not grant rights. The bundled package licence is authoritative.",
  packages
};
await writeFile(path.join(output, "release-manifest.json"), JSON.stringify(releaseManifest, null, 2) + "\n");
await writeFile(path.join(output, "SHA256SUMS.txt"), sums.join("\n") + "\n");
console.log("Wrote release manifest and SHA256SUMS for " + packages.length + " packages at source " + sourceCommit
  + "; bound " + sourceInventory.fileCount + " source files to their Git tree snapshot.");

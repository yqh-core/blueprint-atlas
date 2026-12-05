import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "blueprints");
const assetRoot = path.join(root, "assets");
const failures = [];
const mediaExtensions = new Set([".svg", ".webp", ".png", ".jpg", ".jpeg", ".avif", ".gif", ".woff", ".woff2", ".ttf", ".otf"]);
const runtimeExtensions = new Set([".html", ".css", ".js", ".mjs", ".svg"]);
const ignoredDirectories = new Set([".git", "node_modules", "dist"]);

const gitBlobSha1 = content => createHash("sha1").update("blob " + content.length + String.fromCharCode(0)).update(content).digest("hex");

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) files.push(...await walk(path.join(directory, entry.name)));
    } else if (entry.isFile()) files.push(path.join(directory, entry.name));
  }
  return files;
}
function relative(file) { return path.relative(root, file).split(path.sep).join("/"); }
function attributes(raw) {
  const result = {};
  for (const match of raw.matchAll(/([a-zA-Z:-]+)\s*=\s*(["'])(.*?)\2/gs)) result[match[1].toLowerCase()] = match[3];
  return result;
}
function isRemote(value) { return /^(?:https?:)?\/\//i.test(value); }
function isSkippable(value) { return !value || /^(?:#|data:|blob:|mailto:|tel:|javascript:|about:)/i.test(value); }
async function checkLocalReference(value, sourceFile, label) {
  const clean = value.trim().split(/[?#]/)[0];
  if (isSkippable(clean)) return;
  if (isRemote(clean)) { failures.push(relative(sourceFile) + ": remote " + label + " reference " + value); return; }
  let target = clean.startsWith("/") ? path.resolve(root, "." + clean) : path.resolve(path.dirname(sourceFile), clean);
  let info = await stat(target).catch(() => null);
  if (info?.isDirectory() || (!info && clean.endsWith("/"))) {
    target = path.join(target, "index.html");
    info = await stat(target).catch(() => null);
  }
  if (!info?.isFile()) failures.push(relative(sourceFile) + ": unresolved local " + label + " reference " + value);
}
async function scanHtml(file, content) {
  const tags = /<(script|link|img|source|iframe|video|audio|image|use)\b([^>]*)>/gi;
  for (const match of content.matchAll(tags)) {
    const tag = match[1].toLowerCase();
    const attrs = attributes(match[2]);
    let values = [];
    if (tag === "link") {
      const rel = (attrs.rel || "").toLowerCase();
      if (/stylesheet|icon|manifest|preload|modulepreload|preconnect|dns-prefetch/.test(rel)) values.push(attrs.href);
    } else if (tag === "use" || tag === "image") values.push(attrs.href || attrs["xlink:href"]);
    else values.push(attrs.src);
    if (attrs.srcset && (tag === "img" || tag === "source")) values.push(...attrs.srcset.split(",").map(part => part.trim().split(/\s+/)[0]));
    for (const value of values.filter(Boolean)) await checkLocalReference(value, file, tag + " asset");
  }
  for (const match of content.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const body = match[1];
    if (/\bfetch\s*\(\s*["']https?:\/\//i.test(body)
      || /\bnew\s+(?:WebSocket|EventSource)\s*\(\s*["']https?:\/\//i.test(body)
      || /\bXMLHttpRequest\b[\s\S]{0,240}\.open\s*\([^,]+,\s*["']https?:\/\//i.test(body)) {
      failures.push(relative(file) + ": inline script contains a direct remote network request");
    }
  }
}
async function scanCss(file, content) {
  if (/@import\s+(?:url\()?\s*["']?https?:\/\//i.test(content)) failures.push(relative(file) + ": remote CSS import");
  for (const match of content.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) await checkLocalReference(match[2], file, "CSS url()");
}
function scanJavaScript(file, content) {
  const patterns = [
    ["direct fetch", /\bfetch\s*\(\s*["']https?:\/\//i],
    ["remote WebSocket", /\bnew\s+WebSocket\s*\(\s*["']wss?:\/\//i],
    ["remote EventSource", /\bnew\s+EventSource\s*\(\s*["']https?:\/\//i],
    ["remote XHR", /\bXMLHttpRequest\b[\s\S]{0,240}\.open\s*\([^,]+,\s*["']https?:\/\//i],
    ["remote sendBeacon", /\bsendBeacon\s*\(\s*["']https?:\/\//i]
  ];
  for (const [label, pattern] of patterns) if (pattern.test(content)) failures.push(relative(file) + ": " + label);
}

const provenance = JSON.parse(await readFile(path.join(assetRoot, "provenance.json"), "utf8"));
const repositoryLicense = provenance.repositoryLicense;
if (!repositoryLicense || repositoryLicense.path !== "LICENSE" || !/^[a-f0-9]{40}$/.test(repositoryLicense.gitBlobSha1 || "")) {
  failures.push("Repository root licence is not pinned in the central provenance ledger");
} else {
  const rootLicenseContent = await readFile(path.join(root, repositoryLicense.path)).catch(() => null);
  if (!rootLicenseContent) failures.push("Repository root licence file is missing");
  else {
    if (gitBlobSha1(rootLicenseContent) !== repositoryLicense.gitBlobSha1) failures.push("Repository root licence Git blob SHA-1 differs from provenance ledger");
    const rootLicenseText = rootLicenseContent.toString("utf8");
    if (!/all rights reserved/i.test(rootLicenseText) || !/no permission is granted to copy/i.test(rootLicenseText)) failures.push("Repository root licence no longer carries the expected All Rights Reserved/no-permission notice");
  }
}
const packageSourceInventory = provenance.packageSourceInventory;
const packageSourceManifest = JSON.parse(await readFile(path.join(assetRoot, "package-source-manifest.json"), "utf8"));
if (packageSourceManifest.schemaVersion !== "1.0.0" || packageSourceInventory?.path !== "assets/package-source-manifest.json") {
  failures.push("Package source inventory schema/reference is missing or unsupported");
}
if (packageSourceInventory && (packageSourceInventory.sourceCommit !== packageSourceManifest.sourceCommit
  || packageSourceInventory.sourceTreeSha !== packageSourceManifest.sourceTreeSha
  || packageSourceInventory.fileCount !== packageSourceManifest.fileCount
  || packageSourceInventory.totalBytes !== packageSourceManifest.totalBytes)) failures.push("Package source inventory metadata differs from central provenance");
if (!/^[a-f0-9]{40}$/.test(packageSourceManifest.sourceCommit || "") || !/^[a-f0-9]{40}$/.test(packageSourceManifest.sourceTreeSha || "")) failures.push("Package source inventory does not identify a valid Git commit and tree");
if (!Array.isArray(packageSourceManifest.files) || packageSourceManifest.files.length !== packageSourceManifest.fileCount) {
  failures.push("Package source inventory file count is inconsistent");
} else {
  const expectedPaths = packageSourceManifest.files.map(item => item.path).sort();
  const actualPackagePaths = (await walk(packageRoot)).map(relative).sort();
  if (JSON.stringify(expectedPaths) !== JSON.stringify(actualPackagePaths)) {
    const expectedSet = new Set(expectedPaths), actualSet = new Set(actualPackagePaths);
    for (const file of expectedPaths.filter(file => !actualSet.has(file))) failures.push("Tracked package source file is missing: " + file);
    for (const file of actualPackagePaths.filter(file => !expectedSet.has(file))) failures.push("Unregistered package source file: " + file);
  }
  const seenPaths = new Set();
  let actualTotalBytes = 0;
  for (const item of packageSourceManifest.files) {
    if (typeof item.path !== "string" || !item.path.startsWith("blueprints/") || item.path.split("/").includes("..") || path.isAbsolute(item.path)) {
      failures.push("Package source inventory contains an unsafe path: " + String(item.path)); continue;
    }
    if (seenPaths.has(item.path)) failures.push("Duplicate package source inventory path: " + item.path);
    seenPaths.add(item.path);
    if (item.packageId !== item.path.split("/")[1] || !["100644", "100755"].includes(item.mode)
      || !Number.isInteger(item.bytes) || item.bytes < 0 || !/^[a-f0-9]{40}$/.test(item.gitBlobSha1 || "")) {
      failures.push("Package source inventory record is malformed: " + item.path); continue;
    }
    const content = await readFile(path.resolve(root, item.path)).catch(() => null);
    if (!content) { failures.push("Package source inventory file cannot be read: " + item.path); continue; }
    actualTotalBytes += content.length;
    if (content.length !== item.bytes) failures.push("Package source inventory byte count differs: " + item.path);
    if (gitBlobSha1(content) !== item.gitBlobSha1) failures.push("Package source inventory Git blob SHA-1 differs: " + item.path);
  }
  if (actualTotalBytes !== packageSourceManifest.totalBytes) failures.push("Package source inventory total byte count differs");
  const actualSummary = {};
  for (const item of packageSourceManifest.files) {
    actualSummary[item.packageId] ??= {fileCount:0,totalBytes:0};
    actualSummary[item.packageId].fileCount++; actualSummary[item.packageId].totalBytes += item.bytes;
  }
  if (JSON.stringify(actualSummary) !== JSON.stringify(packageSourceManifest.packageSummaries)) failures.push("Package source inventory per-package summary differs");
}
const packageDirs = (await readdir(packageRoot, { withFileTypes: true })).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const declaredPackages = provenance.packages.map(item => item.id).sort();
assert.deepEqual(declaredPackages, packageDirs, "Asset provenance package inventory must match runnable package folders");
for (const id of packageDirs) {
  const dir = path.join(packageRoot, id);
  let manifest;
  try { manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8")); }
  catch (error) { failures.push(id + ": manifest.json missing or invalid (" + error.message + ")"); continue; }
  if (!Array.isArray(manifest.dependencies) || manifest.dependencies.length) failures.push(id + ": runtime dependencies must be declared and empty until individually reviewed");
  if (manifest.evidence?.level !== "automated-verified") failures.push(id + ": package is not marked automated-verified");
  if (manifest.commercial?.commercialLicense !== "not granted") failures.push(id + ": external-use licence must remain not granted");
  const licenseRecord = provenance.packages.find(item => item.id === id);
  const expectedLicensePath = `blueprints/${id}/LICENSE.md`;
  if (!licenseRecord || licenseRecord.licenseFile !== expectedLicensePath || !/^[a-f0-9]{40}$/.test(licenseRecord.licenseFileGitBlobSha1 || "")) {
    failures.push(id + ": package-specific licence path/hash is not pinned in central provenance");
  } else {
    const packageLicenseContent = await readFile(path.join(root, licenseRecord.licenseFile)).catch(() => null);
    if (!packageLicenseContent) failures.push(id + ": package-specific LICENSE.md is missing");
    else {
      if (gitBlobSha1(packageLicenseContent) !== licenseRecord.licenseFileGitBlobSha1) failures.push(id + ": package licence Git blob SHA-1 differs from provenance ledger");
      const licenseText = packageLicenseContent.toString("utf8");
      if (!/all rights reserved/i.test(licenseText) || !/no permission is granted to copy/i.test(licenseText)) failures.push(id + ": package licence no longer includes the repository no-permission notice");
    }
  }
  const p = manifest.provenance;
  if (!p || !["pending", "confirmed"].includes(p.source?.publisherAttestation) || !Array.isArray(p.runtimeDependencies) || p.runtimeDependencies.length) failures.push(id + ": missing or inconsistent package provenance");
  if (p && (p.fonts?.bundled?.length || p.fonts?.remote?.length || p.icons?.thirdPartyPackages?.length || p.images?.bundled?.length || p.images?.remote?.length)) failures.push(id + ": unreviewed third-party font/icon/image asset declared");
  const declared = provenance.packages.find(item => item.id === id);
  if (!declared || !Array.isArray(declared.runtimeDependencies) || declared.runtimeDependencies.length || !Array.isArray(declared.thirdPartyAssets) || declared.thirdPartyAssets.length) failures.push(id + ": central provenance record is incomplete or declares unreviewed dependencies/assets");
  if (declared && p) {
    if (declared.publisherAttestation !== p.source.publisherAttestation) failures.push(id + ": publisher attestation differs between package manifest and central provenance ledger");
    if (!declared.source.includes(p.source.origin)) failures.push(id + ": source origin differs between package manifest and central provenance ledger");
    const manifestAssetCount = (p.fonts?.bundled?.length || 0) + (p.fonts?.remote?.length || 0)
      + (p.icons?.thirdPartyPackages?.length || 0) + (p.images?.bundled?.length || 0) + (p.images?.remote?.length || 0);
    if (manifestAssetCount !== declared.thirdPartyAssets.length) failures.push(id + ": third-party asset count differs between package manifest and central provenance ledger");
    if (JSON.stringify(p.runtimeDependencies) !== JSON.stringify(declared.runtimeDependencies)) failures.push(id + ": runtime dependency list differs between package manifest and central provenance ledger");
  }
}
const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const packageLock = JSON.parse(await readFile(path.join(root, "package-lock.json"), "utf8"));
const directDependencies = Object.keys({ ...(packageJson.dependencies || {}), ...(packageJson.devDependencies || {}) });
const lockedPackages = Object.keys(packageLock.packages || {}).filter(name => name !== "");
if (directDependencies.length || lockedPackages.length) failures.push("Root npm dependency graph is no longer empty; add a reviewed dependency/licence inventory before introducing packages");

const assetFiles = (await walk(assetRoot)).filter(file => mediaExtensions.has(path.extname(file).toLowerCase()));
const actualAssets = assetFiles.map(relative).sort();
const declaredAssets = provenance.sharedAssets.map(item => item.path).sort();
if (JSON.stringify(actualAssets) !== JSON.stringify(declaredAssets)) failures.push("Shared asset inventory differs from assets/provenance.json");
for (const item of provenance.sharedAssets) {
  const file = path.join(root, item.path);
  if (!await access(file).then(() => true).catch(() => false)) {
    failures.push("Declared shared asset is missing: " + item.path);
    continue;
  }
  const content = await readFile(file);
  if (!/^[a-f0-9]{40}$/.test(item.gitBlobSha1 || "")) {
    failures.push("Shared asset has no valid pinned Git blob SHA-1: " + item.path);
  } else {
    const actualGitBlobSha1 = gitBlobSha1(content);
    if (actualGitBlobSha1 !== item.gitBlobSha1) failures.push("Shared asset Git blob SHA-1 differs from provenance ledger: " + item.path);
  }
  if (Number.isInteger(item.bytes) && item.bytes !== content.length) failures.push("Shared asset byte size differs from provenance ledger: " + item.path);
  if (item.thirdParty !== false || item.rights !== "All Rights Reserved") failures.push("Shared asset requires explicit source/licence review: " + item.path);
}
for (const item of provenance.nonRuntimeEvidence) if (!await access(path.join(root, item.path)).then(() => true).catch(() => false)) failures.push("Declared evidence asset is missing: " + item.path);
const fontFiles = (await walk(root)).filter(file => [".woff", ".woff2", ".ttf", ".otf"].includes(path.extname(file).toLowerCase()));
if (fontFiles.length) failures.push("Bundled font files require individual licence records: " + fontFiles.map(relative).join(", "));

// Scan shipped site code as well as product packages. CI/maintenance scripts are intentionally excluded.
const runtimeFiles = [
  ...["index.html", "methodology.html", "styles.css", "worker.js"].map(file => path.join(root, file)),
  ...(await walk(path.join(root, "src"))).filter(file => runtimeExtensions.has(path.extname(file).toLowerCase())),
  ...(await walk(packageRoot)).filter(file => runtimeExtensions.has(path.extname(file).toLowerCase())),
  ...(await walk(assetRoot)).filter(file => path.extname(file).toLowerCase() === ".svg")
];
for (const file of runtimeFiles) {
  const content = await readFile(file, "utf8");
  const ext = path.extname(file).toLowerCase();
  if (ext === ".html" || ext === ".svg") await scanHtml(file, content);
  if (ext === ".css") await scanCss(file, content);
  if ([".js", ".mjs"].includes(ext)) scanJavaScript(file, content);
}
const captures = JSON.parse(await readFile(path.join(assetRoot, "previews/browser-captures-manifest.json"), "utf8"));
if (String(captures.source_commit) !== provenance.captureEvidence.sourceCommit || String(captures.source_run_id) !== provenance.captureEvidence.sourceRunId || String(captures.source_artifact_id) !== provenance.captureEvidence.artifactId) failures.push("Browser capture metadata does not match central asset provenance");
for (const [slug, record] of Object.entries(captures.previews)) {
  for (const size of ["desktop", "mobile"]) {
    const item = record.files[size];
    const file = path.join(root, item.path.replace(/^\//, ""));
    const info = await stat(file).catch(() => null);
    if (!info?.isFile()) failures.push("Missing browser preview: " + item.path);
    else if (info.size !== item.bytes) failures.push("Browser preview byte size differs from manifest: " + item.path);
  }
}
if (failures.length) {
  console.error("Source and third-party asset audit failed:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("Source and third-party asset audit OK: " + packageDirs.length + " runnable packages, " + actualAssets.length + " shared media assets, no bundled fonts, no third-party runtime assets/dependencies or remote runtime requests. Publisher authorship attestation and commercial licence approval remain separate gates.");

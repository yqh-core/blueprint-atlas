import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.resolve(process.env.BLUEPRINT_PACKAGE_OUTPUT ?? path.join(os.tmpdir(), "blueprint-atlas-packages"));
const blueprintRoot = path.join(root, "blueprints");
const rootLicense = (await readFile(path.join(root, "LICENSE"), "utf8")).trim();
const sourceInventory = JSON.parse(await readFile(path.join(root, "assets/package-source-manifest.json"), "utf8"));

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  if (result.status !== 0) throw new Error(command + " " + args.join(" ") + " failed: " + (result.stderr || result.stdout));
  return result;
}

function gitBlobSha1(content) {
  return createHash("sha1")
    .update("blob " + content.length + String.fromCharCode(0))
    .update(content)
    .digest("hex");
}

async function walkFiles(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = prefix ? prefix + "/" + entry.name : entry.name;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walkFiles(fullPath, relative));
    else if (entry.isFile()) files.push(relative);
    else throw new Error("Unsupported package filesystem entry (symlink/device): " + fullPath);
  }
  return files.sort();
}

async function verifyPackageFiles(directory, packageId, records, label) {
  const prefix = "blueprints/" + packageId + "/";
  const expected = records.map(record => {
    if (!record.path.startsWith(prefix) || record.path.split("/").includes("..")) {
      throw new Error(packageId + ": unsafe source inventory path " + record.path);
    }
    return { record, relativePath: record.path.slice(prefix.length) };
  });
  const expectedPaths = expected.map(item => item.relativePath).sort();
  const actualPaths = await walkFiles(directory);
  if (JSON.stringify(expectedPaths) !== JSON.stringify(actualPaths)) {
    const expectedSet = new Set(expectedPaths), actualSet = new Set(actualPaths);
    const missing = expectedPaths.filter(file => !actualSet.has(file));
    const extra = actualPaths.filter(file => !expectedSet.has(file));
    throw new Error(packageId + " " + label + " file set differs from source inventory; missing=[" + missing.join(", ") + "], extra=[" + extra.join(", ") + "]");
  }
  for (const { record, relativePath } of expected) {
    const bytes = await readFile(path.join(directory, relativePath));
    if (bytes.length !== record.bytes) throw new Error(packageId + " " + label + " byte count differs: " + relativePath);
    if (gitBlobSha1(bytes) !== record.gitBlobSha1) throw new Error(packageId + " " + label + " Git blob SHA-1 differs: " + relativePath);
  }
}

if (sourceInventory.schemaVersion !== "1.0.0"
  || !/^[a-f0-9]{40}$/.test(sourceInventory.sourceCommit || "")
  || !/^[a-f0-9]{40}$/.test(sourceInventory.sourceTreeSha || "")
  || !Array.isArray(sourceInventory.files)
  || sourceInventory.files.length !== sourceInventory.fileCount) {
  throw new Error("Package source inventory is missing, unsupported or internally inconsistent.");
}

await rm(outputRoot, { recursive: true, force: true });
await mkdir(path.join(outputRoot, "extracted"), { recursive: true });
const dirs = (await readdir(blueprintRoot, { withFileTypes: true }))
  .filter(entry => entry.isDirectory())
  .sort((a, b) => a.name.localeCompare(b.name));
const actualPackageIds = dirs.map(entry => entry.name).sort();
const inventoriedPackageIds = Object.keys(sourceInventory.packageSummaries || {}).sort();
if (JSON.stringify(actualPackageIds) !== JSON.stringify(inventoriedPackageIds)) {
  throw new Error("Runnable package folders differ from the package source inventory.");
}

const releaseVersion = process.env.BLUEPRINT_RELEASE_VERSION;
let packaged = 0;
let verifiedSourceFiles = 0;

for (const dir of dirs) {
  const slug = dir.name;
  const folder = path.join(blueprintRoot, slug);
  let manifest;
  try {
    manifest = JSON.parse(await readFile(path.join(folder, "manifest.json"), "utf8"));
  } catch {
    continue;
  }
  if (manifest.id !== slug) throw new Error("Package ID mismatch: " + slug);
  if (releaseVersion && manifest.version !== releaseVersion) throw new Error(slug + " version mismatch: " + manifest.version);

  const sourceRecords = sourceInventory.files.filter(item => item.packageId === slug);
  const sourceSummary = sourceInventory.packageSummaries[slug];
  if (!sourceSummary || sourceRecords.length !== sourceSummary.fileCount
    || sourceRecords.reduce((sum, item) => sum + item.bytes, 0) !== sourceSummary.totalBytes) {
    throw new Error(slug + ": package source inventory summary mismatch.");
  }
  await verifyPackageFiles(folder, slug, sourceRecords, "working-tree source");
  verifiedSourceFiles += sourceRecords.length;

  for (const name of ["manifest.json", "README.md", "PROMPT.md", "DESIGN.md", "TESTING.md", "LICENSE.md", "CHANGELOG.md", "index.html", "browser-check.py"]) {
    await readFile(path.join(folder, name));
  }
  if (slug === "json-workbench") {
    for (const name of ["styles.css", "app.js"]) await readFile(path.join(folder, name));
  }
  const packageLicense = await readFile(path.join(folder, "LICENSE.md"), "utf8");
  if (!packageLicense.includes(rootLicense)) throw new Error("Package LICENSE.md must bundle the root repository licence: " + slug);

  const zipName = slug + "-v" + manifest.version + ".zip";
  const zipPath = path.join(outputRoot, zipName);
  run("zip", ["-qr", zipPath, "."], { cwd: folder });
  const archive = await readFile(zipPath);
  const digest = createHash("sha256").update(archive).digest("hex");
  await writeFile(zipPath + ".sha256", digest + "  " + zipName + "\n");
  run("unzip", ["-t", zipPath]);

  const extracted = path.join(outputRoot, "extracted", slug);
  await mkdir(extracted, { recursive: true });
  run("unzip", ["-q", zipPath, "-d", extracted]);
  const manifest2 = JSON.parse(await readFile(path.join(extracted, "manifest.json"), "utf8"));
  if (manifest2.id !== slug || manifest2.version !== manifest.version) throw new Error("Extracted manifest mismatch: " + slug);
  const html = await readFile(path.join(extracted, "index.html"), "utf8");
  if (!/<!doctype html>/i.test(html)) throw new Error("Missing HTML entrypoint: " + slug);

  // A valid ZIP and its SHA-256 are not enough: compare every extracted file to the exact source inventory.
  await verifyPackageFiles(extracted, slug, sourceRecords, "extracted archive");

  const verifiedDigest = createHash("sha256").update(await readFile(zipPath)).digest("hex");
  const sidecar = (await readFile(zipPath + ".sha256", "utf8")).slice(0, 64);
  if (verifiedDigest !== digest || sidecar !== digest) throw new Error("Checksum mismatch: " + slug);
  console.log("Packaged " + slug + " v" + manifest.version + ": " + Math.round(archive.length / 1024)
    + " KB, " + sourceRecords.length + " source files matched, SHA-256 " + digest);
  packaged++;
}

if (packaged !== 11) throw new Error("Expected eleven packages, got " + packaged);
if (verifiedSourceFiles !== sourceInventory.fileCount) {
  throw new Error("Verified package source-file count mismatch: " + verifiedSourceFiles + " / " + sourceInventory.fileCount);
}
console.log("Verified " + packaged + " archives and all " + verifiedSourceFiles
  + " inventoried source files at " + outputRoot);

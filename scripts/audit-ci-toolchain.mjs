import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";

const expectedNpm = { skills: "1.10.0", wrangler: "4.160.0", shadcn: "4.23.1" };
const sha256 = value => createHash("sha256").update(value).digest("hex");
const readJson = async file => JSON.parse(await readFile(file, "utf8"));
const npxRoot = path.join(os.homedir(), ".npm", "_npx");
const snapshots = [];
const foundTools = new Map();

for (const entry of await readdir(npxRoot, { withFileTypes: true }).catch(() => [])) {
  if (!entry.isDirectory()) continue;
  const cacheRoot = path.join(npxRoot, entry.name);
  const lockCandidates = [
    path.join(cacheRoot, "package-lock.json"),
    path.join(cacheRoot, "node_modules", ".package-lock.json")
  ];
  let lockPath = null, lock = null;
  for (const candidate of lockCandidates) {
    try {
      lock = await readJson(candidate);
      lockPath = candidate;
      break;
    } catch {}
  }
  if (!lock || !lock.packages || typeof lock.packages !== "object") continue;

  let rootPackage = {};
  try { rootPackage = await readJson(path.join(cacheRoot, "package.json")); } catch {}
  const packages = [];
  const packageMetadata = new Map();

  for (const [lockName, meta] of Object.entries(lock.packages)) {
    if (!lockName.startsWith("node_modules/") || meta.link) continue;
    const packageJsonPath = path.join(cacheRoot, lockName, "package.json");
    let packageJson = {};
    try { packageJson = await readJson(packageJsonPath); } catch {}
    const name = packageJson.name || lockName.slice("node_modules/".length);
    const version = packageJson.version || meta.version || null;
    const license = packageJson.license || packageJson.licenses || meta.license || "NOASSERTION";
    const resolved = meta.resolved || null;
    const integrity = meta.integrity || null;
    if (resolved && /^https?:/.test(resolved) && !integrity) {
      throw new Error("Missing npm integrity for " + name + "@" + version + " in " + entry.name);
    }
    const record = {
      name, version, license, resolved, integrity,
      repository: packageJson.repository || null,
      homepage: packageJson.homepage || null,
      dependencies: meta.dependencies || {},
      optionalDependencies: meta.optionalDependencies || {}
    };
    packages.push(record);
    packageMetadata.set(lockName, record);
  }

  // npm exec/npx uses node_modules/.package-lock.json in its cache.
  // Identify top-level CLI packages from the actual installed package.json files,
  // then require the selected lock snapshot to contain their exact resolved versions.
  const relevant = [];
  for (const [name, version] of Object.entries(expectedNpm)) {
    let installedPackage = null;
    try { installedPackage = await readJson(path.join(cacheRoot, "node_modules", name, "package.json")); } catch {}
    if (!installedPackage || installedPackage.version !== version) continue;
    const lockKey = "node_modules/" + name;
    const lockedPackage = packageMetadata.get(lockKey);
    if (!lockedPackage || lockedPackage.version !== version) {
      throw new Error(
        "Installed " + name + "@" + version + " is missing from the npx lock snapshot " +
        entry.name + " (" + path.relative(cacheRoot, lockPath) + ")."
      );
    }
    relevant.push([name, version]);
    foundTools.set(name, version);
  }
  if (!relevant.length) continue;

  const direct = rootPackage.dependencies || lock.packages?.[""]?.dependencies ||
    Object.fromEntries(relevant.map(([name, version]) => [name, version]));
  const lockBytes = await readFile(lockPath);
  snapshots.push({
    cacheId: entry.name,
    lockPath: path.relative(cacheRoot, lockPath).split(path.sep).join("/"),
    lockfileVersion: lock.lockfileVersion,
    lockSha256: sha256(lockBytes),
    directDependencies: direct,
    detectedTopLevelTools: Object.fromEntries(relevant),
    packageCount: packages.length,
    licenseUnknownCount: packages.filter(pkg => pkg.license === "NOASSERTION").length,
    packages
  });
}

for (const [name, version] of Object.entries(expectedNpm)) {
  if (foundTools.get(name) !== version) {
    const scanned = snapshots.map(snapshot => snapshot.cacheId + ":" + JSON.stringify(snapshot.detectedTopLevelTools));
    throw new Error(
      "No resolved npx lock snapshot was captured for " + name + "@" + version +
      ". Scanned npm cache snapshots: " + (scanned.join("; ") || "none") + "."
    );
  }
}
if (!snapshots.length) throw new Error("No npm npx lock snapshots were found under ~/.npm/_npx.");
const pip = spawnSync("python", ["-m", "pip", "inspect", "--local"], { encoding: "utf8" });
if (pip.status !== 0) throw new Error("Unable to capture Python dependency metadata: " + (pip.stderr || pip.stdout));
const inspected = JSON.parse(pip.stdout);
const normalizeName = value => String(value || "").toLowerCase().replace(/[-_.]+/g, "-");
const installed = new Map((inspected.installed || []).map(item => [normalizeName(item.metadata?.name), item]));
const queue = ["playwright"];
const visited = new Set();
while (queue.length) {
  const name = normalizeName(queue.shift());
  if (visited.has(name)) continue;
  visited.add(name);
  const item = installed.get(name);
  if (!item) continue;
  for (const requirement of item.metadata?.requires_dist || []) {
    const dependency = requirement.match(/^\s*([A-Za-z0-9_.-]+)/)?.[1];
    if (dependency) queue.push(dependency);
  }
}
const pythonPackages = [...visited].map(name => {
  const item = installed.get(name);
  if (!item) return { name, missing: true, license: "NOASSERTION" };
  const metadata = item.metadata || {};
  return {
    name: metadata.name,
    version: metadata.version,
    license: metadata.license_expression || metadata.license || "NOASSERTION",
    licenseFiles: metadata.license_files || [],
    projectUrl: metadata.project_url || null,
    homePage: metadata.home_page || null,
    classifiers: metadata.classifiers || [],
    requiresDist: metadata.requires_dist || [],
    installer: item.installer || null
  };
});
const playwright = pythonPackages.find(pkg => normalizeName(pkg.name) === "playwright");
if (!playwright || playwright.version !== "1.56.0") {
  throw new Error("Python Playwright dependency snapshot does not include exact version 1.56.0.");
}

const workflows = (await readdir(".github/workflows")).filter(name => /\.ya?ml$/i.test(name)).sort();
const actionReferences = [];
for (const workflow of workflows) {
  const body = await readFile(path.join(".github/workflows", workflow), "utf8");
  for (const match of body.matchAll(/^\s*uses:\s*([^\s#]+)/gm)) {
    actionReferences.push({ workflow, reference: match[1] });
  }
}
const npmUnknown = snapshots.reduce((sum, snapshot) => sum + snapshot.licenseUnknownCount, 0);
const pythonUnknown = pythonPackages.filter(pkg => pkg.license === "NOASSERTION").length;
const sbom = {
  schemaVersion: "1.0.0",
  generatedAt: new Date().toISOString(),
  scope: "CI-only toolchain snapshot for this workflow run; these tools are not product runtime dependencies.",
  npm: {
    source: "npm-generated npx cache package-lock.json files",
    snapshots,
    packageCount: snapshots.reduce((sum, snapshot) => sum + snapshot.packageCount, 0),
    packagesWithNoDeclaredLicense: npmUnknown
  },
  python: {
    source: "pip inspect --local dependency closure rooted at Playwright",
    packages: pythonPackages,
    packagesWithNoDeclaredLicense: pythonUnknown
  },
  githubActions: {
    references: actionReferences,
    allPinnedToFullCommitSha: actionReferences.every(item => /@[a-f0-9]{40}$/i.test(item.reference))
  },
  policy: {
    topLevelNpmVersions: expectedNpm,
    pythonRoots: { playwright: "1.56.0" },
    limitations: [
      "npx lockfiles are captured from this CI runner's cache; the resolved graph is evidence, not a committed reproducibility lock.",
      "Python packages are inspected after installation; only the top-level Playwright version is pinned by the workflow.",
      "Package licence fields are upstream metadata declarations, not a complete legal review of every licence text or exception.",
      "NOASSERTION entries require human review before a CI tool is promoted into a shipped runtime or release dependency."
    ]
  },
  reviewRequired: npmUnknown + pythonUnknown > 0
};
const outputIndex = process.argv.indexOf("--output");
const output = outputIndex >= 0 ? process.argv[outputIndex + 1] : "/tmp/blueprint-atlas-ci-toolchain-sbom.json";
await writeFile(output, JSON.stringify(sbom, null, 2) + "\n");
console.log(
  "CI toolchain snapshot OK: " + sbom.npm.packageCount + " npm packages across " + snapshots.length +
  " npx lock graphs; " + pythonPackages.length + " Python packages in Playwright's dependency closure; " +
  npmUnknown + " npm and " + pythonUnknown + " Python licence declarations require review. SBOM: " + output
);

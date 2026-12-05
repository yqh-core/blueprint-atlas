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

// Follow PEP 508 requirements active in this runner's default environment only.
// Optional development/docs/test extras are not installed runtime dependencies.
const pythonClosureScript = "\nimport json, sys\nfrom pip._vendor.packaging.requirements import Requirement\nfrom pip._vendor.packaging.markers import default_environment\n\ndata = json.load(sys.stdin)\ndef normalize(value):\n    return str(value or \"\").lower().replace(\"-\", \"\").replace(\"_\", \"\").replace(\".\", \"\")\n\ninstalled = {\n    normalize(item.get(\"metadata\", {}).get(\"name\")): item\n    for item in data.get(\"installed\", [])\n    if item.get(\"metadata\", {}).get(\"name\")\n}\nenvironment = default_environment()\nenvironment[\"extra\"] = \"\"\nqueue = [\"playwright\"]\nvisited = set()\nunresolved = []\n\nwhile queue:\n    name = normalize(queue.pop(0))\n    if name in visited:\n        continue\n    visited.add(name)\n    item = installed.get(name)\n    if item is None:\n        unresolved.append({\"package\": name, \"reason\": \"required default dependency is not installed\"})\n        continue\n    metadata = item.get(\"metadata\", {})\n    for raw in metadata.get(\"requires_dist\") or []:\n        requirement = Requirement(raw)\n        if requirement.marker is not None and not requirement.marker.evaluate(environment=environment):\n            continue\n        dependency = normalize(requirement.name)\n        dependency_item = installed.get(dependency)\n        if dependency_item is None:\n            unresolved.append({\"package\": requirement.name, \"requirement\": raw, \"reason\": \"active default dependency is not installed\"})\n            continue\n        dependency_version = dependency_item.get(\"metadata\", {}).get(\"version\", \"\")\n        if requirement.specifier and not requirement.specifier.contains(dependency_version, prereleases=True):\n            unresolved.append({\"package\": requirement.name, \"requirement\": raw, \"installedVersion\": dependency_version, \"reason\": \"installed version does not satisfy requirement\"})\n            continue\n        queue.append(dependency)\n\npackages = []\nfor normalized_name in sorted(visited):\n    item = installed.get(normalized_name)\n    if item is None:\n        continue\n    metadata = item.get(\"metadata\", {})\n    packages.append({\n        \"name\": metadata.get(\"name\"),\n        \"version\": metadata.get(\"version\"),\n        \"license\": metadata.get(\"license_expression\") or metadata.get(\"license\") or \"NOASSERTION\",\n        \"licenseFiles\": metadata.get(\"license_files\") or [],\n        \"projectUrl\": metadata.get(\"project_url\"),\n        \"homePage\": metadata.get(\"home_page\"),\n        \"classifiers\": metadata.get(\"classifiers\") or [],\n        \"requiresDist\": metadata.get(\"requires_dist\") or [],\n        \"installer\": item.get(\"installer\")\n    })\n\njson.dump({\n    \"packages\": packages,\n    \"unresolvedDefaultDependencies\": unresolved,\n    \"environment\": environment,\n    \"extrasIncluded\": []\n}, sys.stdout)\n";
const pythonClosure = spawnSync("python", ["-c", pythonClosureScript], {
  encoding: "utf8",
  input: pip.stdout
});
if (pythonClosure.status !== 0) {
  throw new Error("Unable to resolve active Python dependency closure: " + (pythonClosure.stderr || pythonClosure.stdout));
}
const pythonInspection = JSON.parse(pythonClosure.stdout);
const pythonPackages = pythonInspection.packages;
if (pythonInspection.unresolvedDefaultDependencies.length) {
  throw new Error(
    "Python toolchain has unresolved active dependencies: " +
    JSON.stringify(pythonInspection.unresolvedDefaultDependencies)
  );
}
const playwright = pythonPackages.find(pkg => String(pkg.name || "").toLowerCase() === "playwright");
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
    source: "pip inspect --local; PEP 508 markers evaluated in the current runner environment with no optional extras requested",
    environment: pythonInspection.environment,
    extrasIncluded: pythonInspection.extrasIncluded,
    packages: pythonPackages,
    unresolvedDefaultDependencies: pythonInspection.unresolvedDefaultDependencies,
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

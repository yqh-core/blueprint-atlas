import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(".github/workflows");
const files = (await readdir(root)).filter(name => /\.ya?ml$/i.test(name)).sort();
const failures = [];
let actionCount = 0;
let npxCount = 0;
const expectedNpx = new Map([
  ["skills", "skills@1.10.0"],
  ["wrangler", "wrangler@4.160.0"],
  ["shadcn", "shadcn@4.23.1"]
]);
const observedNpx = new Set();
for (const name of files) {
  const content = await readFile(path.join(root, name), "utf8");
  for (const match of content.matchAll(/^\s*uses:\s*([^\s#]+)/gm)) {
    actionCount++;
    if (!/@[a-f0-9]{40}$/i.test(match[1])) failures.push(name + ": action is not pinned to a full commit SHA: " + match[1]);
  }
  for (const line of content.split(/\r?\n/).filter(line => /^\s*(?:run:\s*)?npx\s/.test(line))) {
    const tokens = line.trim().split(/\s+/);
    const index = tokens.indexOf("npx");
    const packageToken = tokens.slice(index + 1).find(token => !token.startsWith("-"));
    npxCount++;
    if (!packageToken || !/@\d+\.\d+\.\d+/.test(packageToken)) {
      failures.push(name + ": npx package must use an exact semantic version: " + line.trim());
      continue;
    }
    const packageName = packageToken.split("@")[0];
    observedNpx.add(packageToken);
    if (expectedNpx.get(packageName) !== packageToken) failures.push(name + ": unreviewed npx package/version: " + packageToken);
  }
  for (const line of content.split(/\r?\n/).filter(line => /pip install/.test(line))) {
    const installArgs = line.slice(line.indexOf("pip install") + "pip install".length).trim();
    const packages = installArgs.split(/\s+/).filter(token => token && !token.startsWith("-"));
    for (const pkg of packages) if (!/==\d/.test(pkg)) failures.push(name + ": Python package install must use an exact version: " + pkg);
  }
}
for (const [name, version] of expectedNpx) {
  if (!observedNpx.has(version)) failures.push("Expected CI tool is not referenced at its reviewed version: " + version);
}
if (failures.length) {
  console.error("Workflow supply-chain pin audit failed:");
  failures.forEach(item => console.error("- " + item));
  process.exit(1);
}
console.log("Workflow supply-chain pin audit OK: " + files.length + " workflows, " + actionCount + " immutable action references, " + npxCount + " exact-version npx invocations (" + [...observedNpx].sort().join(", ") + "). Transitive npx dependency graphs remain a documented residual risk.");

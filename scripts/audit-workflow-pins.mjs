import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workflowRoot = path.join(root, ".github", "workflows");
const failures = [];
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file));
    else if (entry.isFile() && /\\.ya?ml$/i.test(entry.name)) files.push(file);
  }
  return files;
}
for (const file of await walk(workflowRoot)) {
  const source = await readFile(file, "utf8");
  for (const match of source.matchAll(/^\\s*uses:\\s*([^\\s#]+)(?:\\s+#.*)?\\s*$/gm)) {
    const reference = match[1];
    if (reference.startsWith("./") || reference.startsWith("docker://")) continue;
    const separator = reference.lastIndexOf("@");
    const action = separator > 0 ? reference.slice(0, separator) : reference;
    const revision = separator > 0 ? reference.slice(separator + 1) : "";
    if (!/^[a-f0-9]{40}$/.test(revision)) failures.push(path.relative(root, file) + ": " + action + " is not pinned to a full 40-character commit SHA");
  }
}
if (failures.length) {
  console.error("GitHub Actions immutability audit failed:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("GitHub Actions immutability audit OK: every external workflow action uses a full 40-character commit SHA.");

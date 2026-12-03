import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "blueprints");
const entries = await readdir(packageRoot, { withFileTypes: true });
const packages = entries.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const failures = [];
const runtimeFiles = ["index.html", "styles.css", "app.js"];
const externalUrlPattern = /https?:\/\/[^\s"'<>]+/g;
const remotePatterns = [
  ["remote font import", /@import\s+(?:url\()?['"]?https?:\/\//i],
  ["remote script, stylesheet or image", /<(?:script|link|img|source)\b[^>]*(?:href|src)=['"]https?:\/\//i],
  ["remote CSS asset", /url\(\s*['"]?https?:\/\//i],
  ["direct fetch to a remote endpoint", /\bfetch\s*\(\s*['"]https?:\/\//i],
  ["remote WebSocket", /\bnew\s+WebSocket\s*\(\s*['"]wss?:\/\//i]
];

for (const id of packages) {
  const dir = path.join(packageRoot, id);
  let manifest;
  try {
    manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8"));
  } catch (error) {
    failures.push(id + ": manifest.json missing or invalid (" + error.message + ")");
    continue;
  }
  if (!Array.isArray(manifest.dependencies)) failures.push(id + ": manifest must declare dependencies as an array, including when empty");
  else if (manifest.dependencies.length) failures.push(id + ": unexpected unreviewed runtime dependencies: " + manifest.dependencies.join(", "));
  if (manifest.evidence?.level !== "automated-verified") failures.push(id + ": package is not marked automated-verified");
  if (manifest.commercial?.commercialLicense !== "not granted") failures.push(id + ": commercial licence state must remain explicitly not granted");
  const licence = await readFile(path.join(dir, "LICENSE.md"), "utf8").catch(() => "");
  if (!/all rights reserved/i.test(licence)) failures.push(id + ": package rights notice must retain All Rights Reserved");

  for (const filename of runtimeFiles) {
    const file = path.join(dir, filename);
    const content = await readFile(file, "utf8").catch(() => null);
    if (content === null) continue;
    for (const [label, pattern] of remotePatterns) if (pattern.test(content)) failures.push(id + "/" + filename + ": " + label);
    const urls = [...content.matchAll(externalUrlPattern)].map(match => match[0].replace(/[),;]+$/, ""));
    for (const url of urls) if (!/\.example\.test(?:\/|$)/i.test(url)) failures.push(id + "/" + filename + ": external runtime URL " + url);
  }
}

if (failures.length) {
  console.error("Third-party asset audit failed:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("Third-party asset audit OK: " + packages.length + " runnable packages; no unreviewed runtime dependencies or remote asset requests; explicit rights boundary retained.");

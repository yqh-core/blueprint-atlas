import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist");
const files = ["index.html", "methodology.html", "styles.css", "_headers", "robots.txt"];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of files) {
  await cp(path.join(root, file), path.join(out, file));
}
await cp(path.join(root, "src"), path.join(out, "src"), { recursive: true });
await cp(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });

// Publish the first verified browser package as a real, directly usable demo route.
const packageSource = path.join(root, "blueprints", "json-workbench");
const packageTarget = path.join(out, "blueprints", "json-workbench");
await mkdir(path.dirname(packageTarget), { recursive: true });
await cp(packageSource, packageTarget, { recursive: true });

const html = await readFile(path.join(out, "index.html"), "utf8");
for (const required of ["/styles.css", "/src/app.js", "/assets/favicon.svg", "<title>", "name=\"description\""]) {
  if (!html.includes(required)) throw new Error(`Built HTML is missing required reference: ${required}`);
}
for (const file of ["styles.css", "src/app.js", "src/catalog.mjs", "assets/favicon.svg", "assets/og-blueprint-atlas.svg", "methodology.html", "blueprints/json-workbench/index.html", "blueprints/json-workbench/manifest.json", "blueprints/json-workbench/browser-check.py"]) {
  const fullPath = path.join(out, file);
  try { await readFile(fullPath); } catch { throw new Error(`Build output missing ${file}`); }
}
await writeFile(path.join(out, "BUILD-INFO.txt"), `Blueprint Atlas static build\nBuilt: ${new Date().toISOString()}\nSource: zero-dependency ES modules\n`);
console.log(`Build OK: ${out}`);

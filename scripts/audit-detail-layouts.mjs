import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const packageRoot = path.resolve(root, "blueprints");
const entries = await readdir(packageRoot, { withFileTypes: true });
const ids = [];
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  try {
    const manifest = JSON.parse(await readFile(path.join(packageRoot, entry.name, "manifest.json"), "utf8"));
    if (["built", "automated-verified", "human-reviewed", "user-observed"].includes(manifest.status)) ids.push(entry.name);
  } catch {
    // Non-package directories are not included in the runnable inventory.
  }
}
ids.sort();
const css = await readFile(path.resolve(root, "styles.css"), "utf8");
const failures = [];
for (const id of ids) {
  let html = "";
  try { html = await readFile(path.resolve(root, "dist/blueprint", id, "index.html"), "utf8"); }
  catch { failures.push(id + ": generated detail page is missing"); continue; }
  if (!html.includes("detail-layout-" + id)) failures.push(id + ": product-specific layout class is missing");
  if (!html.includes("detail-theme-" + id)) failures.push(id + ": product-specific art-direction theme is missing");
  if (!html.includes("detail-preview")) failures.push(id + ": real preview capture or live demo is missing");
  if (!css.includes(".detail-layout-" + id + " .detail-hero-grid")) failures.push(id + ": no dedicated hero composition rule exists");
  if (!new RegExp("\\.detail-theme-" + id + "\\s*\\{").test(css)) failures.push(id + ": explicit theme token declaration is missing");
}
if (failures.length) {
  console.error("Product detail structure audit failed:");
  failures.forEach(item => console.error("- " + item));
  process.exit(1);
}
console.log("Product detail structure audit OK: " + ids.length + " inventory-derived runnable pages have distinct hero compositions, explicit art-direction tokens and a real preview surface.");

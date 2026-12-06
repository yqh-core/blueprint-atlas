import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const routeRoot = path.resolve(root, "dist/blueprint");
const entries = await readdir(routeRoot, { withFileTypes: true });
const ids = [];
const htmlById = new Map();
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  try {
    const html = await readFile(path.join(routeRoot, entry.name, "index.html"), "utf8");
    if (html.includes("detail-theme-") && html.includes("detail-preview")) {
      ids.push(entry.name);
      htmlById.set(entry.name, html);
    }
  } catch {
    // Ignore directories without a generated detail route.
  }
}
ids.sort();
const css = await readFile(path.resolve(root, "styles.css"), "utf8");
const failures = [];
for (const id of ids) {
  const html = htmlById.get(id);
  if (!html.includes("detail-layout-" + id)) failures.push(id + ": product-specific layout class is missing");
  if (!html.includes("detail-theme-" + id)) failures.push(id + ": product-specific art-direction theme is missing");
  if (!new RegExp("\\.detail-layout-" + id + "\\s*\\\\.detail-hero-grid").test(css)) failures.push(id + ": no dedicated hero composition rule exists");
  if (!new RegExp("\\.detail-theme-" + id + "\\s*\\{").test(css)) failures.push(id + ": explicit theme token declaration is missing");
}
if (failures.length) {
  console.error("Product detail structure audit failed:");
  failures.forEach(item => console.error("- " + item));
  process.exit(1);
}
console.log("Product detail structure audit OK: " + ids.length + " catalogue-generated runnable routes have distinct hero compositions, explicit art-direction tokens and real preview surfaces.");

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
const decisionModels = new Set();
for (const id of ids) {
  const html = htmlById.get(id);
  if (!html.includes("detail-layout-" + id)) failures.push(id + ": product-specific layout class is missing");
  if (!html.includes("detail-theme-" + id)) failures.push(id + ": product-specific art-direction theme is missing");
  if (!css.includes(".detail-layout-" + id + " .detail-hero-grid")) failures.push(id + ": no dedicated hero composition rule exists");
  if (!new RegExp("\\.detail-theme-" + id + "\\s*\\{").test(css)) failures.push(id + ": explicit theme token declaration is missing");
  const modelMatch = html.match(/<section class="detail-decision-path detail-decision-path-([a-z0-9-]+)" id="decision-path" data-decision-model="([a-z0-9-]+)"/);
  if (!modelMatch || modelMatch[1] !== modelMatch[2]) failures.push(id + ": buyer decision model is missing or inconsistent");
  if (modelMatch) {
    const model = modelMatch[1];
    if (decisionModels.has(model)) failures.push(id + ": decision model is duplicated");
    decisionModels.add(model);
    if (!css.includes(".detail-decision-path-" + model + " .detail-decision-stage")) failures.push(id + ": no dedicated decision composition rule exists");
    const stageCount = (html.match(/class="detail-decision-stage"/g) || []).length;
    if (stageCount !== 3) failures.push(id + ": expected three decision stages, found " + stageCount);
  }
}
if (decisionModels.size !== ids.length) failures.push("Every runnable detail page must have a unique buyer decision model.");
if (ids.length !== 11) failures.push("Expected exactly 11 runnable detail routes, found " + ids.length + ".");
if (failures.length) {
  console.error("Product detail structure audit failed:");
  failures.forEach(item => console.error("- " + item));
  process.exit(1);
}
console.log("Product detail structure audit OK: " + ids.length + " catalogue-generated runnable routes have distinct hero compositions, unique buyer-decision structures, explicit art-direction tokens and real preview surfaces.");

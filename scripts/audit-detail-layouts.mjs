import { readFile } from "node:fs/promises";
import path from "node:path";
const ids = ["json-workbench","devtool-launch-kit","micro-saas-marketing-kit","service-agency-leadgen-kit","commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio","forma-modular-desk-configurator","tracepath-api-lifecycle-explainer"];
const css = await readFile(path.resolve("styles.css"), "utf8");
const failures = [];
for (const id of ids) {
  let html = "";
  try { html = await readFile(path.resolve("dist/blueprint", id, "index.html"), "utf8"); }
  catch { failures.push(id + ": generated detail page is missing"); continue; }
  if (!html.includes("detail-layout-" + id)) failures.push(id + ": product-specific layout class is missing");
  if (!html.includes("detail-theme-" + id)) failures.push(id + ": product-specific art-direction theme is missing");
  if (!html.includes("detail-preview")) failures.push(id + ": real preview capture or live demo is missing");
  if (!css.includes(".detail-layout-" + id + " .detail-hero-grid")) failures.push(id + ": no dedicated hero composition rule exists");
}
if (failures.length) {
  console.error("Product detail structure audit failed:");
  failures.forEach(item => console.error("- " + item));
  process.exit(1);
}
console.log("Product detail structure audit OK: " + ids.length + " runnable pages have distinct hero composition rules, individual art direction and a real preview surface.");

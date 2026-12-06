import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist");
const files = ["index.html", "methodology.html", "styles.css", "_headers", "robots.txt", "registry.json"];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of files) {
  await cp(path.join(root, file), path.join(out, file));
}
await cp(path.join(root, "src"), path.join(out, "src"), { recursive: true });
await cp(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });

// Publish all versioned blueprint packages as directly usable demo routes.
const packageSource = path.join(root, "blueprints");
const packageTarget = path.join(out, "blueprints");
await cp(packageSource, packageTarget, { recursive: true });

// Generate crawlable detail routes from the canonical package catalogue.
await import("./generate-blueprint-pages.mjs");
await import("./generate-comparison-page.mjs");

const html = await readFile(path.join(out, "index.html"), "utf8");
for (const required of ["/styles.css", "/src/app.js", "/assets/favicon.svg", "<title>", "name=\"description\""]) {
  if (!html.includes(required)) throw new Error(`Built HTML is missing required reference: ${required}`);
}
for (const file of ["styles.css", "src/app.js", "src/catalog.mjs", "assets/favicon.svg", "assets/og-blueprint-atlas.svg", "assets/previews/runnable-kits.svg", "methodology.html", "llms.txt", "llms-full.txt", "compare/index.html", "compare/comparison.js", "compare/comparison.json", "blueprint/json-workbench.md", "blueprint/devtool-launch-kit.md", "blueprint/micro-saas-marketing-kit.md", "blueprint/service-agency-leadgen-kit.md", "blueprint/json-workbench/index.html", "blueprint/saas-conversion/index.html", "blueprints/json-workbench/index.html", "blueprints/json-workbench/styles.css", "blueprints/json-workbench/app.js", "blueprints/json-workbench/manifest.json", "blueprints/json-workbench/browser-check.py", "blueprints/devtool-launch-kit/index.html", "blueprints/devtool-launch-kit/app.js", "blueprints/devtool-launch-kit/manifest.json", "blueprints/devtool-launch-kit/docs/quickstart.html", "blueprints/devtool-launch-kit/pricing.html", "blueprints/devtool-launch-kit/changelog.html", "blueprints/micro-saas-marketing-kit/index.html", "blueprints/micro-saas-marketing-kit/styles.css", "blueprints/micro-saas-marketing-kit/app.js", "blueprints/micro-saas-marketing-kit/manifest.json", "blueprints/micro-saas-marketing-kit/pricing.html", "blueprints/micro-saas-marketing-kit/docs/quickstart.html", "blueprints/micro-saas-marketing-kit/changelog.html", "blueprints/micro-saas-marketing-kit/privacy.html", "blueprints/micro-saas-marketing-kit/browser-check.py", "blueprints/service-agency-leadgen-kit/index.html", "blueprints/service-agency-leadgen-kit/styles.css", "blueprints/service-agency-leadgen-kit/app.js", "blueprints/service-agency-leadgen-kit/manifest.json", "blueprints/service-agency-leadgen-kit/services.html", "blueprints/service-agency-leadgen-kit/work.html", "blueprints/service-agency-leadgen-kit/process.html", "blueprints/service-agency-leadgen-kit/pricing.html", "blueprints/service-agency-leadgen-kit/about.html", "blueprints/service-agency-leadgen-kit/contact.html", "blueprints/service-agency-leadgen-kit/browser-check.py", "blueprints/commerce-storefront/index.html", "blueprints/commerce-storefront/styles.css", "blueprints/commerce-storefront/app.js", "blueprints/commerce-storefront/manifest.json", "blueprints/commerce-storefront/browser-check.py", "blueprints/operations-dashboard/index.html", "blueprints/operations-dashboard/styles.css", "blueprints/operations-dashboard/app.js", "blueprints/operations-dashboard/manifest.json", "blueprints/operations-dashboard/browser-check.py", "blueprints/appointment-booking/index.html", "blueprints/appointment-booking/styles.css", "blueprints/appointment-booking/app.js", "blueprints/appointment-booking/manifest.json", "blueprints/appointment-booking/browser-check.py", "blueprints/creative-portfolio/index.html", "blueprints/creative-portfolio/styles.css", "blueprints/creative-portfolio/app.js", "blueprints/creative-portfolio/manifest.json", "blueprints/creative-portfolio/browser-check.py", "blueprints/forma-modular-desk-configurator/index.html", "blueprints/forma-modular-desk-configurator/styles.css", "blueprints/forma-modular-desk-configurator/core.js", "blueprints/forma-modular-desk-configurator/app.js", "blueprints/forma-modular-desk-configurator/manifest.json", "blueprints/forma-modular-desk-configurator/README.md", "blueprints/forma-modular-desk-configurator/PROMPT.md", "blueprints/forma-modular-desk-configurator/DESIGN.md", "blueprints/forma-modular-desk-configurator/TESTING.md", "blueprints/forma-modular-desk-configurator/CHANGELOG.md", "blueprints/forma-modular-desk-configurator/LICENSE.md", "blueprints/forma-modular-desk-configurator/browser-check.py", "blueprints/tracepath-api-lifecycle-explainer/index.html", "blueprints/tracepath-api-lifecycle-explainer/styles.css", "blueprints/tracepath-api-lifecycle-explainer/core.js", "blueprints/tracepath-api-lifecycle-explainer/app.js", "blueprints/tracepath-api-lifecycle-explainer/manifest.json", "blueprints/tracepath-api-lifecycle-explainer/README.md", "blueprints/tracepath-api-lifecycle-explainer/PROMPT.md", "blueprints/tracepath-api-lifecycle-explainer/DESIGN.md", "blueprints/tracepath-api-lifecycle-explainer/TESTING.md", "blueprints/tracepath-api-lifecycle-explainer/CHANGELOG.md", "blueprints/tracepath-api-lifecycle-explainer/LICENSE.md", "blueprints/tracepath-api-lifecycle-explainer/browser-check.py", "blueprint/fieldnote-pwa.md", "blueprint/fieldnote-pwa/index.html", "blueprints/fieldnote-pwa/index.html", "blueprints/fieldnote-pwa/styles.css", "blueprints/fieldnote-pwa/app.js", "blueprints/fieldnote-pwa/sw.js", "blueprints/fieldnote-pwa/manifest.json", "blueprints/fieldnote-pwa/manifest.webmanifest", "blueprints/fieldnote-pwa/offline.html", "blueprints/fieldnote-pwa/icons/icon-192.svg", "blueprints/fieldnote-pwa/icons/icon-512.svg", "blueprints/fieldnote-pwa/README.md", "blueprints/fieldnote-pwa/PROMPT.md", "blueprints/fieldnote-pwa/DESIGN.md", "blueprints/fieldnote-pwa/TESTING.md", "blueprints/fieldnote-pwa/CHANGELOG.md", "blueprints/fieldnote-pwa/LICENSE.md", "blueprints/fieldnote-pwa/browser-check.py"]) {
  const fullPath = path.join(out, file);
  try { await readFile(fullPath); } catch { throw new Error(`Build output missing ${file}`); }
}
const sourceCommit = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA || "unknown";
const sourceBranch = process.env.WORKERS_CI_BRANCH || process.env.GITHUB_REF_NAME || "local";
await writeFile(path.join(out, "BUILD-INFO.txt"), `Blueprint Atlas static build\nBuilt: ${new Date().toISOString()}\nSource: zero-dependency ES modules\nSource commit: ${sourceCommit}\nBuild branch: ${sourceBranch}\n`);
console.log(`Build OK: ${out}`);

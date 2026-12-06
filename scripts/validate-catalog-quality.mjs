import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { blueprints } from "../src/catalog.mjs";

const ROOT = resolve(fileURLToPath(new URL("../", import.meta.url)));
const runnable = blueprints.filter(item => item.evidenceLevel === "automated-verified");
const concepts = blueprints.filter(item => item.evidenceLevel !== "automated-verified");

assert.equal(blueprints.length, 15, "Catalogue count changed: update the public count and its browser assertions in the same batch.");
assert.equal(runnable.length, 11, "Expected eleven runnable packages with automated verification evidence.");
assert.equal(concepts.length, 4, "Concept entries must remain distinct from runnable packages.");
assert.equal(runnable.filter(item => item.previewAsset && item.previewMobileAsset).length, 4, "The four screenshot-led packages must provide a matched desktop/mobile capture pair.");
assert.equal(runnable.filter(item => item.previewMode === "live-embed").length, 3, "Keep live interactive demos distinct from static browser captures.");

const homepage = readFileSync(resolve(ROOT, "index.html"), "utf8");
const previewStyles = readFileSync(resolve(ROOT, "styles.css"), "utf8");
const homepageInventorySignals = [
  `${runnable.length} runnable kits with Chromium checks`,
  `from ${runnable.length} runnable Blueprint Atlas kits`,
  `${runnable.length} / ${runnable.length}`,
  `<strong>${runnable.length}</strong><span>runnable source kits</span>`,
  `${concepts.length} concept briefs`,
  `${runnable.length} automated-verified packages`
];
for (const signal of homepageInventorySignals) {
  assert.ok(homepage.includes(signal), `Homepage inventory is stale; expected: ${signal}`);
}

const requiredStrings = [
  "title", "description", "audience", "goal", "conversionPath", "stack", "visual",
  "runtime", "demoUrl", "sourceUrl", "evidenceNote", "licenseStatus", "licenseNote", "operationalOwnership"
];
const requiredArrays = [
  "features", "sections", "risks", "variables", "packageFiles", "integrationCostDrivers",
  "quickStartSteps", "quickStartResults", "demoWalkthrough", "technicalBoundaries", "troubleshooting",
  "prerequisites", "productionHandoff"
];
const requiredPackageFiles = [
  "README.md", "PROMPT.md", "DESIGN.md", "manifest.json",
  "LICENSE.md", "TESTING.md", "CHANGELOG.md"
];

const ids = new Set();
const runnableVisualDirections = new Set();
const runnableDecisionModels = new Set();
for (const item of blueprints) {
  assert.ok(item.id && !ids.has(item.id), `Blueprint IDs must be unique: ${item.id}`);
  ids.add(item.id);
  assert.ok(item.title?.trim(), `Missing title: ${item.id}`);
}

for (const item of runnable) {
  assert.ok(!runnableVisualDirections.has(item.visual), `${item.id}: each runnable product needs a distinct visual direction`);
  runnableVisualDirections.add(item.visual);
  for (const field of requiredStrings) {
    assert.ok(typeof item[field] === "string" && item[field].trim(), `${item.id}: missing ${field}`);
  }
  for (const field of requiredArrays) {
    assert.ok(Array.isArray(item[field]) && item[field].length > 0, `${item.id}: missing ${field}`);
  }
  for (const file of requiredPackageFiles) {
    assert.ok(item.packageFiles.includes(file), `${item.id}: package inventory must include ${file}`);
  }
  const hasRealPreview = Boolean(item.previewAsset || item.previewImage || item.previewMode === "live-embed");
  assert.ok(hasRealPreview, `${item.id}: runnable packages need a real browser capture or live interactive preview; CSS-only preview art is not product evidence`);
  if (item.previewAsset) {
    assert.ok(existsSync(resolve(ROOT, item.previewAsset.replace(/^\//, ""))), `${item.id}: desktop preview asset must exist in the repository`);
  }
  if (item.previewMobileAsset) {
    assert.ok(item.previewAsset, `${item.id}: mobile preview must be paired with a desktop browser capture`);
    assert.ok(existsSync(resolve(ROOT, item.previewMobileAsset.replace(/^\//, ""))), `${item.id}: mobile preview asset must exist in the repository`);
    assert.notEqual(item.previewMobileAsset, item.previewAsset, `${item.id}: desktop and mobile captures must be distinct files`);
  }
  if (item.previewImage) {
    assert.ok(item.previewPosition, `${item.id}: screenshot sprite requires a position`);
    assert.ok(existsSync(resolve(ROOT, item.previewImage.replace(/^\//, ""))), `${item.id}: screenshot sprite asset must exist`);
    assert.ok(previewStyles.includes(`.sprite-${item.previewPosition}`), `${item.id}: screenshot position needs a corresponding CSS rule`);
  }
  if (item.previewMode === "live-embed") assert.ok(item.demoUrl?.startsWith("/blueprints/"), `${item.id}: live preview must point to its runnable package route`);
  assert.ok(item.quickStartSteps.length >= 3, `${item.id}: add at least three task-oriented quick-start steps`);
  assert.equal(item.quickStartResults.length, item.quickStartSteps.length, `${item.id}: every quick-start action needs one expected result`);
  assert.ok(item.quickStartResults.every(result => typeof result === "string" && result.trim().length >= 35), `${item.id}: expected results must be useful, specific guidance`);
  assert.ok(item.demoWalkthrough.length >= 3, `${item.id}: add a guided demo walkthrough`);
  assert.ok(item.technicalBoundaries.length >= 2, `${item.id}: explain what is and is not implemented`);
  assert.ok(item.troubleshooting.length >= 2, `${item.id}: add practical troubleshooting guidance`);

  assert.ok(item.decisionPath && typeof item.decisionPath === "object", `${item.id}: add a product-specific buyer decision path`);
  assert.match(item.decisionPath.model || "", /^[a-z0-9-]+$/, `${item.id}: decision path needs a stable model id`);
  assert.ok(!runnableDecisionModels.has(item.decisionPath.model), `${item.id}: decision model must be unique across runnable products`);
  runnableDecisionModels.add(item.decisionPath.model);
  assert.ok(item.decisionPath.heading?.trim() && item.decisionPath.eyebrow?.trim() && item.decisionPath.intro?.length >= 45, `${item.id}: decision path needs a buyer-facing heading and rationale`);
  assert.equal(item.decisionPath.stages?.length, 3, `${item.id}: decision path must explain three product-specific buying checks`);
  assert.ok(item.decisionPath.stages.every(stage => typeof stage.title === "string" && stage.title.trim().length >= 4 && ["check", "demo", "production"].every(key => typeof stage[key] === "string" && stage[key].trim().length >= 35)), `${item.id}: each decision stage needs a buyer check, observed demo proof and production requirement`);
  assert.ok(item.decisionPath.note?.length >= 45, `${item.id}: add a product-specific decision boundary note`);
  assert.ok(typeof item.buyerFit === "string" && item.buyerFit.length >= 40, `${item.id}: add a specific best-fit buyer description`);
  assert.ok(typeof item.notFor === "string" && item.notFor.length >= 40, `${item.id}: state when the package is not a fit`);
  assert.ok(item.prerequisites.length >= 1, `${item.id}: document prerequisites`);
  assert.ok(item.productionHandoff.length >= 3, `${item.id}: document production integration handoff steps`);
  assert.ok(item.integrationCostDrivers.length >= 2, `${item.id}: document buyer-facing integration cost drivers without fabricated estimates`);
  assert.ok(item.operationalOwnership.length >= 120, `${item.id}: document specific post-launch operational ownership`);
  assert.ok(item.demoUrl.startsWith("/blueprints/") && item.demoUrl.endsWith("/"), `${item.id}: demoUrl must be a local package route`);
  assert.ok(item.sourceUrl.startsWith("https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/"), `${item.id}: sourceUrl must point to its repository package`);
  assert.match(item.licenseStatus.toLowerCase(), /all rights reserved/, `${item.id}: do not imply external-use rights before approval`);
}

for (const item of concepts) {
  assert.equal(item.demoUrl, undefined, `${item.id}: concept entries must not advertise a runnable demo`);
  assert.equal(item.sourceUrl, undefined, `${item.id}: concept entries must not advertise a source package`);
  assert.equal(item.packageFiles, undefined, `${item.id}: concept entries must not imply a complete source package`);
}

assert.equal(runnableDecisionModels.size, 11, "Every runnable package must have its own decision model.");

console.log(`Catalogue quality OK: ${blueprints.length} entries, ${runnable.length} runnable packages, ${concepts.length} concepts; required guidance, evidence and rights fields are present.`);

import test from "node:test";
import assert from "node:assert/strict";
import { blueprints, categories, quickTags, taxonomyGroups, buyerIntentPaths, filterBlueprints, buildBlueprintPrompt, buildCustomBrief } from "../src/catalog.mjs";

test("catalog has unique, complete blueprint records", () => {
  const ids = blueprints.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, "blueprint ids must be unique");
  assert.ok(blueprints.length >= 15, "catalog should contain four concept briefs and eleven runnable packages");
  for (const item of blueprints) {
    for (const field of ["title", "category", "description", "audience", "goal", "revenue", "stack", "visual", "preview"]) {
      assert.ok(typeof item[field] === "string" && item[field].trim(), `${item.id} is missing ${field}`);
    }
    assert.ok(item.features.length > 0, `${item.id} should define features`);
    assert.ok(item.sections.length > 0, `${item.id} should define a page map`);
    assert.ok(item.risks.length > 0, `${item.id} should define risks`);
  }
});

test("every runnable package has a task-specific first-run result for each quick-start action", () => {
  const runnable = blueprints.filter(item => item.evidenceLevel === "automated-verified");
  assert.equal(runnable.length, 11);
  for (const item of runnable) {
    assert.equal(item.quickStartResults.length, item.quickStartSteps.length, `${item.id}: each action must have one expected result`);
    assert.ok(item.quickStartResults.every(result => result.trim().length >= 35), `${item.id}: expected result must explain what the user should observe`);
  }
});

test("all eleven runnable products have distinct, evidence-led buyer decision journeys", () => {
  const runnable = blueprints.filter(item => item.evidenceLevel === "automated-verified");
  assert.equal(runnable.length, 11);
  const models = runnable.map(item => item.decisionPath?.model);
  assert.equal(new Set(models).size, 11, "Each product needs its own decision model, not a repeated marketing layout");
  for (const item of runnable) {
    const path = item.decisionPath;
    assert.ok(path?.heading && path?.intro && path?.note, `${item.id}: buyer decision context is required`);
    assert.equal(path.stages.length, 3, `${item.id}: provide three concrete buying checks`);
    assert.ok(path.stages.every(stage => stage.title && stage.check && stage.demo && stage.production), `${item.id}: distinguish buyer question, current demo proof and production requirement`);
    assert.match(item.licenseStatus.toLowerCase(), /all rights reserved/);
  }
});

test("JSON Workbench is linked to a real automated-verified package", () => {
  const item = blueprints.find(blueprint => blueprint.id === "json-workbench");
  assert.ok(item, "JSON Workbench should be in the catalogue");
  assert.equal(item.evidenceLevel, "automated-verified");
  assert.equal(item.demoUrl, "/blueprints/json-workbench/");
  assert.match(item.sourceUrl, /github.com\/yqh-core\/blueprint-atlas/);
  assert.match(item.evidenceNote, /Chromium acceptance suite/);
});

test("Developer Tool Launch Kit is a complete multi-page built package", () => {
  const item = blueprints.find(blueprint => blueprint.id === "devtool-launch-kit");
  assert.ok(item, "Developer Tool Launch Kit should be in the catalogue");
  assert.equal(item.evidenceLevel, "automated-verified");
  assert.equal(item.demoUrl, "/blueprints/devtool-launch-kit/");
  assert.match(item.sourceUrl, /github.com\/yqh-core\/blueprint-atlas/);
  assert.ok(item.features.includes("Monthly/annual sample pricing toggle"));
});

test("Micro-SaaS Marketing Kit is a complete product-led package", () => { const item=blueprints.find(x=>x.id==="micro-saas-marketing-kit"); assert.ok(item); assert.equal(item.evidenceLevel,"automated-verified"); assert.equal(item.demoUrl,"/blueprints/micro-saas-marketing-kit/"); assert.ok(item.features.some(x=>x.includes("pricing"))); });
test("Service & Agency Lead Generation Kit is a complete multi-page service package", () => { const item=blueprints.find(x=>x.id==="service-agency-leadgen-kit"); assert.ok(item); assert.equal(item.evidenceLevel,"automated-verified"); assert.equal(item.demoUrl,"/blueprints/service-agency-leadgen-kit/"); assert.ok(item.features.some(x=>x.includes("case studies"))); });
test("category index matches actual catalog categories", () => {
  assert.equal(categories[0], "All");
  assert.deepEqual(new Set(categories.slice(1)), new Set(blueprints.map(item => item.category)));
});

test("filters combine category and free-text query", () => {
  assert.equal(filterBlueprints(blueprints, { category: "SaaS" }).length, 3);
  assert.equal(filterBlueprints(blueprints, { category: "Services" }).length, 1);
  assert.equal(filterBlueprints(blueprints, { category: "Developer Tools" }).length, 3);
  assert.equal(filterBlueprints(blueprints, { query: "calendar" }).length, 1);
  assert.equal(filterBlueprints(blueprints, { query: "cart", category: "Commerce" })[0].id, "commerce-store");
  assert.equal(filterBlueprints(blueprints, { query: "not-a-real-query" }).length, 0);
});

test("multi-term search uses AND matching across catalogue fields", () => {
  assert.deepEqual(
    filterBlueprints(blueprints, { query: "offline IndexedDB", sort: "relevance" }).map(item => item.id),
    ["fieldnote-pwa"]
  );
  assert.deepEqual(
    filterBlueprints(blueprints, { query: "API SVG", sort: "relevance" }).map(item => item.id),
    ["tracepath-api-lifecycle-explainer"]
  );
  assert.equal(filterBlueprints(blueprints, { query: "offline no-such-feature" }).length, 0);
});

test("quick tags are grounded in package metadata and combine with AND semantics", () => {
  for (const tag of quickTags) {
    assert.ok(blueprints.some(item => item.tags.includes(tag)), `quick tag ${tag} must exist on a real package`);
  }
  assert.equal(filterBlueprints(blueprints, { tags: ["Lead capture"] }).length, 3);
  const combined = filterBlueprints(blueprints, { tags: ["Lead capture", "Booking"] });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, "local-booking");
});

test("evidence filter separates concept specifications from verified packages", () => {
  assert.equal(filterBlueprints(blueprints, { evidence: "automated-verified" }).length, 11);
  assert.equal(filterBlueprints(blueprints, { evidence: "concept" }).length, 4);
  assert.equal(filterBlueprints(blueprints, { evidence: "built" }).length, 0);
  assert.equal(filterBlueprints(blueprints, { evidence: "automated-verified" }).some(item => item.id === "devtool-launch-kit"), true);
  assert.equal(filterBlueprints(blueprints, { evidence: "automated-verified", tags: ["JSON"] })[0].id, "json-workbench");
});

test("sort modes are deterministic", () => {
  assert.equal(filterBlueprints(blueprints, { sort: "featured" })[0].id, "json-workbench");
  assert.equal(filterBlueprints(blueprints, { sort: "alpha" })[0].title, "AI product launch page");
  assert.equal(filterBlueprints(blueprints, { sort: "newest" })[0].id, "fieldnote-pwa");
  assert.equal(filterBlueprints(blueprints, { query: "JSON", sort: "relevance" })[0].id, "json-workbench");
  assert.equal(filterBlueprints(blueprints, { query: "developer tool", sort: "relevance" })[0].id, "devtool-launch-kit");
});

test("blueprint prompt contains business, implementation and acceptance criteria", () => {
  const prompt = buildBlueprintPrompt(blueprints[0]);
  assert.match(prompt, /Product outcome/);
  assert.match(prompt, /Conversion path/);
  assert.match(prompt, /Release requirements/);
  assert.match(prompt, /Do not invent customers/);
  assert.match(prompt, /Definition of done/);
});

test("custom brief applies safe defaults and includes release gates", () => {
  const prompt = buildCustomBrief({ type: "Developer tool", audience: "Developers", goal: "Start a free trial", revenue: "Subscription", style: "Technical", stack: "Vite + TypeScript" });
  assert.match(prompt, /\[Brand name\]/);
  assert.match(prompt, /Recommend the smallest useful feature set/);
  assert.match(prompt, /Clean install and repeatable production build/);
  assert.match(prompt, /Report automated results separately/);
});


test("buyer-intent entry paths use distinct, grounded use-case tags with real catalogue matches", () => {
  const useCases = taxonomyGroups.find(group => group.id === "use-case");
  assert.ok(useCases);
  assert.equal(buyerIntentPaths.length, 6);
  assert.equal(new Set(buyerIntentPaths.map(path => path.id)).size, buyerIntentPaths.length);
  assert.equal(new Set(buyerIntentPaths.map(path => path.tag)).size, buyerIntentPaths.length);
  for (const path of buyerIntentPaths) {
    assert.ok(path.label.trim(), `${path.id}: buyer intent needs a clear label`);
    assert.ok(path.description.length >= 45, `${path.id}: buyer intent needs useful context`);
    assert.ok(useCases.tags.includes(path.tag), `${path.id}: tag must belong to the canonical Use case taxonomy`);
    assert.ok(filterBlueprints(blueprints, { tags: [path.tag] }).length > 0, `${path.id}: every path needs real catalogue matches`);
  }
});

test("buyer-task taxonomy is grouped, grounded and filterable", () => {
  assert.deepEqual(taxonomyGroups.map(group => group.label), ["Type","Use case","Audience","Style","Interaction","Industry","Stack"]);
  for (const group of taxonomyGroups) for (const tag of group.tags) {
    assert.ok(blueprints.some(item => item.tags.includes(tag)), `${group.label} tag ${tag} must be grounded in catalogue metadata`);
  }
  assert.ok(filterBlueprints(blueprints,{tags:["Landing page","Lead generation","Startup founders"]}).some(item=>item.id==="saas-conversion"));
  assert.equal(filterBlueprints(blueprints,{tags:["Developer utility","Inspect JSON"]})[0].id,"json-workbench");
  assert.equal(filterBlueprints(blueprints,{tags:["Agency site","Showcase work","Freelancers"]})[0].id,"service-agency-leadgen-kit");
});

test("Commerce Storefront is a complete runnable ecommerce package",()=>{const item=blueprints.find(x=>x.id==="commerce-store");assert.ok(item);assert.equal(item.evidenceLevel,"automated-verified");assert.equal(item.demoUrl,"/blueprints/commerce-storefront/");assert.ok(item.features.some(x=>x.toLowerCase().includes("shopping-bag")));assert.ok(item.technicalBoundaries.some(x=>x.includes("inventory")));assert.match(item.licenseNote,/no external/i);});

test("Operations Dashboard is a runnable admin console, not a marketing page",()=>{const item=blueprints.find(x=>x.id==="analytics-dashboard");assert.ok(item);assert.equal(item.evidenceLevel,"automated-verified");assert.equal(item.demoUrl,"/blueprints/operations-dashboard/");assert.ok(item.features.some(x=>x.toLowerCase().includes("incident")));assert.ok(item.features.some(x=>x.toLowerCase().includes("csv")));assert.match(item.licenseNote,/no external/i);});

test("Appointment Booking is a complete runnable service-booking flow",()=>{const item=blueprints.find(x=>x.id==="local-booking");assert.ok(item);assert.equal(item.evidenceLevel,"automated-verified");assert.equal(item.demoUrl,"/blueprints/appointment-booking/");assert.ok(item.features.some(x=>x.toLowerCase().includes("time-slot")));assert.ok(item.technicalBoundaries.some(x=>x.includes("calendar")));assert.match(item.licenseNote,/no external/i);});

test("FORMA configurator is a runnable product customisation experience",()=>{const item=blueprints.find(x=>x.id==="forma-modular-desk-configurator");assert.ok(item);assert.equal(item.evidenceLevel,"automated-verified");assert.equal(item.demoUrl,"/blueprints/forma-modular-desk-configurator/");assert.ok(item.features.some(x=>x.toLowerCase().includes("compatibility")));assert.ok(item.features.some(x=>x.toLowerCase().includes("price")));assert.match(item.licenseNote,/no external/i);});

test("Creative Portfolio is a runnable case-study and enquiry experience",()=>{const item=blueprints.find(x=>x.id==="creator-portfolio");assert.ok(item);assert.equal(item.evidenceLevel,"automated-verified");assert.equal(item.demoUrl,"/blueprints/creative-portfolio/");assert.ok(item.features.some(x=>x.toLowerCase().includes("case stud")));assert.ok(item.features.some(x=>x.toLowerCase().includes("enquiry")));assert.match(item.licenseNote,/no external/i);});

test("Tracepath is a runnable interactive explainer with explicit technical boundaries",()=>{const x=blueprints.find(p=>p.id==="tracepath-api-lifecycle-explainer");assert.ok(x);assert.equal(x.evidenceLevel,"automated-verified");assert.equal(x.demoUrl,"/blueprints/tracepath-api-lifecycle-explainer/");assert.ok(x.technicalBoundaries.some(t=>t.includes("not live telemetry")));assert.match(x.licenseStatus,/All rights reserved/i)});


test("industry and implementation-stack facets are grounded and compose with AND filtering", () => {
  const industry = taxonomyGroups.find(group => group.id === "industry");
  const stack = taxonomyGroups.find(group => group.id === "stack");
  assert.ok(industry && stack);
  assert.equal(industry.collapsed, true, "specialised buyer facets should use progressive disclosure");
  assert.equal(stack.collapsed, true, "technical facets should use progressive disclosure");
  for (const group of [industry, stack]) {
    for (const tag of group.tags) {
      assert.ok(blueprints.some(item => item.tags.includes(tag)), `${group.label} facet ${tag} must map to a catalogue record`);
    }
  }
  assert.equal(filterBlueprints(blueprints, { tags: ["Software & SaaS"] }).length, 3);
  assert.equal(filterBlueprints(blueprints, { tags: ["Developer tools & infrastructure"] }).length, 5);
  assert.equal(filterBlueprints(blueprints, { tags: ["Vite"] }).length, 4);
  assert.equal(filterBlueprints(blueprints, { tags: ["SVG"] }).length, 2);
  assert.equal(filterBlueprints(blueprints, { tags: ["Software & SaaS", "Vite"] }).length, 2);
  assert.deepEqual(
    filterBlueprints(blueprints, { tags: ["Software & SaaS", "Vite"] }).map(item => item.id).sort(),
    ["ai-product-waitlist", "saas-conversion"]
  );
  assert.deepEqual(
    filterBlueprints(blueprints, { tags: ["Commerce & retail", "Static HTML & CSS"] }).map(item => item.id).sort(),
    ["commerce-store", "forma-modular-desk-configurator"]
  );
});

test("Fieldnote is an installable offline-first PWA package with a local-only data boundary",()=>{
 const item=blueprints.find(entry=>entry.id==="fieldnote-pwa");
 assert.ok(item);
 assert.equal(item.category,"Mobile App");
 assert.equal(item.evidenceLevel,"automated-verified");
 assert.equal(item.demoUrl,"/blueprints/fieldnote-pwa/");
 assert.equal(item.previewMode,"live-embed");
 assert.ok(item.tags.includes("Installable PWA"));
 assert.ok(item.tags.includes("Work offline"));
 assert.ok(item.features.some(feature=>feature.includes("IndexedDB")));
 assert.ok(item.technicalBoundaries.some(boundary=>boundary.includes("no server API")));
 assert.ok(item.productionHandoff.some(step=>step.includes("conflict handling")));
 assert.match(item.licenseStatus,/All rights reserved/i);
});

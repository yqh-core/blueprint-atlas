import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blueprints } from "../src/catalog.mjs";
import { comparablePackages, buildComparisonMatrix, MAX_COMPARISON_ITEMS } from "../src/comparison.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "compare");
const siteUrl = (process.env.SITE_URL || (process.env.WORKERS_CI ? "https://blueprint-atlas.yqhgry.workers.dev" : "")).replace(/\/+$/, "");
const isPreview = Boolean((process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main") || (process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== "main"));
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const packages = comparablePackages(blueprints);
const defaults = packages.slice(0, MAX_COMPARISON_ITEMS).map(item => item.id);
const manifests = Object.fromEntries(await Promise.all(packages.map(async item => {
  // Catalogue IDs are public route identifiers; resolve package storage from the canonical source URL.
  const packageDirectory = item.sourceUrl ? new URL(item.sourceUrl).pathname.split("/").filter(Boolean).at(-1) : item.id;
  if (!packageDirectory) throw new Error(`Runnable catalogue entry ${item.id} has no package source directory.`);
  const manifestPath = path.join(root, "blueprints", packageDirectory, "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  return [item.id, manifest];
})));
const matrix = buildComparisonMatrix(packages, packages.map(item => item.id), manifests);
const dataObject = {
  packages: packages.map(item => ({
    id: item.id, title: item.title, category: item.category, description: item.description,
    demoUrl: item.demoUrl, buyerFit: item.buyerFit, notFor: item.notFor, stack: item.stack, evidenceLabel: item.evidenceLabel, licenseStatus: item.licenseStatus,
    runtime: item.runtime, prerequisites: item.prerequisites, integrationCostDrivers: item.integrationCostDrivers, productionHandoff: item.productionHandoff, operationalOwnership: item.operationalOwnership,
    dependencies: manifests[item.id]?.dependencies || [], dataHandling: manifests[item.id]?.dataHandling || "Not separately documented in manifest.",
    limitations: manifests[item.id]?.limitations || item.technicalBoundaries || []
  })),
  matrix
};
const data = JSON.stringify(dataObject).replace(/</g, "\\u003c");
const canonical = siteUrl ? '<link rel="canonical" href="' + siteUrl + '/compare/">' : "";
const options = packages.map(item => {
  const checked = defaults.includes(item.id) ? " checked" : "";
  return '<article class="compare-kit-option"><label class="compare-kit-select"><input type="checkbox" data-kit="' + escapeHtml(item.id) + '"' + checked + '><span class="compare-kit-check" aria-hidden="true"></span><span class="compare-kit-copy"><small>' + escapeHtml(item.category) + '</small><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.description) + '</span></span></label><a class="compare-kit-demo" href="' + escapeHtml(item.demoUrl) + '" target="_blank" rel="noopener">Try the runnable demo ↗</a></article>';
}).join("\n");

const script = [
'(async () => {',
'  const response = await fetch("/compare/comparison.json");',
'  if (!response.ok) throw new Error("Could not load comparison data.");',
'  const data = await response.json();',
'  const grid = document.querySelector("#compare-kit-grid");',
'  const count = document.querySelector("#compare-count");',
'  const status = document.querySelector("#compare-selection-status");',
'  const table = document.querySelector("#compare-table");',
'  const tableWrap = document.querySelector("#compare-table-wrap");',
'  const summary = document.querySelector("#compare-summary-grid");',
'  const empty = document.querySelector("#compare-empty");',
'  const differencesOnly = document.querySelector("#compare-differences-only");',
'  const max = 3;',
'  const selectedIds = () => [...grid.querySelectorAll("input[data-kit]:checked")].map(input => input.dataset.kit);',
'  function addCell(parent, tag, text, className) { const node = document.createElement(tag); if (className) node.className = className; node.textContent = text; parent.append(node); return node; }',
'  function renderSummary(chosen) {',
'    summary.replaceChildren();',
'    chosen.forEach(item => {',
'      const card = document.createElement("article"); card.className = "compare-summary-card";',
'      addCell(card, "span", item.category, "compare-column-category"); addCell(card, "h3", item.title);',
'      addCell(card, "p", item.buyerFit || "Buyer fit is not separately documented.");',
'      const delivery = document.createElement("dl"); delivery.className = "compare-delivery-profile";',
'      const addProfile = (label, value) => { const row = document.createElement("div"); addCell(row, "dt", label); addCell(row, "dd", value); delivery.append(row); };',
'      addProfile("Runtime", item.runtime || "Not documented");',
'      addProfile("Package dependencies", item.dependencies.length ? item.dependencies.join(", ") : "None declared in package manifest");',
'      addProfile("Buyer prerequisites", Array.isArray(item.prerequisites) && item.prerequisites.length ? item.prerequisites.join(" ") : "Not documented");',
'      addProfile("Production integration", (Array.isArray(item.productionHandoff) ? item.productionHandoff.length : 0) + " documented handoff tasks");',
'      addProfile("Ongoing ownership", item.operationalOwnership || "Not documented");',
'      addProfile("Evidence status", item.evidenceLabel || "Not documented");',
'      addProfile("Usage rights", item.licenseStatus || "Not documented");',
'      addProfile("Data handling", item.dataHandling);',
'      card.append(delivery);',
'      const handoff = Array.isArray(item.productionHandoff) ? item.productionHandoff : [];',
'      const handoffDetails = document.createElement("details"); handoffDetails.className = "compare-summary-handoff";',
'      const handoffSummary = document.createElement("summary"); handoffSummary.textContent = handoff.length + " production integration tasks"; handoffDetails.append(handoffSummary);',
'      if (handoff.length) { const list = document.createElement("ul"); handoff.forEach(task => addCell(list, "li", task)); handoffDetails.append(list); }',
'      else addCell(handoffDetails, "p", "No separate production handoff tasks are documented.");',
'      card.append(handoffDetails);',
'      const caveat = document.createElement("p"); caveat.className = "compare-summary-caveat";',
'      addCell(caveat, "strong", "Not a fit when"); caveat.append(document.createTextNode(" " + (item.notFor || "No non-fit statement is documented."))); card.append(caveat);',
'      const link = addCell(card, "a", "Open full product details ↗"); link.href = "/blueprint/" + item.id + "/"; summary.append(card);',
'    });',
'  }',
'  function render(message) {',
'    const selected = selectedIds(); count.textContent = String(selected.length);',
'    status.textContent = message || (selected.length < 2 ? "Choose at least two kits to compare." : selected.length === max ? "Three kits selected. Review buyer fit, integration work and rights before choosing." : "Two kits selected. Add one more or compare these.");',
'    empty.hidden = selected.length >= 2; tableWrap.hidden = selected.length < 2; summary.hidden = selected.length < 2;',
'    if (selected.length < 2) { summary.replaceChildren(); table.querySelector("thead").replaceChildren(); table.querySelector("tbody").replaceChildren(); return; }',
'    const chosen = data.packages.filter(item => selected.includes(item.id)); renderSummary(chosen);',
'    const head = document.createElement("tr"); const factor = addCell(head, "th", "Decision factor"); factor.scope = "col";',
'    chosen.forEach(item => { const th = document.createElement("th"); th.scope = "col"; addCell(th, "span", item.category, "compare-column-category"); addCell(th, "strong", item.title); const link = addCell(th, "a", "Open demo ↗"); link.href = item.demoUrl; link.target = "_blank"; link.rel = "noopener"; head.append(th); });',
'    table.querySelector("thead").replaceChildren(head);',
'    const body = document.createDocumentFragment(); let activeGroup = ""; let groupRows = [];',
'    const flushGroup = () => { if (!groupRows.length) return; const heading = document.createElement("tr"); heading.className = "compare-group-row"; const cell = addCell(heading, "th", activeGroup); cell.colSpan = chosen.length + 1; cell.scope = "colgroup"; body.append(heading); groupRows.forEach(row => body.append(row)); groupRows = []; };',
'    data.matrix.forEach(row => {',
'      const values = chosen.map(item => row.values.find(entry => entry.id === item.id)?.value || "Not documented");',
'      const different = new Set(values).size > 1;',
'      if (differencesOnly.checked && !different) return;',
'      if (row.group !== activeGroup) { flushGroup(); activeGroup = row.group; }',
'      const tr = document.createElement("tr"); tr.dataset.dimension = row.id; tr.dataset.different = String(different);',
'      const heading = addCell(tr, "th", row.label); heading.scope = "row";',
'      values.forEach((value, index) => {',
'        const td = document.createElement("td"); td.dataset.product = chosen[index].title;',
'        const lines = value.split("\\n").filter(Boolean);',
'        if (value.length > 260 || lines.length > 4) {',
'          const details = document.createElement("details"); details.className = "compare-cell-details";',
'          const summary = document.createElement("summary"); summary.textContent = lines.slice(0, 2).join(" ").slice(0, 150) + "… Read full detail"; details.append(summary);',
'          lines.forEach(line => addCell(details, "p", line)); td.append(details);',
'        } else lines.forEach(line => addCell(td, "p", line));',
'        tr.append(td);',
'      });',
'      groupRows.push(tr);',
'    });',
'    flushGroup(); table.querySelector("tbody").replaceChildren(body);',
'  }',
'  grid.addEventListener("change", event => { const input = event.target.closest("input[data-kit]"); if (!input) return; if (selectedIds().length > max) { input.checked = false; render("You can compare up to three kits at a time. Remove one selection first."); return; } render(); });',
'  differencesOnly.addEventListener("change", () => render()); render();',
'})().catch(error => { const status = document.querySelector("#compare-selection-status"); if (status) status.textContent = "Comparison data could not be loaded. Reload the page and try again."; console.error(error); });'
].join("\n");

const page = [
'<!doctype html>',
'<html lang="en"><head>',
'<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
'<meta name="theme-color" content="#f4f2ec">',
'<meta name="description" content="Compare runnable Blueprint Atlas kits by buyer fit, technology stack, runtime, deliverables, integration work, evidence and rights.">',
'<meta name="robots" content="' + (isPreview ? "noindex,follow" : "index,follow") + '">',
'<meta property="og:type" content="website"><meta property="og:title" content="Compare runnable kits — Blueprint Atlas">',
'<meta property="og:description" content="Choose a better starting point with a side-by-side buyer and engineering comparison.">',
canonical,
'<title>Compare runnable kits — Blueprint Atlas</title><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css">',
'</head><body class="comparison-page">',
'<a class="skip-link" href="#comparison-main">Skip to comparison</a>',
'<header class="site-header"><div class="header-inner shell">',
'<a class="brand" href="/" aria-label="Blueprint Atlas home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a>',
'<nav class="main-nav" aria-label="Main navigation"><a href="/#library">Blueprint library</a><a href="/compare/" aria-current="page">Compare kits</a><a href="/#agents">For agents</a><a href="/methodology">Methodology</a></nav>',
'<a class="header-cta" href="/#library">Explore blueprints <span aria-hidden="true">↗</span></a></div></header>',
'<main id="comparison-main">',
'<section class="compare-hero shell"><div class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> BUYER DECISION WORKSPACE <span class="eyebrow-line"></span><span class="eyebrow-index">02 / COMPARE</span></div>',
'<h1>Choose the right<br><em>starting point.</em></h1>',
'<p class="compare-lede">Compare ten runnable kits by buyer fit, real demo behaviour, setup requirements, production handoff, ongoing ownership, evidence and usage rights. Start with the job you need to complete—not a popularity score.</p>',
'<div class="compare-trustline"><span>01</span> Evidence-led comparison <span>·</span> No invented ratings, cost estimates or implementation hours</div></section>',
'<section class="compare-workspace shell" aria-labelledby="compare-select-title">',
'<div class="compare-select-head"><div><span class="compare-kicker">STEP 01 / SELECT</span><h2 id="compare-select-title">Choose up to ' + MAX_COMPARISON_ITEMS + ' kits</h2><p>Pick two or three products that could solve the same buyer task.</p></div>',
'<div class="compare-count" aria-live="polite"><strong id="compare-count">' + defaults.length + '</strong><span>/ ' + MAX_COMPARISON_ITEMS + ' selected</span></div></div>',
'<div class="compare-kit-grid" id="compare-kit-grid">' + options + '</div>',
'<p class="compare-selection-status" id="compare-selection-status" role="status" aria-live="polite">Select two or three kits to see the comparison.</p></section>',
'<section class="compare-results shell" aria-labelledby="compare-results-title">',
'<div class="compare-results-head"><div><span class="compare-kicker">STEP 02 / DECIDE</span><h2 id="compare-results-title">Check fit before features</h2><p>Review the buyer each package serves and when it is not the right choice.</p></div><a href="/#library">Back to the library ↗</a></div>',
'<div class="compare-summary-grid" id="compare-summary-grid" hidden></div>',
'<div class="compare-matrix-heading"><div><span class="compare-kicker">ENGINEERING MATRIX</span><h2>What is included—and what remains</h2></div><label class="compare-difference-toggle"><input id="compare-differences-only" type="checkbox"><span>Show differences only</span></label></div>',
'<div class="compare-table-wrap" id="compare-table-wrap" tabindex="0" aria-label="Scrollable product comparison"><table class="compare-table" id="compare-table"><caption class="sr-only">Comparison of selected runnable Blueprint Atlas packages</caption><thead></thead><tbody></tbody></table></div>',
'<div class="compare-empty" id="compare-empty" hidden>Choose at least two kits above to build a useful comparison.</div>',
'<p class="compare-method-note"><strong>Integration effort:</strong> the matrix lists product-specific systems, data and controls that drive production integration, plus concrete handoff tasks; it does not assign hours or dollar costs. Actual effort depends on your existing stack, provider choices, data model, security requirements and delivery scope. An empty dependency list means none are declared by the package—not that every external production service is dependency-free.</p>',
'<p class="compare-method-note"><strong>Ongoing ownership:</strong> the matrix names the operational responsibilities a buyer must assign after adapting a kit; it does not imply that Blueprint Atlas provides a staffed maintenance service or on-call support.</p>\n<p class="compare-method-note"><strong>Rights:</strong> all ten packages currently remain All Rights Reserved. Public demos, source visibility, ZIPs and Registry installation do not grant permission to reuse the source.</p></section>',
'</main>',
'<footer class="site-footer"><div class="shell footer-main"><div><a class="brand brand-footer" href="/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a><p>Original concepts. Clear build briefs. Evidence before claims.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="/#library">Blueprint library</a><a href="/compare/">Compare kits</a></div><div><b>PROJECT</b><a href="/methodology">Build methodology</a><a href="https://github.com/yqh-core/blueprint-atlas" target="_blank" rel="noopener">GitHub repository ↗</a></div></div></div><div class="shell footer-bottom"><span>© 2026 Blueprint Atlas · Independent project</span><span>Comparison is based on documented package scope.</span></div></footer>',
'<script src="/compare/comparison.js" defer></script>',
'</body></html>'
].filter(Boolean).join("\n");

await mkdir(output, { recursive: true });
await writeFile(path.join(output, "index.html"), page, "utf8");
await writeFile(path.join(output, "comparison.js"), script, "utf8");
await writeFile(path.join(output, "comparison.json"), data, "utf8");
console.log("Generated /compare/ with buyer-fit summaries and manifest-backed matrix for " + packages.length + " runnable packages.");

import { mkdir, writeFile } from "node:fs/promises";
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
const matrix = buildComparisonMatrix(packages, packages.map(item => item.id));
const dataObject = { packages: packages.map(({ id, title, category, description, demoUrl }) => ({ id, title, category, description, demoUrl })), matrix };
const data = JSON.stringify(dataObject).replace(/</g, "\\u003c");
const canonical = siteUrl ? '<link rel="canonical" href="' + siteUrl + '/compare/">' : "";
const options = packages.map(item => {
  const checked = defaults.includes(item.id) ? " checked" : "";
  return '<div class="compare-kit-option"><label class="compare-kit-select"><input type="checkbox" data-kit="' + escapeHtml(item.id) + '"' + checked + '><span class="compare-kit-check" aria-hidden="true"></span><span class="compare-kit-copy"><small>' + escapeHtml(item.category) + '</small><strong>' + escapeHtml(item.title) + '</strong><span>' + escapeHtml(item.description) + '</span></span></label><a class="compare-kit-demo" href="' + escapeHtml(item.demoUrl) + '" target="_blank" rel="noopener">Open runnable demo ↗</a></div>';
}).join("\n");

const script = [
'(async () => {',
'  const comparisonDataPath = "/compare/comparison.json";',
'  const response = await fetch(comparisonDataPath)',
'  if (!response.ok) throw new Error("Could not load comparison data.");',
'  const data = await response.json();',
'  const grid = document.querySelector("#compare-kit-grid");',
'  const count = document.querySelector("#compare-count");',
'  const status = document.querySelector("#compare-selection-status");',
'  const table = document.querySelector("#compare-table");',
'  const tableWrap = document.querySelector("#compare-table-wrap");',
'  const empty = document.querySelector("#compare-empty");',
'  const max = ' + MAX_COMPARISON_ITEMS + ';',
'  const selectedIds = () => [...grid.querySelectorAll("input[data-kit]:checked")].map(input => input.dataset.kit);',
'  function addCell(parent, tag, text, className) { const node = document.createElement(tag); if (className) node.className = className; node.textContent = text; parent.append(node); return node; }',
'  function render(message) {',
'    const selected = selectedIds(); count.textContent = String(selected.length);',
'    status.textContent = message || (selected.length < 2 ? "Choose at least two kits to compare." : selected.length === max ? "Three kits selected. The comparison is ready." : "Two kits selected. Add one more or compare these.");',
'    empty.hidden = selected.length >= 2; tableWrap.hidden = selected.length < 2;',
'    if (selected.length < 2) { table.querySelector("thead").replaceChildren(); table.querySelector("tbody").replaceChildren(); return; }',
'    const chosen = data.packages.filter(item => selected.includes(item.id));',
'    const head = document.createElement("tr"); const factor = addCell(head, "th", "Decision factor"); factor.scope = "col";',
'    chosen.forEach(item => { const th = document.createElement("th"); th.scope = "col"; addCell(th, "span", item.category, "compare-column-category"); addCell(th, "strong", item.title); const link = addCell(th, "a", "Open demo ↗"); link.href = item.demoUrl; link.target = "_blank"; link.rel = "noopener"; head.append(th); });',
'    table.querySelector("thead").replaceChildren(head);',
'    const body = document.createDocumentFragment();',
'    data.matrix.forEach(row => { const tr = document.createElement("tr"); const heading = addCell(tr, "th", row.label); heading.scope = "row"; chosen.forEach(item => { const td = document.createElement("td"); const cell = row.values.find(entry => entry.id === item.id); String(cell ? cell.value : "Not documented").split("\\n").filter(Boolean).forEach(line => addCell(td, "p", line)); tr.append(td); }); body.append(tr); });',
'    table.querySelector("tbody").replaceChildren(body);',
'  }',
'  grid.addEventListener("change", event => { const input = event.target.closest("input[data-kit]"); if (!input) return; if (selectedIds().length > max) { input.checked = false; render("You can compare up to three kits at a time. Remove one selection first."); return; } render(); });',
'  render();',
'})().catch(error => { const status = document.querySelector("#compare-selection-status"); if (status) status.textContent = "Comparison data could not be loaded. Reload the page and try again."; console.error(error); });'
].join("\n");

const page = [
'<!doctype html>',
'<html lang="en"><head>',
'<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
'<meta name="theme-color" content="#f4f2ec">',
'<meta name="description" content="Compare runnable Blueprint Atlas kits by buyer fit, technology stack, runtime, deliverables, working capabilities, integration scope, evidence and rights.">',
'<meta name="robots" content="' + (isPreview ? "noindex,follow" : "index,follow") + '">',
'<meta property="og:type" content="website"><meta property="og:title" content="Compare runnable kits — Blueprint Atlas">',
'<meta property="og:description" content="Choose a better starting point with a side-by-side engineering comparison.">',
canonical,
'<title>Compare runnable kits — Blueprint Atlas</title><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css">',
'</head><body class="comparison-page">',
'<a class="skip-link" href="#comparison-main">Skip to comparison</a>',
'<header class="site-header"><div class="header-inner shell">',
'<a class="brand" href="/" aria-label="Blueprint Atlas home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a>',
'<nav class="main-nav" aria-label="Main navigation"><a href="/#library">Blueprint library</a><a href="/compare/" aria-current="page">Compare kits</a><a href="/#agents">For agents</a><a href="/methodology.html">Methodology</a></nav>',
'<a class="header-cta" href="/#library">Explore blueprints <span aria-hidden="true">↗</span></a></div></header>',
'<main id="comparison-main">',
'<section class="compare-hero shell"><div class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> BUYER DECISION WORKSPACE <span class="eyebrow-line"></span><span class="eyebrow-index">02 / COMPARE</span></div>',
'<h1>Choose the right<br><em>starting point.</em></h1>',
'<p class="compare-lede">Compare ' + packages.length + ' runnable kits on what matters before a build: who each serves, how it runs, what is included, which workflows work today and what production integration still requires.</p>',
'<div class="compare-trustline"><span>01</span> Evidence-led comparison <span>·</span> No popularity scores or invented cost estimates</div></section>',
'<section class="compare-workspace shell" aria-labelledby="compare-select-title">',
'<div class="compare-select-head"><div><span class="compare-kicker">STEP 01 / SELECT</span><h2 id="compare-select-title">Pick up to ' + MAX_COMPARISON_ITEMS + ' kits</h2><p>Start with two or three products. You can change the selection at any time.</p></div>',
'<div class="compare-count" aria-live="polite"><strong id="compare-count">' + defaults.length + '</strong><span>/ ' + MAX_COMPARISON_ITEMS + ' selected</span></div></div>',
'<div class="compare-kit-grid" id="compare-kit-grid">' + options + '</div>',
'<p class="compare-selection-status" id="compare-selection-status" role="status" aria-live="polite">Select two or three kits to see the comparison.</p></section>',
'<section class="compare-results shell" aria-labelledby="compare-results-title">',
'<div class="compare-results-head"><div><span class="compare-kicker">STEP 02 / DECIDE</span><h2 id="compare-results-title">Side-by-side comparison</h2><p>Each column reflects the current package documentation and automated evidence.</p></div><a href="/#library">Back to the library ↗</a></div>',
'<div class="compare-table-wrap" id="compare-table-wrap" tabindex="0" aria-label="Scrollable product comparison"><table class="compare-table" id="compare-table"><caption class="sr-only">Comparison of selected runnable Blueprint Atlas packages</caption><thead></thead><tbody></tbody></table></div>',
'<div class="compare-empty" id="compare-empty" hidden>Choose at least two kits above to build a useful comparison.</div>',
'<p class="compare-method-note"><strong>About integration effort:</strong> this comparison lists the configuration variables and production work identified in each package. It does not assign hours or dollar costs because those depend on your existing stack, provider choices, data model and security requirements.</p></section>',
'</main>',
'<footer class="site-footer"><div class="shell footer-main"><div><a class="brand brand-footer" href="/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a><p>Original concepts. Clear build briefs. Evidence before claims.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="/#library">Blueprint library</a><a href="/compare/">Compare kits</a></div><div><b>PROJECT</b><a href="/methodology.html">Build methodology</a><a href="https://github.com/yqh-core/blueprint-atlas" target="_blank" rel="noopener">GitHub repository ↗</a></div></div></div><div class="shell footer-bottom"><span>© 2026 Blueprint Atlas · Independent project</span><span>Comparison is based on documented package scope.</span></div></footer>',
'<script src="/compare/comparison.js" defer></script>',
'</body></html>'
].filter(Boolean).join("\n");

await mkdir(output, { recursive: true });
await writeFile(path.join(output, "index.html"), page, "utf8");
await writeFile(path.join(output, "comparison.js"), script, "utf8");
await writeFile(path.join(output, "comparison.json"), data, "utf8");
console.log("Generated /compare/ with same-origin JavaScript and JSON for " + packages.length + " runnable packages.");

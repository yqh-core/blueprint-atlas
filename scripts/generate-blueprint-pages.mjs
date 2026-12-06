import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blueprints, buildBlueprintPrompt } from "../src/catalog.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "blueprint");
const siteUrl = (process.env.SITE_URL || (process.env.WORKERS_CI ? "https://blueprint.digdevbox.com" : "")).replace(/\/+$/, "");
const isPreview = Boolean((process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main") || (process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== "main"));
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const list = items => (items || []).map(item => `<li>${escapeHtml(item)}</li>`).join("");
const sourceDocs = ["README.md", "PROMPT.md", "DESIGN.md", "manifest.json", "LICENSE.md", "TESTING.md", "CHANGELOG.md"];
const manifestById = Object.fromEntries(await Promise.all(blueprints.filter(item => item.evidenceLevel === "automated-verified").map(async item => {
  // Catalogue route IDs are presentation URLs; package directories are resolved from the canonical source link.
  const packageDirectory = item.sourceUrl ? new URL(item.sourceUrl).pathname.split("/").filter(Boolean).at(-1) : item.id;
  if (!packageDirectory) throw new Error(`Runnable catalogue entry ${item.id} has no package source directory.`);
  const manifestPath = path.join(root, "blueprints", packageDirectory, "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  return [item.id, manifest];
})));

function renderPage(item) {
  const runnable = item.evidenceLevel === "automated-verified";
  const manifest = manifestById[item.id] || null;
  const declaredDependencies = manifest?.dependencies?.length ? manifest.dependencies.join(", ") : "None declared in package manifest";
  const dataHandling = manifest?.dataHandling || "Not separately documented in the package manifest.";
  const promptEvidence = manifest?.evidence?.prompt || null;
  const generationEvidence = manifest?.evidence?.generation || null;
  if (runnable && (!promptEvidence?.sha256 || !generationEvidence?.status)) {
    throw new Error(`${item.id}: package manifest must expose prompt identity and generation provenance.`);
  }
  const status = runnable ? "CI verified" : "Concept brief";
  const description = (item.description || item.goal || item.title).slice(0, 155);
  const canonical = siteUrl ? `<link rel="canonical" href="${siteUrl}/blueprint/${item.id}/">` : "";
  const ogUrl = siteUrl ? `<meta property="og:url" content="${siteUrl}/blueprint/${item.id}/">` : "";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description,
    genre: item.category,
    audience: item.audience,
    inLanguage: "en",
    isAccessibleForFree: true,
    creativeWorkStatus: runnable ? "Published" : "Draft"
  };
  if (siteUrl) structuredData.url = `${siteUrl}/blueprint/${item.id}/`;
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  const preview = item.previewMode === "live-embed" && item.demoUrl
    ? `<figure class="detail-preview-wrap detail-preview-live" id="live-demo"><div class="detail-preview-live-heading"><span>INTERACTIVE DEMO / LIVE PACKAGE</span><a href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener">Open in new tab ↗</a></div><iframe class="detail-preview-live-frame" src="${escapeHtml(item.demoUrl)}" title="Interactive live demo: ${escapeHtml(item.title)}" loading="eager" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" allow="clipboard-read; clipboard-write" referrerpolicy="no-referrer"></iframe><figcaption>Live browser demo · ${escapeHtml(status)}</figcaption></figure>`
    : item.previewAsset
      ? `<figure class="detail-preview-wrap"><picture class="detail-preview-picture">${item.previewMobileAsset ? `<source media="(max-width: 760px)" srcset="${escapeHtml(item.previewMobileAsset)}">` : ""}<img class="detail-preview-image" src="${escapeHtml(item.previewAsset)}" alt="Real browser-captured preview of ${escapeHtml(item.title)}" width="1440" height="1000" fetchpriority="high"></picture><figcaption>${item.previewMobileAsset ? "Responsive desktop and mobile browser captures" : "Real browser-captured product preview"} · ${escapeHtml(status)}</figcaption></figure>`
      : item.previewImage
        ? `<figure class="detail-preview-wrap"><div class="preview-sprite detail-preview preview-captured sprite-${escapeHtml(item.previewPosition)}" role="img" aria-label="Browser-captured preview of ${escapeHtml(item.title)}"></div><figcaption>Browser-captured product preview · ${escapeHtml(status)}</figcaption></figure>`
        : runnable ? `<div class="detail-concept-art detail-runnable-art"><span>RUNNABLE / BROWSER DEMO</span><strong>${escapeHtml(item.title)}</strong><small>Open the interactive demo below to test the workflow</small></div>` : `<div class="detail-concept-art"><span>BA / CONCEPT</span><strong>${escapeHtml(item.title)}</strong><small>Illustrative layout study · not a runnable demo</small></div>`;
  const packageLinks = item.packageFiles && item.sourceUrl
    ? `<ul class="detail-file-list">${item.packageFiles.map(file => `<li><a href="${escapeHtml(item.sourceUrl.replace("/tree/main/", "/blob/main/") + "/" + file)}" target="_blank" rel="noopener">${escapeHtml(file)} <span>↗</span></a></li>`).join("")}</ul>`
    : `<p class="detail-muted">No runnable source package is published for this concept brief.</p>`;
  const demoAction = item.demoUrl
    ? `<a class="detail-button detail-button-primary" href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener">Open live demo <span>↗</span></a>`
    : `<span class="detail-button detail-button-disabled" aria-disabled="true">Demo not available</span>`;
  const sourceAction = item.sourceUrl
    ? `<a class="detail-button detail-button-secondary" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener">Inspect source <span>↗</span></a>`
    : "";
  const mobileActions = item.demoUrl
    ? `<nav class="detail-mobile-actions" aria-label="Quick actions"><a class="detail-button detail-button-primary" href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener">Open demo <span>↗</span></a><a class="detail-button detail-button-secondary" href="#quick-start">Quick start <span>↓</span></a></nav>`
    : "";
  const related = blueprints.filter(other => other.id !== item.id).map(other => {
    const sharedTags = item.tags.filter(tag => other.tags.includes(tag));
    const sameCategory = item.category === other.category;
    const score = sharedTags.length * 4 + (sameCategory ? 2 : 0)
      + (item.evidenceLevel && item.evidenceLevel === other.evidenceLevel ? 1 : 0);
    return { item: other, sharedTags, score, sameCategory };
  }).filter(entry => entry.sharedTags.length > 0 || entry.sameCategory)
    .sort((a, b) => b.score - a.score || a.item.featured - b.item.featured)
    .slice(0, 3);
  const relatedHtml = related.length
    ? `<section class="detail-section" id="related-blueprints"><div class="detail-section-heading"><span>KEEP EXPLORING</span><h2>Related blueprints</h2><p>More starting points connected by shared buyer needs and capabilities.</p></div><div class="detail-related-grid">${related.map(({ item: other, sharedTags }) => `<a href="/blueprint/${escapeHtml(other.id)}/"><strong>${escapeHtml(other.title)}</strong><span>${escapeHtml(other.description)}</span><small>${escapeHtml(sharedTags.slice(0, 2).join(" · ") || other.category)} · ${escapeHtml(other.evidenceLabel || "Concept brief")} ↗</small></a>`).join("")}</div></section>`
    : "";
  const liveDemoHtml = item.demoUrl && item.previewMode !== "live-embed"
    ? `<section class="detail-live-demo shell" id="live-demo"><div class="detail-section-heading"><span>LIVE PRODUCT / INTERACTIVE PREVIEW</span><h2>Try the real workflow</h2><p>This is the runnable package, not a decorative mock-up. Use it here or open the demo in its own tab.</p></div><div class="detail-demo-frame-wrap"><iframe src="${escapeHtml(item.demoUrl)}" title="Interactive live demo: ${escapeHtml(item.title)}" loading="lazy" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="detail-demo-open"><a href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener">Open the demo in a new tab ↗</a></p></section>`
    : "";
  const prompt = buildBlueprintPrompt(item);
  const rights = item.licenseNote || "Review the repository licence before any reuse. Public access does not itself grant copying, modification, deployment, client-delivery or resale rights.";
  const promptEvidenceHtml = runnable
    ? `<section class="detail-section detail-prompt-evidence" id="prompt-evidence" aria-labelledby="prompt-evidence-title">
        <div class="detail-section-heading">
          <span>REPRODUCIBILITY / SOURCE TRACE</span>
          <h2 id="prompt-evidence-title">Prompt identity and build record</h2>
          <p>This SHA-256 fingerprint identifies the exact published <code>PROMPT.md</code> file in the package. It is a file-identity check, not proof that this prompt generated the demo.</p>
        </div>
        <dl class="detail-prompt-evidence-grid">
          <div><dt>PACKAGED PROMPT</dt><dd><code>${escapeHtml(promptEvidence.path)}</code></dd></div>
          <div><dt>GENERATION RECORD</dt><dd data-generation-status="${escapeHtml(generationEvidence.status)}">${generationEvidence.status === "recorded" ? "Recorded" : "Not recorded"}</dd></div>
          <div class="detail-prompt-evidence-hash"><dt>SHA-256 FINGERPRINT</dt><dd><code class="detail-prompt-hash" data-prompt-sha256="${escapeHtml(promptEvidence.sha256)}">${escapeHtml(promptEvidence.sha256)}</code></dd></div>
        </dl>
        <p class="detail-prompt-evidence-note">${escapeHtml(generationEvidence.note)}</p>
      </section>`
    : "";
  const docsHtml = item.packageFiles && item.sourceUrl
    ? packageLinks
    : '<p class="detail-muted">This concept is a planning brief, not a completed source package.</p>';
  const quickStartSteps = item.quickStartSteps || (runnable
    ? ["Open the live demo and test the primary workflow.", "Read the package README and DESIGN.md before adapting it.", "Replace the documented variables with your real brand and product data.", "Run the package checks and review every integration boundary."]
    : ["Use the brief to confirm the audience, goal and conversion path.", "Generate an implementation prompt and review the assumptions.", "Build an original implementation; this concept is not a downloadable product.", "Verify the result on desktop and mobile before release."]);
  const quickStartResults = item.quickStartResults || [];
  if (runnable && quickStartResults.length !== quickStartSteps.length) {
    throw new Error(`${item.id}: quickStartResults must provide one expected result for every quick-start action.`);
  }
  const quickStart = runnable
    ? `<ol class="detail-quick-start">${quickStartSteps.map((step, index) => `<li class="detail-quick-start-step"><span class="detail-quick-start-index">STEP ${String(index + 1).padStart(2, "0")}</span><div><strong>ACTION</strong><p>${escapeHtml(step)}</p><strong>EXPECTED RESULT</strong><p>${escapeHtml(quickStartResults[index])}</p></div></li>`).join("")}</ol>`
    : `<ol>${quickStartSteps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`;
  const quickStartHtml = `<section class="detail-quick-start-shell shell" id="quick-start"><div class="detail-quick-start-heading"><span>GET STARTED / GUIDED FIRST RUN</span><h2>Try it in a few steps</h2><p>Follow the action, then check the expected result before moving on. The notes describe this demo's actual behavior and limits.</p></div>${quickStart}</section>`;
  const walkthroughHtml = item.demoWalkthrough
    ? `<section class="detail-section" id="demo-walkthrough"><div class="detail-section-heading"><span>04 / TRY THE WORKFLOW</span><h2>Walk through the demo</h2></div><ol class="detail-page-map">${item.demoWalkthrough.map((step, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(step)}</strong></li>`).join("")}</ol></section>`
    : "";
  const boundariesHtml = item.technicalBoundaries
    ? `<section class="detail-section" id="technical-boundaries"><div class="detail-section-heading"><span>05 / TECHNICAL BOUNDARIES</span><h2>What is—and is not—included</h2></div><ul class="detail-feature-list">${list(item.technicalBoundaries)}</ul></section>`
    : "";
  const buyerDecisionHtml = item.buyerFit && item.notFor
    ? `<section class="detail-buyer-decision-wrap shell" id="buyer-fit" aria-labelledby="buyer-decision-title"><div class="detail-buyer-decision-heading"><span>BUYER DECISION / FIT CHECK</span><h2 id="buyer-decision-title">Is this the right starting point?</h2><p>Check the intended buyer and the production boundary before investing time in the implementation.</p></div><div class="detail-buyer-decision"><article class="detail-buyer-card is-fit"><span>GOOD FIT</span><p>${escapeHtml(item.buyerFit)}</p></article><article class="detail-buyer-card is-not-fit"><span>NOT THE RIGHT FIT WHEN</span><p>${escapeHtml(item.notFor)}</p></article></div></section>`
    : "";
  const decisionPathHtml = runnable && item.decisionPath
    ? `<section class="detail-decision-path detail-decision-path-${escapeHtml(item.decisionPath.model)}" id="decision-path" data-decision-model="${escapeHtml(item.decisionPath.model)}" aria-labelledby="decision-path-title">
        <div class="detail-decision-path-heading"><span>${escapeHtml(item.decisionPath.eyebrow)}</span><h2 id="decision-path-title">${escapeHtml(item.decisionPath.heading)}</h2><p>${escapeHtml(item.decisionPath.intro)}</p></div>
        <ol class="detail-decision-stages">${item.decisionPath.stages.map((stage,index) => `<li class="detail-decision-stage"><span class="detail-decision-stage-index">CHECK ${String(index+1).padStart(2,"0")}</span><h3>${escapeHtml(stage.title)}</h3><dl><div><dt>BUYER CHECK</dt><dd>${escapeHtml(stage.check)}</dd></div><div><dt>DEMO PROOF</dt><dd>${escapeHtml(stage.demo)}</dd></div><div><dt>PRODUCTION NEED</dt><dd>${escapeHtml(stage.production)}</dd></div></dl></li>`).join("")}</ol>
        <p class="detail-decision-path-note">${escapeHtml(item.decisionPath.note)}</p>
      </section>`
    : "";
  const integrationCostDriversHtml = item.integrationCostDrivers?.length
    ? '<section class="detail-section" id="integration-cost-drivers"><div class="detail-section-heading"><span>BUYER COST DRIVERS / PRODUCTION SCOPE</span><h2>What drives integration effort?</h2><p>These are scope drivers to price against your existing systems—not implementation-hour estimates, vendor quotes or included services.</p></div><ul class="detail-feature-list">' + list(item.integrationCostDrivers) + '</ul></section>'
    : "";
  const productionHandoffHtml = item.productionHandoff?.length
    ? `<section class="detail-section" id="production-handoff"><div class="detail-section-heading"><span>PRODUCTION HANDOFF / INTEGRATION CHECKLIST</span><h2>What needs to happen before launch</h2><p>These are production integration requirements, not features included in this browser demo.</p></div><ol class="detail-handoff-list">${item.productionHandoff.map((step, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><p>${escapeHtml(step)}</p></li>`).join("")}</ol></section>`
    : "";
  const operationalOwnershipHtml = item.operationalOwnership
    ? `<section class="detail-section" id="operational-ownership"><div class="detail-section-heading"><span>ONGOING OPERATIONS / OWNERSHIP</span><h2>Who owns it after launch?</h2><p>Responsibilities for an implementation based on this blueprint—not managed services included in the demo.</p></div><p>${escapeHtml(item.operationalOwnership)}</p></section>`
    : "";
  const troubleshootingHtml = (item.troubleshooting || []).map((entry, index) => `<details><summary>${escapeHtml(["Why is this happening?", "What should I check next?", "What is required before production?"][index] || "Troubleshooting note")}</summary><p>${escapeHtml(entry)}</p></details>`).join("");
  const themeClass = runnable ? `detail-theme-${item.id}` : "";
  const layoutClass = runnable ? `detail-layout-${item.id}` : "";
  const artDirection = item.visual || `${item.category} product system`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f4f2ec">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${isPreview ? "noindex,follow" : runnable ? "index,follow" : "noindex,follow"}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(item.title)} — Blueprint Atlas">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="/assets/og-blueprint-atlas.svg">
  ${ogUrl}
  ${canonical}
  <title>${escapeHtml(item.title)} — Blueprint Atlas</title>
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body class="detail-page ${runnable ? "is-runnable" : "is-concept"}${themeClass ? " " + escapeHtml(themeClass) : ""}${layoutClass ? " " + escapeHtml(layoutClass) : ""}" data-art-direction="${escapeHtml(artDirection)}">
  <a class="skip-link" href="#detail-main">Skip to blueprint details</a>
  <header class="site-header detail-site-header"><div class="header-inner shell">
    <a class="brand" href="/" aria-label="Blueprint Atlas home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a>
    <nav class="main-nav" aria-label="Main navigation"><a href="/#library">Blueprint library</a><a href="/compare/">Compare kits</a><a href="/#agents">For agents</a><a href="/methodology">Methodology</a></nav>
    <a class="header-cta" href="/#library">Explore all blueprints <span aria-hidden="true">↗</span></a>
  </div></header>
  <main id="detail-main">
    <section class="detail-hero shell">
      <div class="detail-breadcrumb"><a href="/#library">Blueprint library</a><span>/</span><span>${escapeHtml(item.category)}</span><span>/</span><span>${escapeHtml(item.title)}</span></div>
      <div class="detail-hero-grid">
        <div class="detail-hero-copy">
          <div class="detail-eyebrow"><span class="detail-status ${runnable ? "is-verified" : "is-concept"}">${escapeHtml(status)}</span><span>BA–${String(blueprints.indexOf(item) + 1).padStart(3, "0")}</span><span>${escapeHtml(item.category)}</span></div>
          <h1>${escapeHtml(item.title)}</h1>
          <p class="detail-lede">${escapeHtml(item.description)}</p>
          <div class="detail-art-direction"><span>VISUAL SYSTEM</span><strong>${escapeHtml(artDirection)}</strong></div>
          <div class="detail-taxonomy">${item.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="detail-primary-goal"><span>PRIMARY OUTCOME</span><strong>${escapeHtml(item.goal)}</strong></div>
          <div class="detail-actions">${demoAction}${sourceAction}<button class="detail-button detail-button-secondary" type="button" data-copy-prompt>Copy build prompt <span>⧉</span></button><button class="detail-button detail-button-text" type="button" data-copy-link>Share page <span>↗</span></button></div>
          <p class="detail-feedback" role="status" aria-live="polite"></p>
        </div>
        <div class="detail-hero-media">${preview}</div>
      </div>
      <div class="detail-facts"><div><span>AUDIENCE</span><strong>${escapeHtml(item.audience)}</strong></div><div><span>TARGET REVENUE MODEL</span><strong>${escapeHtml(item.revenue)}</strong></div><div><span>TECHNICAL FOUNDATION</span><strong>${escapeHtml(item.stack)}</strong></div><div><span>EVIDENCE</span><strong>${escapeHtml(item.evidenceLabel || "Concept specification")}</strong></div></div>
    </section>
    ${buyerDecisionHtml}
    ${decisionPathHtml}
    ${liveDemoHtml}
    ${quickStartHtml}
    <section class="detail-content shell">
      <div class="detail-main-column">
        <section class="detail-section" id="brief"><div class="detail-section-heading"><span>01 / THE BRIEF</span><h2>The job this blueprint solves</h2></div><p>${escapeHtml(item.description)}</p><div class="detail-callout"><span>CONVERSION PATH</span><p>${escapeHtml(item.conversionPath)}</p></div></section>
        <section class="detail-section" id="capabilities"><div class="detail-section-heading"><span>02 / CAPABILITIES</span><h2>${runnable ? "What works in this demo" : "What you will build"}</h2></div><ul class="detail-feature-list">${list(item.features)}</ul></section>
        <section class="detail-section" id="structure"><div class="detail-section-heading"><span>03 / STRUCTURE</span><h2>Page and workflow map</h2></div><ol class="detail-page-map">${(item.sections || []).map((section, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(section)}</strong></li>`).join("")}</ol></section>
        ${walkthroughHtml}
        ${boundariesHtml}
        ${integrationCostDriversHtml}
        ${productionHandoffHtml}
        ${operationalOwnershipHtml}
        <section class="detail-section" id="implementation"><div class="detail-section-heading"><span>IMPLEMENTATION / BUILD REQUIREMENTS</span><h2>Build requirements</h2></div><div class="detail-requirements"><div><span>Suggested stack</span><p>${escapeHtml(item.stack)}</p></div><div><span>Runtime</span><p>${escapeHtml(item.runtime || "Select a maintainable runtime based on the project requirements.")}</p></div><div><span>Visual direction</span><p>${escapeHtml(item.visual)}</p></div><div><span>Prerequisites</span><p>${escapeHtml((item.prerequisites || ["Review the package README and verify the target environment before implementation."]).join(" "))}</p></div><div><span>Declared runtime dependencies</span><p>${runnable ? escapeHtml(declaredDependencies) : "Confirm dependencies when implementing this concept."}</p></div>${runnable ? `<div><span>Data handling</span><p>${escapeHtml(dataHandling)}</p></div><div><span>Manifest schema</span><p>${escapeHtml(manifest?.schemaVersion || "Legacy manifest without explicit schemaVersion")}</p></div>` : ""}</div></section>
        <section class="detail-section" id="build-prompt"><div class="detail-section-heading"><span>BUILD PROMPT / REUSABLE SPECIFICATION</span><h2>Implementation prompt</h2></div><p>The prompt below describes the intended outcome, design direction, required capabilities and release checks. Adapt the variables to your own product before implementation.</p><details class="detail-prompt"><summary>View full implementation prompt <span>＋</span></summary><pre id="implementation-prompt">${escapeHtml(prompt)}</pre><button class="detail-button detail-button-secondary" type="button" data-copy-prompt>Copy full prompt <span>⧉</span></button></details></section>
        ${promptEvidenceHtml}
        <section class="detail-section" id="package-contents"><div class="detail-section-heading"><span>SOURCE FILES / PACKAGE INVENTORY</span><h2>Package contents</h2></div>${docsHtml}</section>
      </div>
      <aside class="detail-sidebar">
        <nav class="detail-toc" aria-label="On this page">
          <span class="detail-side-kicker">ON THIS PAGE</span>
          <div class="detail-toc-links">
            ${item.demoUrl ? '<a href="#live-demo">Live demo</a>' : ""}<a href="#brief">Overview</a>${runnable ? '<a href="#decision-path">Decision path</a>' : ""}${item.buyerFit && item.notFor ? '<a href="#buyer-fit">Buyer fit</a>' : ""}<a href="#capabilities">What works</a><a href="#structure">Page map</a><a href="#demo-walkthrough">Demo walkthrough</a><a href="#technical-boundaries">Technical boundaries</a>${item.integrationCostDrivers?.length ? '<a href="#integration-cost-drivers">Integration cost drivers</a>' : ""}${item.productionHandoff?.length ? '<a href="#production-handoff">Production handoff</a>' : ""}${item.operationalOwnership ? '<a href="#operational-ownership">Ongoing ownership</a>' : ""}<a href="#implementation">Build requirements</a><a href="#quick-start">Quick start</a><a href="#build-prompt">Build prompt</a>${runnable ? '<a href="#prompt-evidence">Prompt provenance</a>' : ""}<a href="#package-contents">Package contents</a><a href="#questions">Questions</a>
          </div>
        </nav>
        <section class="detail-side-card"><span class="detail-side-kicker">QUALITY EVIDENCE</span><h2>${escapeHtml(status)}</h2><p>${escapeHtml(item.evidenceNote || "This entry is a concept specification. No completed build, automated verification or real-user outcome is claimed.")}</p><p class="detail-rights-note">Automated checks do not establish human design review, production deployment or market demand.</p></section>
        <section class="detail-side-card"><span class="detail-side-kicker">RIGHTS & PROVENANCE</span><h2>${escapeHtml(item.licenseStatus || "Rights not specified")}</h2><p>${escapeHtml(rights)}</p><a href="${escapeHtml(item.licenseUrl || "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE")}" target="_blank" rel="noopener">Read the current licence ↗</a></section>
        <section class="detail-side-card"><span class="detail-side-kicker">RISKS TO RESOLVE</span><ul>${list(item.risks)}</ul></section>
        <section class="detail-side-card"><span class="detail-side-kicker">CUSTOMISATION</span><ul>${list(item.variables)}</ul></section>
        <section class="detail-side-card detail-agent-card"><span class="detail-side-kicker">FOR CODING AGENTS</span><h2>Use the Atlas Skill</h2><p>Install the Blueprint Atlas Agent Skill to help a compatible coding agent inspect blueprints, evidence and rights.</p><code>npx skills add https://github.com/yqh-core/blueprint-atlas/tree/main/skills/blueprint-atlas</code><button class="detail-button detail-button-secondary" type="button" data-copy-skill-command>Copy install command <span>⧉</span></button><a href="/#agents">Installation guide ↗</a></section>
      </aside>
    </section>
    <section class="detail-faq shell" id="questions"><div class="detail-section-heading"><span>08 / QUESTIONS</span><h2>Before you start</h2></div>
      <details><summary>Is this a finished, runnable product?</summary><p>${runnable ? "Yes. This package has a runnable demo and its automated verification status is recorded above. Review the limitations before adapting it." : "No. This entry is a concept brief and illustrative layout study. It is not a runnable source package."}</p></details>
      <details><summary>Does automated verification mean real users have tested it?</summary><p>No. Automated browser checks establish only the tested behaviours and environments. They do not prove human review, production operation or real-world adoption.</p></details>
      <details><summary>Can I copy this source into a commercial or client project?</summary><p>${escapeHtml(rights)} The current repository licence governs unless a separate written licence explicitly grants the required rights.</p></details>
      <details><summary>How do I adapt the blueprint?</summary><p>Start with the build prompt, replace the project-specific variables, confirm the runtime and integrations, then run the documented acceptance checks. Do not invent customer proof, backend behaviour or production integrations.</p></details>
      ${runnable ? `<details><summary>Was this demo generated from the published prompt?</summary><p>${generationEvidence?.status === "recorded" ? "A generation record is available above. Review its model/tool, clean-project and manual-change fields before comparing it with another build." : "The exact PROMPT.md file is fingerprinted, but the original model/provider, coding agent, clean-project conditions and manual edits were not recorded. The fingerprint does not prove that the published prompt generated this demo."}</p></details>` : ""}
      ${troubleshootingHtml}
    </section>
    ${relatedHtml}
  </main>
  <footer class="site-footer"><div class="shell footer-main"><div><a class="brand brand-footer" href="/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>blueprint<span class="brand-light">atlas</span></span></a><p>Original concepts. Clear build briefs. Evidence before claims.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="/#library">Blueprint library</a><a href="/#agents">Agent workflow</a></div><div><b>PROJECT</b><a href="/methodology">Build methodology</a><a href="https://github.com/yqh-core/blueprint-atlas" target="_blank" rel="noopener">GitHub repository ↗</a></div></div></div><div class="shell footer-bottom"><span>© 2026 Blueprint Atlas · Independent project</span><span>Original concepts · Evidence before claims</span></div></footer>
  <script>
    const prompt = document.querySelector("#implementation-prompt").textContent;
    const feedback = document.querySelector(".detail-feedback");
    const skillCommand = "npx skills add https://github.com/yqh-core/blueprint-atlas/tree/main/skills/blueprint-atlas";
    async function copyValue(value) {
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
        else {
          const field = document.createElement("textarea");
          field.value = value; field.setAttribute("readonly", ""); field.style.position = "fixed"; field.style.opacity = "0";
          document.body.append(field); field.select();
          const copied = document.execCommand("copy"); field.remove();
          if (!copied) throw new Error("Clipboard unavailable");
        }
        feedback.textContent = "Copied. Ready to use.";
      } catch { feedback.textContent = "Copy was blocked. Select the text and copy it manually."; }
    }
    document.querySelectorAll("[data-copy-prompt]").forEach(button => button.addEventListener("click", () => copyValue(prompt)));
    document.querySelector("[data-copy-skill-command]").addEventListener("click", () => copyValue(skillCommand));
    document.querySelector("[data-copy-link]").addEventListener("click", () => copyValue(window.location.href));
  </script>
  ${mobileActions}
</body>
</html>`;
}


const siteLink = route => siteUrl ? siteUrl + route : route;
const markdownList = (heading, items = []) => items.length
  ? "## " + heading + "\n\n" + items.map(item => "- " + item).join("\n") + "\n\n"
  : "";
function renderMarkdown(item) {
  const runnable = item.evidenceLevel === "automated-verified";
  const status = runnable ? "Automated-verified runnable package" : "Concept brief — not a runnable package";
  const prompt = buildBlueprintPrompt(item);
  let markdown = "# " + item.title + "\n\n> " + status + ". Blueprint Atlas distinguishes automated checks from human review, production deployment and real-user evidence.\n\n";
  markdown += item.description + "\n\n";
  markdown += "## Buyer and outcome\n\n- **Audience:** " + item.audience + "\n- **Primary outcome:** " + item.goal + "\n- **Revenue model:** " + item.revenue + "\n- **Category:** " + item.category + "\n- **Complexity:** " + item.complexity + "\n\n";
  markdown += "## Implementation profile\n\n- **Suggested stack:** " + item.stack + "\n- **Runtime:** " + (item.runtime || "Confirm the runtime during implementation.") + "\n- **Visual direction:** " + item.visual + "\n\n";
  markdown += "## Conversion path\n\n" + item.conversionPath + "\n\n";
  if (runnable) {
    const manifest = manifestById[item.id] || {};
    markdown += "## Runtime and data handling\n\n- **Declared dependencies:** " + (manifest.dependencies?.length ? manifest.dependencies.join(", ") : "None declared in package manifest") + "\n- **Data handling:** " + (manifest.dataHandling || "Not separately documented in the package manifest.") + "\n- **Manifest schema:** " + (manifest.schemaVersion || "Legacy manifest without explicit schemaVersion") + "\n\n";
  }
  if (runnable && item.operationalOwnership) markdown += "## Ongoing operational ownership\n\n" + item.operationalOwnership + "\n\n";
  markdown += markdownList("Capabilities", item.features);
  markdown += markdownList("Page and workflow map", item.sections);
  markdown += markdownList("Quick start", item.quickStartSteps || (runnable ? ["Open the live demo and test the primary workflow.", "Read the package README and DESIGN.md.", "Replace documented variables with real project data.", "Run package checks and review integration boundaries."] : ["Confirm the audience, outcome and conversion path.", "Adapt the brief and implementation prompt.", "Build an original implementation; no runnable package is included.", "Verify desktop, mobile and integration boundaries."]));
  markdown += "## Build prompt\n\nAdapt the following prompt to the project. It is a starting specification, not proof of a completed implementation.\n\n" + prompt.trim().split("\n").map(line => "    " + line).join("\n") + "\n\n";
  markdown += markdownList("Risks and limitations", (item.risks || []).concat(item.technicalBoundaries || []));
  markdown += markdownList("Customisation variables", item.variables);
  markdown += "## Evidence\n\n- **Status:** " + (item.evidenceLabel || "Concept specification") + "\n- **Evidence note:** " + (item.evidenceNote || "Concept specification only; no completed build or real-user outcome is claimed.") + "\n- **Human review:** Not established by automated checks.\n- **Real-user validation:** Not established.\n- **Production deployment:** Not established by this repository record.\n\n";
  markdown += "## Rights\n\n- **Current status:** " + (item.licenseStatus || "Rights not specified") + "\n- " + (item.licenseNote || "Public access does not grant copying, modification, deployment, client-delivery or resale rights.") + "\n- The repository root licence remains All Rights Reserved. Do not reuse source unless a separate written licence explicitly grants the required rights.\n\n";
  markdown += "## Links\n\n- [Blueprint detail page](" + (siteUrl ? siteUrl : "") + "/blueprint/" + item.id + "/)\n";
  if (item.demoUrl) markdown += "- [Runnable demo](" + (siteUrl ? siteUrl : "") + item.demoUrl + ")\n";
  if (item.sourceUrl) markdown += "- [Source repository](" + item.sourceUrl + ")\n";
  if (runnable && item.packageFiles && item.packageFiles.length) {
    const packageRoot = item.sourceUrl.replace("/tree/main/", "/blob/main/");
    markdown += "- [Package manifest](" + packageRoot + "/manifest.json)\n- [Package README](" + packageRoot + "/README.md)\n";
  } else markdown += "- No runnable demo or source package is published for this concept.\n";
  return markdown;
}
const markdownPages = blueprints.map(item => ({ item, content: renderMarkdown(item) }));
const verifiedMarkdown = markdownPages.filter(entry => entry.item.evidenceLevel === "automated-verified");
const conceptMarkdown = markdownPages.filter(entry => entry.item.evidenceLevel !== "automated-verified");
const llmsIndex = [
  "# Blueprint Atlas", "",
  "> Evidence-led website blueprints for AI coding agents. Each entry separates buyer intent, build instructions, evidence and rights.", "",
  "Use these files as the machine-readable entry point. Concept briefs are not runnable products; automated verification is not human review, production deployment or real-user validation.", "",
  "## Start here", "",
  "- [Homepage](" + (siteUrl || "") + "/)",
  "- [Build methodology](" + (siteUrl || "") + "/methodology)",
  "- [Full catalogue context](" + (siteUrl || "") + "/llms-full.txt)",
  "- [Agent Skill source](https://github.com/yqh-core/blueprint-atlas/tree/main/skills/blueprint-atlas/SKILL.md)",
  "- [Package manifest schema](https://github.com/yqh-core/blueprint-atlas/blob/main/schemas/package-manifest.schema.v1.json)", "",
  "## Runnable packages — automated-verified", "",
  verifiedMarkdown.map(entry => "- [" + entry.item.title + "](" + (siteUrl || "") + "/blueprint/" + entry.item.id + ".md) — " + entry.item.description + " [Detail](" + (siteUrl || "") + "/blueprint/" + entry.item.id + "/)").join("\n"), "",
  "## Concept briefs — not runnable", "",
  conceptMarkdown.map(entry => "- [" + entry.item.title + "](" + (siteUrl || "") + "/blueprint/" + entry.item.id + ".md) — " + entry.item.description + " (concept only; no source/demo)").join("\n"), "",
  "## Rights", "",
  "The repository currently retains All Rights Reserved. Public demos, prompts, Markdown exports, registry installation and Agent Skill access do not grant source reuse, commercial deployment, client delivery, redistribution or resale rights. Obtain a separate written licence before reusing package source.", ""
].join("\n");
const llmsFull = "# Blueprint Atlas — Full machine-readable catalogue\n\nGenerated from the canonical catalogue during every build. Use each standalone Markdown endpoint for one entry. Evidence and rights are explicit; never infer that a concept is a runnable kit.\n\n" + markdownPages.map(entry => entry.content).join("\n---\n\n");
await mkdir(output, { recursive: true });
for (const item of blueprints) {
  const directory = path.join(output, item.id);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), renderPage(item), "utf8");
}
for (const entry of markdownPages) await writeFile(path.join(root, "dist", "blueprint", entry.item.id + ".md"), entry.content, "utf8");
await writeFile(path.join(root, "dist", "llms.txt"), llmsIndex, "utf8");
await writeFile(path.join(root, "dist", "llms-full.txt"), llmsFull, "utf8");

if (siteUrl) {
  const canonicalPages = [
    { file: "index.html", url: `${siteUrl}/` },
    { file: "methodology.html", url: `${siteUrl}/methodology` }
  ];
  for (const page of canonicalPages) {
    const target = path.join(root, "dist", page.file);
    let html = await readFile(target, "utf8");
    html = html.replace(/<link rel="canonical"[^>]*>\s*/i, "");
    if (isPreview) html = html.replace(/<meta name="robots"[^>]*>\s*/i, "");
    const tags = `<link rel="canonical" href="${escapeHtml(page.url)}">\n${isPreview ? '<meta name="robots" content="noindex,follow">\n' : ""}`;
    html = html.replace("</head>", `${tags}</head>`);
    await writeFile(target, html, "utf8");
  }

  const publicPaths = [
    "/", "/methodology", "/compare/",
    ...blueprints.filter(item => item.evidenceLevel === "automated-verified").map(item => `/blueprint/${item.id}/`)
  ];
  const urls = publicPaths.map(route => `  <url><loc>${siteUrl}${route}</loc></url>`).join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(path.join(root, "dist", "sitemap.xml"), sitemap, "utf8");
  const robots = isPreview
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`;
  await writeFile(path.join(root, "dist", "robots.txt"), robots, "utf8");
}
console.log(`Generated ${blueprints.length} crawlable blueprint detail routes (${blueprints.filter(item => item.evidenceLevel === "automated-verified").length} verified, ${blueprints.length - blueprints.filter(item => item.evidenceLevel === "automated-verified").length} concept/noindex).`);

import { blueprints, categories, taxonomyGroups, buyerIntentPaths, filterBlueprints, buildBlueprintPrompt, buildProjectArtifacts } from "./catalog.mjs";

const grid = document.querySelector("#blueprint-grid");
const filterRow = document.querySelector("#filter-row");
const tagFilterRow = document.querySelector("#tag-filter-row");
const buyerIntentPathsRow = document.querySelector("#buyer-intent-paths");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const evidenceSelect = document.querySelector("#evidence-select");
const resultsCount = document.querySelector("#results-count");
const resultsStatus = document.querySelector("#results-status");
const clearSearchButton = document.querySelector("#clear-search");
const clearFiltersInline = document.querySelector("#clear-filters-inline");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#blueprint-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
let activeCategory = "All";
let activeTags = new Set();
let toastTimer;

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const helper = document.createElement("textarea");
      helper.value = value;
      helper.setAttribute("readonly", "");
      helper.className = "clipboard-helper";
      document.body.append(helper);
      helper.select();
      const copied = document.execCommand("copy");
      helper.remove();
      if (!copied) throw new Error("Clipboard unavailable");
    }
    showToast("Copied. Ready for your coding agent.");
    return true;
  } catch {
    showToast("Copy was blocked by the browser. Select the text and copy it manually.");
    return false;
  }
}

function previewMarkup(type) {
  const shared = `<div class="preview-mini-head"><i></i><i></i><i></i></div>`;
  const line = (extra = "") => `<div class="p-line ${extra}"></div>`;
  const box = extra => `<div class="p-box ${extra || ""}"></div>`;
  const variants = {
    commerce: `<div class="preview-body"><div class="shop-img"></div><div class="shop-info">${line("dark")}${line()}${line()}${line("accent")}</div></div>`,
    portfolio: `<div class="preview-body">${line("dark")}${line()}<div class="p-row">${box()}${box()}${box()}</div></div>`,
    dashboard: `<div class="preview-body">${line()}${box()}${box()}${box()}<div class="chart"></div></div>`,
    docs: `<div class="preview-body"><div class="docs-side">${line()}${line()}${line()}${line()}</div><div class="docs-main">${line("dark")}${line()}${line()}${box()}</div></div>`,
    tool: `<div class="preview-body">${line("dark")}${line()}${line("accent")}<div class="p-row">${box()}${box()}</div></div>`,
    local: `<div class="preview-body">${line("dark")}${line()}${line("accent")}<div class="p-row">${box()}${box("accent")}</div></div>`,
    ai: `<div class="preview-body">${line("dark")}${line()}<div class="p-row">${box()}${box()}</div></div>`,
    saas: `<div class="preview-body">${line("dark")}${line()}${line("accent")}<div class="p-row">${box()}${box("accent")}</div></div>`,
    json: `<div class="preview-body json-preview"><div class="json-mini-toolbar"><i></i><i></i><i></i><b>JSON</b></div><div class="json-mini-panes"><div>${line("dark")}${line()}${line()}${line()}</div><div>${line("accent")}${line()}${line()}${line()}</div></div></div>`,
    micro: `<div class="preview-body micro-preview"><div class="micro-preview-head">${line("dark")}${line("accent")}</div><div class="micro-preview-grid"><div>${box("accent")}${line()}${line()}</div><div>${box()}${line("dark")}${line()}</div></div></div>`,
    agency: `<div class="preview-body agency-preview"><div class="agency-preview-hero">${line("dark")}${line("accent")}</div><div class="agency-preview-grid">${box("accent")}${box()}${box()}</div></div>`,
    devtool: `<div class="preview-body devtool-preview"><div class="devtool-preview-top">${line("accent")}${line()}</div><div class="devtool-preview-grid"><div>${line("dark")}${line()}${line()}</div><div class="devtool-preview-terminal">${line("accent")}${line()}${line()}</div></div></div>`
  };
  return `<div class="preview preview-${type}"><div class="preview-topline"><span>CONCEPT / LAYOUT STUDY</span><span>BA–0${blueprints.findIndex(item => item.preview === type) + 1}</span></div><div class="preview-mini">${shared}${variants[type] || variants.saas}</div></div>`;
}

function renderCardPreview(item) {
  if (item.previewMode === "live-embed" && item.demoUrl) {
    return `<div class="preview preview-live preview-interactive">
      <div class="preview-topline"><span>INTERACTIVE DEMO / LIVE PACKAGE</span><a class="preview-demo-open" href="${escapeHTML(item.demoUrl)}" target="_blank" rel="noopener">OPEN ↗</a></div>
      <iframe class="preview-demo-frame" src="${escapeHTML(item.demoUrl)}" title="Interactive preview: ${escapeHTML(item.title)}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" allow="clipboard-read; clipboard-write" referrerpolicy="no-referrer"></iframe>
    </div>`;
  }
  if (item.previewAsset) {
    const mobileSource = item.previewMobileAsset
      ? `<source media="(max-width: 760px)" srcset="${escapeHTML(item.previewMobileAsset)}">`
      : "";
    const capture = `<picture class="preview-capture-picture">${mobileSource}<img class="preview-asset" src="${escapeHTML(item.previewAsset)}" alt="Real browser-captured product preview of ${escapeHTML(item.title)}" width="1440" height="1000" loading="lazy" decoding="async"></picture>`;
    return `<div class="preview preview-live preview-captured">
      <div class="preview-topline"><span>${item.previewMobileAsset ? "BROWSER CAPTURE / DESKTOP + MOBILE" : "BROWSER CAPTURE / PRODUCT SCREEN"}</span><span>↗</span></div>
      ${capture}
    </div>`;
  }
  if (item.previewImage) {
    return `<div class="preview preview-live preview-captured">
      <div class="preview-topline"><span>BROWSER CAPTURE / PRODUCT SCREEN</span><span>↗</span></div>
      <div class="preview-sprite sprite-${escapeHTML(item.previewPosition)}" role="img" aria-label="Browser-captured product screenshot of ${escapeHTML(item.title)}"></div>
    </div>`;
  }
  return previewMarkup(item.preview);
}

function renderBuyerIntentPaths() {
  buyerIntentPathsRow.innerHTML = buyerIntentPaths.map((path, index) => {
    const count = filterBlueprints(blueprints, { tags: [path.tag] }).length;
    const active = activeTags.has(path.tag);
    return `<button class="buyer-intent-card${active ? " active" : ""}" type="button"
      data-intent-tag="${escapeHTML(path.tag)}" data-match-count="${count}"
      aria-pressed="${active}" ${count === 0 ? "disabled" : ""}>
      <span class="buyer-intent-index">${String(index + 1).padStart(2, "0")}</span>
      <strong>${escapeHTML(path.label)}</strong>
      <span class="buyer-intent-description">${escapeHTML(path.description)}</span>
      <span class="buyer-intent-meta"><small>${count} matching ${count === 1 ? "blueprint" : "blueprints"}</small><b aria-hidden="true">↗</b></span>
    </button>`;
  }).join("");
}

function renderFilters() {
  const baseFilters = {
    query: searchInput.value,
    category: activeCategory,
    sort: sortSelect.value,
    evidence: evidenceSelect.value,
    tags: [...activeTags]
  };
  filterRow.innerHTML = categories.map(category => {
    const matches = filterBlueprints(blueprints, { ...baseFilters, category: "All" });
    const count = category === "All" ? matches.length : matches.filter(item => item.category === category).length;
    const active = activeCategory === category;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-category="${escapeHTML(category)}" aria-pressed="${active}" ${count === 0 && !active ? "disabled" : ""}>${category === "All" ? "All patterns" : escapeHTML(category)} <span>${String(count).padStart(2, "0")}</span></button>`;
  }).join("");

  tagFilterRow.innerHTML = taxonomyGroups.map(group => {
    const chips = group.tags.map(tag => {
      const active = activeTags.has(tag);
      const withoutCurrent = [...activeTags].filter(value => value !== tag);
      const matches = filterBlueprints(blueprints, { ...baseFilters, tags: withoutCurrent });
      const count = matches.filter(item => item.tags.includes(tag)).length;
      return `<button class="tag-filter${active ? " active" : ""}" type="button" data-tag="${escapeHTML(tag)}" aria-pressed="${active}" ${count === 0 && !active ? "disabled" : ""}>${escapeHTML(tag)} <small>${count}</small></button>`;
    }).join("");
    const selectedCount = group.tags.filter(tag => activeTags.has(tag)).length;
    const options = `<div class="taxonomy-group-options" id="taxonomy-${group.id}-options">${chips}</div>`;
    if (group.collapsed) {
      return `<details class="taxonomy-group taxonomy-group-advanced" data-taxonomy-group="${group.id}" ${selectedCount ? "open" : ""}>
        <summary class="taxonomy-group-summary" aria-controls="taxonomy-${group.id}-options">
          <span class="taxonomy-group-heading"><strong id="taxonomy-${group.id}">${escapeHTML(group.label)}</strong><small>${escapeHTML(group.hint)}</small></span>
          <span class="taxonomy-group-state">${selectedCount ? `${selectedCount} selected` : `${group.tags.length} filters`}</span>
        </summary>
        ${options}
      </details>`;
    }
    return `<section class="taxonomy-group" data-taxonomy-group="${group.id}" aria-labelledby="taxonomy-${group.id}">
      <div class="taxonomy-group-heading"><strong id="taxonomy-${group.id}">${escapeHTML(group.label)}</strong><span>${escapeHTML(group.hint)}</span></div>
      ${options}
    </section>`;
  }).join("") + (activeTags.size ? '<div class="taxonomy-footer"><span>Multiple selections use AND matching.</span><button class="tag-filter-clear" type="button" data-clear-tags>Clear selected tags</button></div>' : '<div class="taxonomy-footer"><span>Combine tags to narrow the library. Each selected tag must match.</span></div>');

  const activeFilterCount = Number(activeCategory !== "All") + activeTags.size + Number(evidenceSelect.value !== "All") + Number(Boolean(searchInput.value.trim()));
  clearFiltersInline.hidden = activeFilterCount === 0;
  clearFiltersInline.textContent = activeFilterCount ? `Clear all (${activeFilterCount})` : "Clear all";
  clearSearchButton.hidden = !searchInput.value.trim();
  renderBuyerIntentPaths();
}

function renderCards() {
  const items = filterBlueprints(blueprints, {
    query: searchInput.value,
    category: activeCategory,
    sort: sortSelect.value,
    tags: [...activeTags],
    evidence: evidenceSelect.value
  });
  resultsCount.textContent = `Showing ${items.length} of ${blueprints.length} blueprints`;
  const conceptCount = items.filter(item => !item.evidenceLevel || item.evidenceLevel === "concept").length;
  const verifiedCount = items.filter(item => item.evidenceLevel === "automated-verified").length;
  resultsStatus.textContent = `${conceptCount} concepts · ${verifiedCount} CI-verified`;
  grid.innerHTML = items.map(item => {
    const audience = item.audience.length > 92
      ? `${item.audience.slice(0, 89).trimEnd()}…`
      : item.audience;
    const demoAction = item.demoUrl
      ? `<a class="card-demo-action" href="${escapeHTML(item.demoUrl)}" aria-label="Try live demo for ${escapeHTML(item.title)}">Try demo <span aria-hidden="true">↗</span></a>`
      : '<span class="card-concept-action">Concept brief</span>';
    const stackLabel = item.stack.split(/[·;]/, 1)[0].trim();
    const stackHeading = item.evidenceLevel === "automated-verified" ? "BUILD BASE" : "PROPOSED STACK";
    return `
    <article class="blueprint-card" data-blueprint-card="${escapeHTML(item.id)}">
      ${renderCardPreview(item)}
      <div class="card-content">
        <div class="card-meta"><span>${escapeHTML(item.category)} · ${escapeHTML(item.complexity)}</span><span class="card-evidence${item.evidenceLevel === "automated-verified" ? " is-verified" : ""}">${escapeHTML(item.evidenceLabel || "Concept")}</span><span class="card-number">BA–${String(blueprints.indexOf(item) + 1).padStart(3, "0")}</span></div>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-buyer-context" aria-label="Buyer fit and primary outcome">
          <div class="card-context-row"><span>BEST FOR</span><p>${escapeHTML(audience)}</p></div>
          <div class="card-context-row"><span>OUTCOME</span><p>${escapeHTML(item.goal)}</p></div>
        </div>
        <div class="card-build-base"><span>${stackHeading}</span><strong title="${escapeHTML(item.stack)}">${escapeHTML(stackLabel)}</strong></div>
        <div class="card-footer">
          <div class="card-tags">${item.tags.slice(0, 2).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
          <div class="card-actions">
            ${demoAction}
            <button class="card-open" type="button" data-open-blueprint="${escapeHTML(item.id)}" aria-label="View details for ${escapeHTML(item.title)}">Details <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");
  emptyState.hidden = items.length > 0;
  grid.hidden = items.length === 0;
}

function renderLibrary() {
  renderFilters();
  renderCards();
}

function list(items) {
  return `<ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

function openBlueprint(id) {
  const item = blueprints.find(blueprint => blueprint.id === id);
  if (!item) return;
  const prompt = buildBlueprintPrompt(item);
  dialogContent.innerHTML = `
    <div class="dialog-head">
      <div class="dialog-head-top"><span>${escapeHTML(item.category)} / ${escapeHTML(item.complexity)} COMPLEXITY</span><button class="dialog-close" type="button" data-close-dialog aria-label="Close details">×</button></div>
      <h2 id="dialog-title">${escapeHTML(item.title)}</h2>
      <p>${escapeHTML(item.description)}</p>
    </div>
    <div class="dialog-body">
      ${item.previewMode === "live-embed" && item.demoUrl ? `<figure class="dialog-preview dialog-live-preview"><div class="dialog-preview-topline">INTERACTIVE DEMO / LIVE PACKAGE</div><iframe class="dialog-live-preview-frame" src="${escapeHTML(item.demoUrl)}" title="Interactive preview: ${escapeHTML(item.title)}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" allow="clipboard-read; clipboard-write" referrerpolicy="no-referrer"></iframe><figcaption>Live interactive package preview · use the full demo for detailed work</figcaption></figure>` : item.previewAsset ? `<figure class="dialog-preview"><img class="preview-asset dialog-preview-asset" src="${escapeHTML(item.previewAsset)}" alt="${escapeHTML(item.title)} real browser-captured demo" width="1440" height="1000" loading="lazy" decoding="async"></figure>` : item.previewImage ? `<figure class="dialog-preview"><div class="preview-sprite dialog-sprite sprite-${escapeHTML(item.previewPosition)}" role="img" aria-label="${escapeHTML(item.title)} browser-captured demo"></div></figure>` : ""}
      <div class="dialog-stats">
        <div class="dialog-stat"><span>Primary goal</span><b>${escapeHTML(item.goal)}</b></div>
        <div class="dialog-stat"><span>Revenue model</span><b>${escapeHTML(item.revenue)}</b></div>
        <div class="dialog-stat"><span>Suggested stack</span><b>${escapeHTML(item.stack)}</b></div>
      </div>
      <div class="dialog-note"><strong>Evidence:</strong> ${escapeHTML(item.evidenceNote || "Concept specification with illustrative preview only. No completed build or real-user outcome is claimed.")}</div>
      ${item.packageFiles ? `<section class="dialog-package"><div><span class="dialog-kicker">SOURCE PACKAGE</span><h3>Everything needed to continue the build</h3><p>${escapeHTML(item.runtime)}</p><p class="dialog-rights"><strong>${escapeHTML(item.licenseStatus || "Rights not specified")}</strong><br>${escapeHTML(item.licenseNote || "Review the package and repository licences before reuse.")} <a href="${escapeHTML(item.licenseUrl || "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE")}" target="_blank" rel="noopener">Read repository licence ↗</a></p></div><ul>${item.packageFiles.map(file => `<li><a href="${escapeHTML(item.sourceUrl.replace("/tree/main/", "/blob/main/") + "/" + file)}" target="_blank" rel="noopener">${escapeHTML(file)}</a></li>`).join("")}</ul></section>` : ""}
      <div class="dialog-columns">
        <div>
          <section class="dialog-block"><h3>Who it serves</h3><p>${escapeHTML(item.audience)}</p></section>
          <section class="dialog-block"><h3>Conversion path</h3><p>${escapeHTML(item.conversionPath)}</p></section>
          <section class="dialog-block"><h3>Page map</h3>${list(item.sections)}</section>
        </div>
        <div>
          <section class="dialog-block"><h3>Core capabilities</h3>${list(item.features)}</section>
          <section class="dialog-block"><h3>Risks to resolve</h3>${list(item.risks)}</section>
          <section class="dialog-block"><h3>Customisation variables</h3>${list(item.variables)}</section>
        </div>
      </div>
      <div class="dialog-actions"><span>${escapeHTML(item.evidenceLabel || "Concept")} · ${escapeHTML(item.licenseStatus || "Review rights before use.")}</span><div class="dialog-action-buttons">${item.demoUrl ? `<a class="button button-primary" href="${escapeHTML(item.demoUrl)}" target="_blank" rel="noopener">Open live demo <span>↗</span></a>` : ""}${item.sourceUrl ? `<a class="button button-quiet" href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener">Source package <span>↗</span></a>` : ""}<button class="button button-quiet" type="button" data-copy-blueprint="${escapeHTML(item.id)}">Copy implementation prompt <span>⧉</span></button><button class="button button-quiet" type="button" data-share-blueprint="${escapeHTML(item.id)}">Share blueprint <span>↗</span></button><a class="button button-quiet" href="/blueprint/${escapeHTML(item.id)}/">Full blueprint page <span>↗</span></a></div></div>
    </div>`;
  dialog.showModal();
}

buyerIntentPathsRow.addEventListener("click", event => {
  const button = event.target.closest("[data-intent-tag]");
  if (!button) return;
  activeCategory = "All";
  activeTags = new Set([button.dataset.intentTag]);
  searchInput.value = "";
  sortSelect.value = "relevance";
  evidenceSelect.value = "All";
  renderLibrary();
  document.querySelector(".results-line").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});
document.querySelector("#browse-all-intents").addEventListener("click", () => {
  clearFilters();
  document.querySelector("#library-toolbar").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

filterRow.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderLibrary();
});
tagFilterRow.addEventListener("click", event => {
  const clearButton = event.target.closest("[data-clear-tags]");
  if (clearButton) activeTags.clear();
  else {
    const button = event.target.closest("[data-tag]");
    if (!button) return;
    const tag = button.dataset.tag;
    if (activeTags.has(tag)) activeTags.delete(tag);
    else activeTags.add(tag);
  }
  renderLibrary();
});
searchInput.addEventListener("input", renderLibrary);
sortSelect.addEventListener("change", renderCards);
evidenceSelect.addEventListener("change", renderLibrary);
function clearFilters() {
  activeCategory = "All";
  activeTags.clear();
  searchInput.value = "";
  sortSelect.value = "relevance";
  evidenceSelect.value = "All";
  renderLibrary();
}
document.querySelector("#clear-filters").addEventListener("click", clearFilters);
clearFiltersInline.addEventListener("click", clearFilters);
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  renderLibrary();
  searchInput.focus();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-open-blueprint]");
  if (button) {
    openBlueprint(button.dataset.openBlueprint);
    return;
  }
  const card = event.target.closest("[data-blueprint-card]");
  if (card && !event.target.closest("a, button, input, select, textarea, [contenteditable='true']")) {
    openBlueprint(card.dataset.blueprintCard);
  }
});
dialog.addEventListener("click", event => {
  if (event.target === dialog || event.target.closest("[data-close-dialog]")) dialog.close();
  const copyButton = event.target.closest("[data-copy-blueprint]");
  if (copyButton) {
    const item = blueprints.find(blueprint => blueprint.id === copyButton.dataset.copyBlueprint);
    if (item) copyText(buildBlueprintPrompt(item));
  }
  const shareButton = event.target.closest("[data-share-blueprint]");
  if (shareButton) {
    const url = new URL(window.location.href);
    url.searchParams.set("blueprint", shareButton.dataset.shareBlueprint);
    copyText(url.toString());
  }
});

let currentBuildPack = null;
let activeArtifactKey = null;

function syncActiveArtifact() {
  if (!currentBuildPack || !activeArtifactKey) return;
  currentBuildPack[activeArtifactKey].content = document.querySelector("#generated-prompt").value;
}

function renderBuildArtifact(key) {
  syncActiveArtifact();
  const artifact = currentBuildPack?.[key];
  if (!artifact) return;
  activeArtifactKey = key;
  document.querySelector("#artifact-title").textContent = artifact.title;
  document.querySelector("#artifact-summary").textContent = artifact.summary;
  document.querySelector("#generated-prompt").value = artifact.content;
  document.querySelector("#generated-prompt").setAttribute("aria-label", `Generated ${artifact.title}`);
  document.querySelectorAll("[data-artifact-tab]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.artifactTab === key));
  });
}

function serializeBuildPack() {
  if (!currentBuildPack) return "";
  syncActiveArtifact();
  return Object.values(currentBuildPack).map(artifact => artifact.content).join("\n\n---\n\n");
}

document.querySelector("#brief-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  currentBuildPack = buildProjectArtifacts(data);
  activeArtifactKey = null;
  renderBuildArtifact("brief");
  document.querySelector("#prompt-output").hidden = false;
  document.querySelector("#output-status").textContent = "Five artifacts generated locally. Review assumptions; no AI service or external API was called.";
  document.querySelector("#prompt-output").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});
document.querySelector("#artifact-tabs").addEventListener("click", event => {
  const button = event.target.closest("[data-artifact-tab]");
  if (button) renderBuildArtifact(button.dataset.artifactTab);
});
document.querySelector("#copy-generated").addEventListener("click", () => {
  const artifact = currentBuildPack?.[activeArtifactKey];
  if (artifact) copyText(document.querySelector("#generated-prompt").value);
});
document.querySelector("#copy-all-generated").addEventListener("click", () => copyText(serializeBuildPack()));
document.querySelector("#agents [data-copy-command]").addEventListener("click", () => copyText("npx skills add https://github.com/yqh-core/blueprint-atlas/tree/main/skills/blueprint-atlas"));
document.querySelector("#close-output").addEventListener("click", () => { document.querySelector("#prompt-output").hidden = true; });
document.querySelector("#prompt-output").addEventListener("click", event => {
  if (event.target.closest("#download-generated")) downloadBuildPack();
});

function downloadBuildPack() {
  const content = serializeBuildPack();
  if (!content) return;
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "blueprint-atlas-build-pack.md";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const mobileToggle = document.querySelector(".mobile-nav-toggle");
const mobileNav = document.querySelector(".mobile-nav");
mobileToggle.addEventListener("click", () => {
  const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
  mobileToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileNav.hidden = isOpen;
  mobileToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
});
mobileNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    mobileNav.hidden = true;
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.addEventListener("keydown", event => {
  if (dialog.open) return;
  const target = event.target instanceof HTMLElement ? event.target : document.activeElement;
  const editing = target.isContentEditable || Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
  const commandK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
  if (commandK) {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (event.key === "/" && !editing && !event.altKey && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});

renderLibrary();
const sharedBlueprint = new URLSearchParams(window.location.search).get("blueprint");
if (sharedBlueprint && blueprints.some(item => item.id === sharedBlueprint)) openBlueprint(sharedBlueprint);

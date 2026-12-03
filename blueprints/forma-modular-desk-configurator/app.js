const core = window.ConfiguratorCore;
if (!core) throw new Error("Configurator core did not load.");
const $ = id => document.getElementById(id);
const STORAGE_KEY = "blueprint-atlas:forma-configurator:v1";
let selection = core.cloneSelection();
let saved = loadSaved();
function loadSaved() { try { const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(parsed) ? parsed.slice(0, 2) : []; } catch { return []; } }
function persistSaved() { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { setNotice("This browser could not save local variants. Export the configuration to keep a copy.", "warning"); } }
function readControls() {
  selection = core.cloneSelection({ material: $("material").value, width: $("width").value, depth: $("depth").value, frameType: $("frame-type").value, frameFinish: $("frame-finish").value,
    accessories: { cableTray: $("accessory-cable-tray").checked, monitorArm: $("accessory-monitor-arm").checked, drawer: $("accessory-drawer").checked } });
}
function writeControls() {
  $("material").value = selection.material; $("width").value = String(selection.width); $("depth").value = String(selection.depth);
  $("frame-type").value = selection.frameType; $("frame-finish").value = selection.frameFinish;
  $("accessory-cable-tray").checked = selection.accessories.cableTray; $("accessory-monitor-arm").checked = selection.accessories.monitorArm; $("accessory-drawer").checked = selection.accessories.drawer;
}
function setNotice(message, tone = "info") { const notice = $("action-notice"); notice.textContent = message; notice.dataset.tone = tone; }
function renderOptionRules() {
  const availability = core.getOptionAvailability(selection);
  for (const option of $("frame-type").options) {
    const rule = availability.frameType.find(item => item.id === option.value);
    if (rule) { option.disabled = rule.disabled; option.title = rule.reason; }
  }
  for (const id of ["cableTray", "monitorArm", "drawer"]) {
    const input = $("accessory-" + id.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase()));
    const rule = availability.accessories[id]; input.disabled = rule.disabled && !input.checked;
    input.closest(".accessory-option").querySelector(".rule-note").textContent = rule.reason;
  }
}
function renderPreview() {
  const material = core.OPTIONS.material.find(item => item.id === selection.material), finish = core.OPTIONS.frameFinish.find(item => item.id === selection.frameFinish);
  $("tabletop-surface").setAttribute("fill", material.color); $("tabletop-edge").setAttribute("fill", material.id === "recycled-laminate" ? "#a9a49a" : "#8b674b");
  const halfWidth = 240 * (selection.width / 140), halfDepth = 92 * (selection.depth / 70);
  const left = 380 - halfWidth, right = 380 + halfWidth, top = 190 - halfDepth, bottom = 190 + halfDepth;
  $("tabletop-surface").setAttribute("d", "M" + left + " 190 L380 " + top + " L" + right + " 190 L380 " + bottom + " Z");
  $("tabletop-edge").setAttribute("d", "M" + left + " 198 L380 " + (top + 9) + " L" + right + " 198 L380 " + (bottom + 9) + " Z");
  $("frame-left").setAttribute("d", "M" + (380 - halfWidth * .62) + " 242 L" + (380 - halfWidth * .62) + " 390 M" + (380 - halfWidth * .46) + " 255 L" + (380 - halfWidth * .46) + " 390");
  $("frame-right").setAttribute("d", "M" + (380 + halfWidth * .62) + " 242 L" + (380 + halfWidth * .62) + " 390 M" + (380 + halfWidth * .46) + " 255 L" + (380 + halfWidth * .46) + " 390");
  $("frame-crossbar").setAttribute("d", "M" + (380 - halfWidth * .54) + " 330 L" + (380 + halfWidth * .54) + " 330");
  for (const id of ["frame-left", "frame-right", "frame-crossbar"]) $(id).setAttribute("stroke", finish.color);
  $("frame-left").setAttribute("stroke-width", selection.frameType === "reinforced" ? "17" : "13");
  $("frame-right").setAttribute("stroke-width", selection.frameType === "reinforced" ? "17" : "13");
  $("height-control").style.display = selection.frameType === "height-adjustable" ? "block" : "none";
  $("monitor-arm-visual").style.display = selection.accessories.monitorArm ? "block" : "none";
  $("cable-tray-visual").style.display = selection.accessories.cableTray ? "block" : "none";
  $("drawer-visual").style.display = selection.accessories.drawer ? "block" : "none";
  $("preview-material").textContent = material.label; $("preview-dimensions").textContent = selection.width + " × " + selection.depth + " cm";
  $("preview-frame").textContent = core.OPTIONS.frameType.find(item => item.id === selection.frameType).label;
  $("preview-finish").textContent = finish.label; $("preview-width-label").textContent = selection.width + " cm"; $("preview-depth-label").textContent = selection.depth + " cm";
  $("configuration-reference").textContent = core.validateConfiguration(selection).valid ? core.buildConfiguration(selection).reference : "REVIEW REQUIRED";
}
function renderValidation(validation) {
  const panel = $("validation"); panel.replaceChildren();
  const heading = document.createElement("strong"); heading.textContent = validation.valid ? "Configuration checks passed" : "One or more choices need attention"; panel.append(heading);
  if (validation.valid) { const detail = document.createElement("p"); detail.textContent = "All selected options are compatible in this sample catalogue."; panel.append(detail); panel.dataset.state = "valid"; }
  else { const list = document.createElement("ul"); for (const error of validation.errors) { const li = document.createElement("li"); li.textContent = error.message; list.append(li); } panel.append(list); panel.dataset.state = "invalid"; }
}
function renderPrice(validation) {
  const lines = $("price-lines"); lines.replaceChildren();
  if (!validation.valid) { $("price-total").textContent = "Resolve choices"; $("price-note").textContent = "A total is shown only for a valid configuration."; return; }
  const price = core.calculatePrice(selection);
  for (const line of price.lines) { const row = document.createElement("div"); row.className = "price-line"; const label = document.createElement("span"); label.textContent = line.label; const amount = document.createElement("strong"); amount.textContent = core.formatPrice(line.amountMinor, price.currency); row.append(label, amount); lines.append(row); }
  $("price-total").textContent = core.formatPrice(price.totalMinor, price.currency); $("price-note").textContent = "Illustrative demo price · not a quote";
}
function renderSaved() {
  const list = $("saved-configurations"); list.replaceChildren();
  if (!saved.length) { const empty = document.createElement("p"); empty.className = "empty-state"; empty.textContent = "Your saved variants will appear here. They stay on this device."; list.append(empty); }
  saved.forEach((snapshot, index) => {
    const card = document.createElement("article"); card.className = "saved-card";
    const title = document.createElement("strong"); title.textContent = "Variant " + (index + 1);
    const description = document.createElement("p"); description.textContent = snapshot.selection.width + " × " + snapshot.selection.depth + " cm · " + snapshot.selection.material + " · " + core.formatPrice(snapshot.price.totalMinor);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "text-button"; remove.textContent = "Remove"; remove.setAttribute("aria-label", "Remove saved variant " + (index + 1));
    remove.addEventListener("click", () => { saved.splice(index, 1); persistSaved(); render(); });
    card.append(title, description, remove); list.append(card);
  });
  $("save-config").disabled = !core.validateConfiguration(selection).valid || saved.length >= 2;
  $("save-config").textContent = saved.length >= 2 ? "Two variants saved" : "Save this variant";
}
function renderComparison() {
  const table = $("comparison-table"); table.replaceChildren();
  if (saved.length < 2) { $("comparison-empty").hidden = false; table.hidden = true; return; }
  $("comparison-empty").hidden = true; table.hidden = false;
  const header = document.createElement("tr");
  for (const value of ["Specification", "Variant 1", "Variant 2", "Difference"]) { const th = document.createElement("th"); th.scope = "col"; th.textContent = value; header.append(th); }
  const thead = document.createElement("thead"); thead.append(header); const tbody = document.createElement("tbody");
  for (const row of core.compareConfigurations(saved[0], saved[1])) {
    const tr = document.createElement("tr"); const values = [row.label, String(row.left), String(row.right), row.different ? "Different" : "Same"];
    for (const value of values) { const td = document.createElement("td"); td.textContent = value; tr.append(td); }
    if (row.different) tr.dataset.different = "true"; tbody.append(tr);
  }
  table.append(thead, tbody);
}
function render() {
  renderOptionRules(); renderPreview(); const validation = core.validateConfiguration(selection);
  renderValidation(validation); renderPrice(validation); renderSaved(); renderComparison();
}
function currentSnapshot() { return core.buildConfiguration(selection); }
function downloadFile(filename, contents, type) {
  const blob = new Blob([contents], { type }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; document.body.append(anchor); anchor.click(); anchor.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
for (const id of ["material", "width", "depth", "frame-type", "frame-finish", "accessory-cable-tray", "accessory-monitor-arm", "accessory-drawer"]) {
  $(id).addEventListener("change", () => { readControls(); render(); setNotice("Configuration updated. Review compatibility and price before saving."); });
}
$("save-config").addEventListener("click", () => { if (saved.length >= 2) return; try { saved.push(currentSnapshot()); persistSaved(); render(); setNotice("Variant saved on this device only.", "success"); } catch (error) { setNotice(error.message, "warning"); } });
$("reset-config").addEventListener("click", () => { selection = core.cloneSelection(); writeControls(); render(); setNotice("Default configuration restored. Saved variants were kept."); });
$("export-json").addEventListener("click", () => { try { const snapshot = currentSnapshot(); downloadFile(snapshot.reference.toLowerCase() + ".json", JSON.stringify(snapshot, null, 2) + "\n", "application/json"); setNotice("Versioned configuration JSON exported.", "success"); } catch (error) { setNotice(error.message, "warning"); } });
$("export-summary").addEventListener("click", () => {
  try {
    const snapshot = currentSnapshot();
    const lines = ["FORMA MODULAR DESK — CONFIGURATION SUMMARY","Reference: " + snapshot.reference,"Catalogue revision: " + snapshot.catalogRevision,"Tabletop: " + snapshot.selection.material,"Dimensions: " + snapshot.selection.width + " × " + snapshot.selection.depth + " cm","Frame: " + snapshot.selection.frameType + " / " + snapshot.selection.frameFinish,"Accessories: " + core.OPTIONS.accessories.filter(item => snapshot.selection.accessories[item.id]).map(item => item.label).join(", "),"Indicative total: " + core.formatPrice(snapshot.price.totalMinor),"","Illustrative demo only. This export is not an order, quote or stock reservation."];
    downloadFile(snapshot.reference.toLowerCase() + "-summary.txt", lines.join("\n"), "text/plain"); setNotice("Human-readable specification exported.", "success");
  } catch (error) { setNotice(error.message, "warning"); }
});
$("copy-json").addEventListener("click", async () => { try { const snapshot = currentSnapshot(); await navigator.clipboard.writeText(JSON.stringify(snapshot, null, 2)); setNotice("Configuration JSON copied.", "success"); } catch { setNotice("Clipboard access is unavailable. Use the JSON export instead.", "warning"); } });
writeControls(); render();

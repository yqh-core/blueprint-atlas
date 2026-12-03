export const PRODUCT_ID = "forma-modular-desk-configurator";
export const CATALOG_REVISION = "2026-12-04.1";
export const DEFAULT_SELECTION = Object.freeze({
  material: "oak", width: 120, depth: 60, frameType: "standard", frameFinish: "matte-black",
  accessories: Object.freeze({ cableTray: false, monitorArm: false, drawer: false })
});
export const OPTIONS = Object.freeze({
  material: [
    { id: "oak", label: "Solid oak", priceMinor: 45000, color: "#c69a6d" },
    { id: "walnut", label: "American walnut", priceMinor: 56000, color: "#6b4939" },
    { id: "recycled-laminate", label: "Recycled laminate", priceMinor: 32000, color: "#c9c5bc" }
  ],
  width: [{ id: 120, label: "120 cm", priceDeltaMinor: 0 }, { id: 140, label: "140 cm", priceDeltaMinor: 8000 }, { id: 160, label: "160 cm", priceDeltaMinor: 16000 }],
  depth: [{ id: 60, label: "60 cm", priceDeltaMinor: 0 }, { id: 70, label: "70 cm", priceDeltaMinor: 5000 }, { id: 80, label: "80 cm", priceDeltaMinor: 10000 }],
  frameType: [{ id: "standard", label: "Standard fixed", priceDeltaMinor: 0 }, { id: "reinforced", label: "Reinforced", priceDeltaMinor: 12000 }, { id: "height-adjustable", label: "Height adjustable", priceDeltaMinor: 26000 }],
  frameFinish: [{ id: "matte-black", label: "Matte black", color: "#252a2e" }, { id: "graphite", label: "Graphite", color: "#686c6c" }, { id: "soft-white", label: "Soft white", color: "#e4e0d8" }],
  accessories: [{ id: "cableTray", label: "Under-desk cable tray", priceMinor: 3500 }, { id: "monitorArm", label: "Single monitor arm", priceMinor: 6500 }, { id: "drawer", label: "Slim storage drawer", priceMinor: 7500 }]
});
const findOption = (group, id) => OPTIONS[group].find(option => option.id === id);
export function cloneSelection(selection = DEFAULT_SELECTION) {
  return { material: selection.material, width: Number(selection.width), depth: Number(selection.depth), frameType: selection.frameType, frameFinish: selection.frameFinish,
    accessories: { cableTray: Boolean(selection.accessories?.cableTray), monitorArm: Boolean(selection.accessories?.monitorArm), drawer: Boolean(selection.accessories?.drawer) } };
}
export function validateConfiguration(selection) {
  const value = cloneSelection(selection), errors = [];
  if (!findOption("material", value.material)) errors.push({ code: "unknown-material", message: "Choose a supported tabletop material." });
  if (!findOption("width", value.width)) errors.push({ code: "unknown-width", message: "Choose a supported tabletop width." });
  if (!findOption("depth", value.depth)) errors.push({ code: "unknown-depth", message: "Choose a supported tabletop depth." });
  if (!findOption("frameType", value.frameType)) errors.push({ code: "unknown-frame", message: "Choose a supported frame type." });
  if (!findOption("frameFinish", value.frameFinish)) errors.push({ code: "unknown-frame-finish", message: "Choose a supported frame finish." });
  if (value.width === 160 && value.frameType === "standard") errors.push({ code: "wide-top-needs-reinforced-frame", message: "A 160 cm tabletop requires a reinforced or height-adjustable frame." });
  if (value.accessories.monitorArm && value.width < 140) errors.push({ code: "monitor-arm-needs-width", message: "The monitor arm requires a tabletop at least 140 cm wide." });
  if (value.accessories.drawer && value.depth < 70) errors.push({ code: "drawer-needs-depth", message: "The storage drawer requires a tabletop at least 70 cm deep." });
  return { valid: errors.length === 0, errors };
}
export function getOptionAvailability(selection) {
  const value = cloneSelection(selection);
  return {
    frameType: OPTIONS.frameType.map(option => ({ ...option, disabled: value.width === 160 && option.id === "standard", reason: value.width === 160 && option.id === "standard" ? "A 160 cm top needs a reinforced or height-adjustable frame." : "" })),
    accessories: {
      cableTray: { disabled: false, reason: "" },
      monitorArm: { disabled: value.width < 140, reason: value.width < 140 ? "Choose a top at least 140 cm wide." : "" },
      drawer: { disabled: value.depth < 70, reason: value.depth < 70 ? "Choose a top at least 70 cm deep." : "" }
    }
  };
}
export function calculatePrice(selection) {
  const value = cloneSelection(selection), validation = validateConfiguration(value);
  if (!validation.valid) throw new Error(validation.errors.map(error => error.message).join(" "));
  const material = findOption("material", value.material), width = findOption("width", value.width), depth = findOption("depth", value.depth), frame = findOption("frameType", value.frameType);
  const lines = [
    { key: "material", label: material.label + " tabletop", amountMinor: material.priceMinor },
    { key: "width", label: "Width · " + width.label, amountMinor: width.priceDeltaMinor },
    { key: "depth", label: "Depth · " + depth.label, amountMinor: depth.priceDeltaMinor },
    { key: "frame", label: frame.label + " frame", amountMinor: frame.priceDeltaMinor }
  ];
  for (const accessory of OPTIONS.accessories) if (value.accessories[accessory.id]) lines.push({ key: accessory.id, label: accessory.label, amountMinor: accessory.priceMinor });
  const totalMinor = lines.reduce((sum, line) => sum + line.amountMinor, 0);
  if (!Number.isSafeInteger(totalMinor) || lines.some(line => !Number.isSafeInteger(line.amountMinor) || line.amountMinor < 0)) throw new Error("Price calculation exceeded safe integer bounds.");
  return { currency: "USD", lines, totalMinor };
}
export function buildConfiguration(selection) {
  const value = cloneSelection(selection), validation = validateConfiguration(value);
  if (!validation.valid) throw new Error(validation.errors.map(error => error.message).join(" "));
  const price = calculatePrice(value), materialCode = value.material === "recycled-laminate" ? "LAM" : value.material === "walnut" ? "WAL" : "OAK";
  const frameCode = value.frameType === "height-adjustable" ? "HA" : value.frameType === "reinforced" ? "RF" : "ST";
  const finishCode = value.frameFinish === "matte-black" ? "MB" : value.frameFinish === "graphite" ? "GR" : "SW";
  const accessoryCode = [value.accessories.cableTray ? "CT" : "", value.accessories.monitorArm ? "MA" : "", value.accessories.drawer ? "DR" : ""].filter(Boolean).join("") || "BASE";
  return { schemaVersion: "1.0.0", catalogRevision: CATALOG_REVISION, productId: PRODUCT_ID, reference: "FORMA-" + value.width + "-" + value.depth + "-" + materialCode + "-" + frameCode + "-" + finishCode + "-" + accessoryCode, selection: value, price };
}
export function compareConfigurations(first, second) {
  const fields = [
    ["material", "Tabletop material", first.selection.material, second.selection.material],
    ["width", "Width", first.selection.width + " cm", second.selection.width + " cm"],
    ["depth", "Depth", first.selection.depth + " cm", second.selection.depth + " cm"],
    ["frameType", "Frame", first.selection.frameType, second.selection.frameType],
    ["frameFinish", "Frame finish", first.selection.frameFinish, second.selection.frameFinish],
    ["cableTray", "Cable tray", first.selection.accessories.cableTray, second.selection.accessories.cableTray],
    ["monitorArm", "Monitor arm", first.selection.accessories.monitorArm, second.selection.accessories.monitorArm],
    ["drawer", "Storage drawer", first.selection.accessories.drawer, second.selection.accessories.drawer],
    ["price", "Indicative total", first.price.totalMinor, second.price.totalMinor]
  ];
  return fields.map(([key, label, left, right]) => ({ key, label, left, right, different: left !== right }));
}
export function formatPrice(amountMinor, currency = "USD") {
  if (!Number.isSafeInteger(amountMinor)) throw new TypeError("Price must be an integer minor-unit amount.");
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amountMinor / 100);
}
if (typeof window !== "undefined") window.ConfiguratorCore = { PRODUCT_ID, CATALOG_REVISION, DEFAULT_SELECTION, OPTIONS, cloneSelection, validateConfiguration, getOptionAvailability, calculatePrice, buildConfiguration, compareConfigurations, formatPrice };

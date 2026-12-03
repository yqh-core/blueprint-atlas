import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_SELECTION, buildConfiguration, calculatePrice, compareConfigurations, formatPrice, getOptionAvailability, validateConfiguration } from "../blueprints/forma-modular-desk-configurator/core.js";

test("default desk configuration is valid and has an integer-minor-unit total", () => {
  const validation = validateConfiguration(DEFAULT_SELECTION);
  assert.equal(validation.valid, true);
  const price = calculatePrice(DEFAULT_SELECTION);
  assert.equal(price.currency, "USD");
  assert.equal(price.totalMinor, 45000);
  assert.ok(Number.isSafeInteger(price.totalMinor));
  assert.equal(price.lines.reduce((sum, line) => sum + line.amountMinor, 0), price.totalMinor);
});

test("160 cm top requires a reinforced or height-adjustable frame", () => {
  const wide = { ...DEFAULT_SELECTION, width: 160 };
  assert.equal(validateConfiguration(wide).valid, false);
  assert.equal(validateConfiguration(wide).errors[0].code, "wide-top-needs-reinforced-frame");
  assert.equal(getOptionAvailability(wide).frameType.find(option => option.id === "standard").disabled, true);
  const valid = { ...wide, frameType: "reinforced" };
  assert.equal(validateConfiguration(valid).valid, true);
  assert.equal(calculatePrice(valid).totalMinor, 73000);
});

test("monitor arm requires 140 cm width and drawer requires 70 cm depth", () => {
  const monitor = { ...DEFAULT_SELECTION, accessories: { ...DEFAULT_SELECTION.accessories, monitorArm: true } };
  assert.equal(validateConfiguration(monitor).errors[0].code, "monitor-arm-needs-width");
  assert.equal(getOptionAvailability(monitor).accessories.monitorArm.disabled, true);
  assert.equal(validateConfiguration({ ...monitor, width: 140 }).valid, true);
  const drawer = { ...DEFAULT_SELECTION, accessories: { ...DEFAULT_SELECTION.accessories, drawer: true } };
  assert.equal(validateConfiguration(drawer).errors[0].code, "drawer-needs-depth");
  assert.equal(getOptionAvailability(drawer).accessories.drawer.disabled, true);
  assert.equal(validateConfiguration({ ...drawer, depth: 70 }).valid, true);
});

test("price engine produces deterministic itemised totals with integer arithmetic", () => {
  const selection = { material: "walnut", width: 140, depth: 80, frameType: "height-adjustable", frameFinish: "graphite", accessories: { cableTray: true, monitorArm: true, drawer: true } };
  const price = calculatePrice(selection);
  assert.equal(price.totalMinor, 56000 + 8000 + 10000 + 26000 + 3500 + 6500 + 7500);
  assert.ok(price.lines.every(line => Number.isSafeInteger(line.amountMinor)));
  assert.equal(price.lines.reduce((sum, line) => sum + line.amountMinor, 0), price.totalMinor);
  assert.equal(formatPrice(price.totalMinor), "$1,175.00");
});

test("configuration snapshot is versioned, deterministic and exportable", () => {
  const first = buildConfiguration(DEFAULT_SELECTION);
  const second = buildConfiguration(DEFAULT_SELECTION);
  assert.deepEqual(first, second);
  assert.equal(first.schemaVersion, "1.0.0");
  assert.equal(first.productId, "forma-modular-desk-configurator");
  assert.equal(JSON.parse(JSON.stringify(first)).price.totalMinor, 45000);
  assert.match(first.reference, /^FORMA-120-60-OAK-ST-MB-BASE$/);
});

test("configuration comparison identifies meaningful differences", () => {
  const first = buildConfiguration(DEFAULT_SELECTION);
  const second = buildConfiguration({ ...DEFAULT_SELECTION, material: "walnut", width: 140, frameType: "reinforced" });
  const differences = compareConfigurations(first, second).filter(row => row.different);
  assert.deepEqual(differences.map(row => row.key), ["material", "width", "frameType", "price"]);
});

test("unknown options are invalid and cannot be priced", () => {
  const invalid = { ...DEFAULT_SELECTION, material: "unlisted-material" };
  assert.equal(validateConfiguration(invalid).valid, false);
  assert.throws(() => calculatePrice(invalid), /supported tabletop material/);
});

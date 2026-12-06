import test from "node:test";
import assert from "node:assert/strict";
import { blueprints } from "../src/catalog.mjs";
import { comparablePackages, buildComparisonMatrix, MAX_COMPARISON_ITEMS } from "../src/comparison.mjs";

const sampleManifests = Object.fromEntries(blueprints.filter(item => item.evidenceLevel === "automated-verified").map(item => [item.id, {
  dependencies: [],
  dataHandling: "Local browser state only",
  limitations: ["No production backend"],
  commercial: { commercialLicense: "not granted" }
}]));

test("comparison includes only runnable packages with a demo and source", () => {
  const packages = comparablePackages(blueprints);
  assert.equal(packages.length, 11);
  assert.ok(packages.every(item => item.demoUrl && item.sourceUrl && item.evidenceLevel === "automated-verified"));
});

test("comparison matrix groups buyer, setup, deliverables, integration, evidence and rights", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, [packages[0].id, packages[1].id], sampleManifests);
  assert.deepEqual([...new Set(matrix.map(row => row.group))], [
    "Buyer decision", "Build requirements", "Included package", "Production integration", "Evidence and rights"
  ]);
  assert.equal(matrix.length, 18);
  assert.ok(matrix.every(row => row.values.length === 2));
  assert.ok(matrix.find(row => row.id === "rights").values.every(cell => /All rights reserved/i.test(cell.value)));
  assert.ok(matrix.find(row => row.id === "dependencies").values.every(cell => /None declared in package manifest/.test(cell.value)));
  assert.ok(matrix.find(row => row.id === "data-handling").values.every(cell => /Local browser state only/.test(cell.value)));
  assert.ok(matrix.find(row => row.id === "operational-ownership").values.every(cell => cell.value.length >= 120));
});

test("comparison matrix can represent all eleven packages while the UI caps selection at three", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, packages.map(item => item.id), sampleManifests);
  assert.ok(matrix.every(row => row.values.length === 11));
  assert.equal(MAX_COMPARISON_ITEMS, 3);
});

test("comparison ignores unknown package identifiers and missing manifest fields", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, [packages[0].id, "not-a-real-kit"]);
  assert.ok(matrix.every(row => row.values.length === 1));
  assert.equal(matrix.find(row => row.id === "dependencies").values[0].value, "Not documented");
});

test("comparison preserves actual production handoff rather than inventing time or cost", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, [packages[0].id, packages[1].id]);
  assert.ok(matrix.find(row => row.id === "integration").values.every(cell => cell.value.length > 20));
  assert.ok(matrix.find(row => row.id === "integration-cost-drivers").values.every(cell => cell.value.length > 50));
  assert.ok(!matrix.some(row => /hours|\$\d/.test(row.values.map(cell => cell.value).join(" "))));
});


test("comparison difference filtering handles no, partial and all-difference states", () => {
  const countDifferences = (rows, selected) => rows.filter(row => new Set(selected.map(id => row.values.find(value => value.id === id)?.value ?? "Not documented")).size > 1).length;
  const rows = [
    { values: [{ id: "a", value: "same" }, { id: "b", value: "same" }] },
    { values: [{ id: "a", value: "left" }, { id: "b", value: "right" }] },
    { values: [{ id: "a", value: "one" }, { id: "b", value: "two" }] }
  ];
  assert.equal(countDifferences(rows, ["a", "b"]), 2);
  assert.equal(countDifferences(rows, ["a", "a"]), 0);
  assert.equal(countDifferences(rows.map(row => ({ values: row.values.map(value => ({ ...value, value: value.id })) })), ["a", "b"]), 3);
});

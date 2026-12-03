import test from "node:test";
import assert from "node:assert/strict";
import { blueprints } from "../src/catalog.mjs";
import { comparablePackages, buildComparisonMatrix, MAX_COMPARISON_ITEMS } from "../src/comparison.mjs";

test("comparison includes only runnable packages with a demo and source", () => {
  const packages = comparablePackages(blueprints);
  assert.equal(packages.length, 8);
  assert.ok(packages.every(item => item.demoUrl && item.sourceUrl && item.evidenceLevel === "automated-verified"));
});

test("comparison matrix covers buyer, engineering, integration, evidence and rights", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, [packages[0].id, packages[1].id]);
  assert.deepEqual(matrix.map(row => row.id), ["buyer-fit", "stack", "runtime", "deliverables", "capabilities", "integration", "boundaries", "evidence", "rights"]);
  assert.ok(matrix.every(row => row.values.length === 2));
  assert.ok(matrix.find(row => row.id === "rights").values.every(cell => /All rights reserved/i.test(cell.value)));
});

test("comparison matrix can represent all eight packages while the UI caps selection at three", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, packages.map(item => item.id));
  assert.ok(matrix.every(row => row.values.length === 8));
  assert.equal(MAX_COMPARISON_ITEMS, 3);
});

test("comparison ignores unknown package identifiers", () => {
  const packages = comparablePackages(blueprints);
  const matrix = buildComparisonMatrix(packages, [packages[0].id, "not-a-real-kit"]);
  assert.ok(matrix.every(row => row.values.length === 1));
});

import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();

test("all runnable package prompt fingerprints match exact PROMPT.md bytes", async () => {
  const dirs = (await readdir(path.join(ROOT, "blueprints"), { withFileTypes: true }))
    .filter(entry => entry.isDirectory());
  assert.equal(dirs.length, 11);
  for (const dir of dirs) {
    const root = path.join(ROOT, "blueprints", dir.name);
    const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
    const bytes = await readFile(path.join(root, "PROMPT.md"));
    const actual = createHash("sha256").update(bytes).digest("hex");
    assert.equal(manifest.evidence.prompt.sha256, actual, dir.name);
    assert.equal(manifest.evidence.prompt.path, "PROMPT.md", dir.name);
    assert.equal(manifest.evidence.prompt.hashAlgorithm, "SHA-256", dir.name);
  }
});

test("unrecorded generation provenance cannot imply clean-project or model validation", async () => {
  const dirs = (await readdir(path.join(ROOT, "blueprints"), { withFileTypes: true }))
    .filter(entry => entry.isDirectory());
  for (const dir of dirs) {
    const manifest = JSON.parse(await readFile(path.join(ROOT, "blueprints", dir.name, "manifest.json"), "utf8"));
    const generation = manifest.evidence.generation;
    assert.equal(generation.status, "not-recorded", dir.name);
    assert.equal(generation.method, "not-recorded", dir.name);
    assert.equal(generation.freshProject, "not-recorded", dir.name);
    assert.equal(generation.model, "not-recorded", dir.name);
    assert.equal(generation.agentTool, "not-recorded", dir.name);
    assert.equal(generation.manualChangesStatus, "not-recorded", dir.name);
    assert.match(generation.note, /does not prove/i, dir.name);
  }
});

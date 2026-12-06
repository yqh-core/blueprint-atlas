import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const packageRoot = path.join(root, "blueprints");
const packageDirs = (await readdir(packageRoot, { withFileTypes: true }))
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)
  .sort();

let verified = 0;
for (const id of packageDirs) {
  const directory = path.join(packageRoot, id);
  const manifest = JSON.parse(await readFile(path.join(directory, "manifest.json"), "utf8"));
  const prompt = manifest.evidence?.prompt;
  const generation = manifest.evidence?.generation;

  assert.equal(prompt?.path, "PROMPT.md", `${id}: prompt evidence must reference the packaged PROMPT.md`);
  assert.equal(prompt?.hashAlgorithm, "SHA-256", `${id}: prompt fingerprint must use SHA-256`);
  assert.match(prompt?.sha256 || "", /^[a-f0-9]{64}$/, `${id}: prompt fingerprint must be a lowercase SHA-256 digest`);
  assert.equal(prompt?.role, "published-build-brief", `${id}: prompt role must be explicit`);

  const promptBytes = await readFile(path.join(directory, prompt.path));
  const actualHash = createHash("sha256").update(promptBytes).digest("hex");
  assert.equal(prompt.sha256, actualHash, `${id}: PROMPT.md bytes do not match the manifest SHA-256`);

  assert.ok(generation && ["not-recorded", "recorded"].includes(generation.status), `${id}: generation record status is missing`);
  assert.ok(["not-recorded", "AI-assisted", "manual", "hybrid"].includes(generation.method), `${id}: generation method is invalid`);
  assert.ok(["not-recorded", "yes", "no"].includes(generation.freshProject), `${id}: clean-project state is invalid`);
  assert.ok(["not-recorded", "none-declared", "recorded"].includes(generation.manualChangesStatus), `${id}: manual-change state is invalid`);
  assert.ok(typeof generation.note === "string" && generation.note.length >= 40, `${id}: generation evidence note is missing`);

  if (generation.status === "not-recorded") {
    for (const field of ["method", "freshProject", "modelProvider", "model", "modelVersion", "agentTool", "agentToolVersion", "manualChangesStatus"]) {
      assert.equal(generation[field], "not-recorded", `${id}: ${field} must remain explicitly unrecorded`);
    }
    assert.match(generation.note, /does not prove/i, `${id}: missing limitation against inferring prompt-to-demo causation`);
  } else {
    for (const field of ["method", "freshProject", "modelProvider", "model", "modelVersion", "agentTool", "agentToolVersion", "manualChangesStatus"]) {
      assert.notEqual(generation[field], "not-recorded", `${id}: recorded generation evidence is incomplete at ${field}`);
    }
  }
  verified++;
}

assert.equal(verified, 11, "Expected exactly eleven runnable prompt fingerprints.");
console.log(`Prompt evidence audit OK: ${verified} PROMPT.md SHA-256 fingerprints match; generation claims remain explicit.`);

import test from "node:test";
import assert from "node:assert/strict";
import { buildProjectArtifacts } from "../src/catalog.mjs";

const baseInput = {
  brand: "Northstar Analytics",
  type: "SaaS product site",
  audience: "Startup founders",
  goal: "Start a free trial",
  revenue: "Subscription",
  style: "Precise and technical",
  stack: "Vite + TypeScript",
  features: "Usage dashboard, role-based access and exportable reports"
};

test("build pack returns five complete, named artifacts", () => {
  const pack = buildProjectArtifacts(baseInput);
  assert.deepEqual(Object.keys(pack), ["brief", "sitemap", "design", "prompt", "qa"]);
  for (const artifact of Object.values(pack)) {
    assert.ok(artifact.title);
    assert.ok(artifact.summary);
    assert.ok(artifact.content.length > 200);
    assert.match(artifact.content, /Northstar Analytics/);
  }
});

test("sitemap follows the selected website type", () => {
  const commerce = buildProjectArtifacts({ ...baseInput, type: "Online store" }).sitemap.content;
  assert.match(commerce, /Collection/);
  assert.match(commerce, /Product detail/);
  assert.match(commerce, /Checkout/);

  const developer = buildProjectArtifacts({ ...baseInput, type: "Developer tool" }).sitemap.content;
  assert.match(developer, /Quick start/);
  assert.match(developer, /Documentation/);
  assert.match(developer, /Troubleshooting/);
});

test("design direction produces concrete visual-system guidance", () => {
  const design = buildProjectArtifacts(baseInput).design.content;
  assert.match(design, /Deep navy/);
  assert.match(design, /monospace/);
  assert.match(design, /reduced-motion/);
});

test("missing optional input falls back without making external requests", () => {
  const pack = buildProjectArtifacts({});
  assert.match(pack.brief.content, /\[Brand name\]/);
  assert.match(pack.sitemap.content, /SaaS product site/);
  assert.match(pack.design.content, /Generated locally/);
  assert.match(pack.prompt.content, /no external AI request was made/i);
  assert.match(pack.qa.content, /Automated evidence, human review and real-user evidence/);
});

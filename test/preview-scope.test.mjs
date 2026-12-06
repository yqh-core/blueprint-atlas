import test from "node:test";
import assert from "node:assert/strict";
import { changedFilesBetween, requiresRemotePreview } from "../scripts/preview-scope.mjs";

test("runs exact-SHA remote Preview for deployed runtime and build inputs",()=>{
 for(const file of ["index.html","styles.css","worker.js","wrangler.jsonc","registry.json","package-lock.json","src/app.js","blueprints/fieldnote-pwa/app.js","assets/favicon.svg","scripts/build.mjs","scripts/generate-registry.mjs","scripts/deploy-smoke.mjs"]) {
  assert.equal(requiresRemotePreview([file]),true,file);
 }
});

test("skips remote Preview for documentation, rights, test and non-runtime tooling changes",()=>{
 for(const file of ["README.md","docs/COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md","lib/entitlements.mjs","schemas/entitlement-grant.schema.v1.json","rights/approvals/README.md","test/entitlements.test.js","scripts/validate-release-authorization.mjs",".github/workflows/preview-smoke.yml"]) {
  assert.equal(requiresRemotePreview([file]),false,file);
 }
});

test("detects mixed batches if any deployed runtime input changes",()=>{
 assert.equal(requiresRemotePreview(["docs/README.md","lib/entitlements.mjs","blueprints/tracepath/app.js"]),true);
});

test("requires exact base and head commit SHAs",()=>{
 assert.throws(()=>changedFilesBetween("main","abc"),/exact 40-character/);
});

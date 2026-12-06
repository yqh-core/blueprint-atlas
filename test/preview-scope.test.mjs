import test from "node:test";
import assert from "node:assert/strict";
import { changedFilesBetween, requiresRemotePreview } from "../scripts/preview-scope.mjs";

test("runs exact-SHA remote Preview for deployed runtime and build inputs",()=>{
 for(const file of ["index.html","styles.css","worker.js","wrangler.jsonc","registry.json","package-lock.json","src/app.js","blueprints/fieldnote-pwa/app.js","assets/favicon.svg","scripts/build.mjs","scripts/generate-registry.mjs"]) {
  assert.equal(requiresRemotePreview([file]),true,file);
 }
});

test("requires Preview acceptance when the Preview gate helpers themselves change",()=>{
 for(const file of ["scripts/preview-scope.mjs","scripts/resolve-cloudflare-preview.mjs"]) assert.equal(requiresRemotePreview([file]),true,file);
});

test("skips remote Preview for documentation, rights, test and non-runtime tooling changes",()=>{
 for(const file of ["README.md","docs/COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md","lib/entitlements.mjs","schemas/entitlement-grant.schema.v1.json","rights/approvals/README.md","test/entitlements.test.js","scripts/validate-release-authorization.mjs","scripts/deploy-smoke.mjs",".github/workflows/preview-smoke.yml"]) {
  assert.equal(requiresRemotePreview([file]),false,file);
 }
});

test("detects mixed batches if any deployed runtime input changes",()=>{
 assert.equal(requiresRemotePreview(["docs/README.md","lib/entitlements.mjs","blueprints/tracepath/app.js"]),true);
});

test("requires exact base and head commit SHAs",()=>{
 assert.throws(()=>changedFilesBetween("main","abc"),/exact 40-character/);
});

test("compares the exact base and head commits without shell interpolation",()=>{
 const base="a".repeat(40),head="b".repeat(40);
 const files=changedFilesBetween(base,head,(command,args,options)=>{
  assert.equal(command,"git");
  assert.deepEqual(args,["diff","--name-only",base,head]);
  assert.equal(options.encoding,"utf8");
  return "README.md\nsrc/app.js\n";
 });
 assert.deepEqual(files,["README.md","src/app.js"]);
});

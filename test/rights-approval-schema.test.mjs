import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const schema=JSON.parse(await readFile(path.join(root,"schemas/rights-owner-approval.schema.v1.json"),"utf8"));
test("rights approval schema requires the complete approval and fingerprint contract",()=>{
 assert.equal(schema.$schema,"https://json-schema.org/draft/2020-12/schema");
 assert.equal(schema.additionalProperties,false);
 assert.deepEqual(schema.properties.status.enum,["pending","approved","revoked"]);
 assert.equal(schema.properties.approvedPackageIds.minItems,10);
 assert.equal(schema.properties.approvedPackageIds.maxItems,10);
 assert.equal(schema.properties.packageEntitlements.additionalProperties.properties.externalUse.const,"granted");
 assert.equal(schema.properties.sharedAssetGitBlobSha1.minProperties,11);
});
test("the repository does not contain a real rights approval JSON",async()=>{
 const entries=await readdir(path.join(root,"rights","approvals"),{withFileTypes:true});
 assert.deepEqual(entries.filter(e=>e.isFile()&&e.name.endsWith(".json")),[]);
 assert.match(await readFile(path.join(root,"rights","approvals","README.md"),"utf8"),/No rights-owner approval record currently exists/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const schema=JSON.parse(await readFile(path.join(root,"schemas/rights-owner-approval.schema.v1.json"),"utf8"));
const keyringSchema=JSON.parse(await readFile(path.join(root,"schemas/rights-approval-keyring.schema.v1.json"),"utf8"));
const revocationSchema=JSON.parse(await readFile(path.join(root,"schemas/rights-approval-revocation.schema.v1.json"),"utf8"));
test("rights approval schema requires signed versioned approvals and complete fingerprints",()=>{
 assert.equal(schema.$schema,"https://json-schema.org/draft/2020-12/schema");
 assert.equal(schema.additionalProperties,false);
 assert.equal(schema.properties.schemaVersion.const,"1.1.0");
 assert.deepEqual(schema.properties.status.enum,["pending","approved","revoked"]);
 assert.ok(schema.required.includes("signature"));
 assert.equal(schema.properties.signature.properties.algorithm.const,"Ed25519");
 assert.equal(schema.properties.approvedPackageIds.minItems,1);
 assert.equal(schema.properties.approvedPackageIds.maxItems,undefined);
 assert.equal(schema.properties.packageEntitlements.additionalProperties.properties.externalUse.const,"granted");
 assert.equal(schema.properties.packageLicenseGitBlobSha1.minProperties,1);
 assert.equal(schema.properties.packageEntitlements.minProperties,1);
 assert.equal(schema.properties.approvedPackageIds.items.pattern,"^[a-z0-9]+(?:-[a-z0-9]+)*$");
 assert.equal(schema.properties.packageLicenseGitBlobSha1.propertyNames.pattern,"^[a-z0-9]+(?:-[a-z0-9]+)*$");
 assert.equal(schema.properties.sharedAssetGitBlobSha1.minProperties,11);
});
test("trust keyring supports explicit approve/revoke capabilities and emergency key revocation",()=>{
 assert.deepEqual(keyringSchema.properties.keys.items.properties.capabilities.items.enum,["approve","revoke"]);
 assert.deepEqual(keyringSchema.properties.keys.items.properties.status.enum,["active","revoked"]);
});
test("approval-specific revocations are signed",()=>{
 assert.ok(revocationSchema.properties.records.items.required.includes("signature"));
 assert.equal(revocationSchema.properties.records.items.properties.signature.properties.algorithm.const,"Ed25519");
});
test("no rights-owner key or approval is trusted until independently registered",async()=>{
 const approvals=await readdir(path.join(root,"rights","approvals"),{withFileTypes:true});
 assert.deepEqual(approvals.filter(e=>e.isFile()&&e.name.endsWith(".json")),[]);
 const keyring=JSON.parse(await readFile(path.join(root,"rights","trust","approval-keyring.json"),"utf8"));
 const revocations=JSON.parse(await readFile(path.join(root,"rights","revocations","registry.json"),"utf8"));
 assert.deepEqual(keyring.keys,[]);
 assert.deepEqual(revocations.records,[]);
 assert.match(await readFile(path.join(root,"rights","approvals","README.md"),"utf8"),/No rights-owner approval record currently exists/);
});

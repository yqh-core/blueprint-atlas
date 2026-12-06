import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const schema=JSON.parse(await readFile(path.join(root,"schemas/entitlement-grant.schema.v1.json"),"utf8"));

test("entitlement grant schema binds identity, package, version, rights and time",()=>{
 assert.equal(schema.$schema,"https://json-schema.org/draft/2020-12/schema");
 assert.equal(schema.additionalProperties,false);
 assert.equal(schema.properties.schemaVersion.const,"1.0.0");
 for(const field of ["grantId","status","packageId","packageVersion","licenseVersion","licenseeId","permissions","issuedAt"])assert.ok(schema.required.includes(field));
 assert.ok(new RegExp(schema.properties.packageVersion.pattern).test("1.2.3"));
 assert.ok(new RegExp(schema.properties.licenseVersion.pattern).test("1.0.0-beta.1"));
 assert.equal(new RegExp(schema.properties.licenseVersion.pattern).test("1x0x0"),false);
});

test("entitlement grant schema couples project, seat and payment provenance scopes",()=>{
 const conditions=schema.allOf;
 assert.ok(conditions.some(rule=>rule.if?.required?.includes("maxProjects")&&rule.then?.required?.includes("projectIds")));
 assert.ok(conditions.some(rule=>rule.if?.required?.includes("maxSeats")&&rule.then?.required?.includes("seatIds")));
 assert.ok(conditions.some(rule=>rule.if?.anyOf&&rule.then?.required?.includes("paymentEventId")));
 assert.equal(schema.properties.permissions.additionalProperties,false);
 assert.deepEqual(Object.keys(schema.properties.permissions.properties).sort(),["agencyUse","clientDelivery","commercialUse","personalUse","resale","saasEmbedding","sourceDownload","sourceRedistribution"].sort());
 assert.match(schema.properties.licenseeId.description,/Opaque account/);
});


test("suspended grant schema requires a machine-readable reason", () => {
 assert.ok(schema.properties.suspensionReason.pattern.includes("a-z"));
 assert.ok(schema.allOf.some(rule => rule.if?.properties?.status?.const === "suspended" && rule.then?.required?.includes("suspensionReason") && rule.else?.not?.required?.includes("suspensionReason")));
});

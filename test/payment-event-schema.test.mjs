import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const schema=JSON.parse(await readFile(path.join(root,"schemas/payment-event.schema.v1.json"),"utf8"));
test("payment event ledger is provider-neutral and idempotency-ready",()=>{
 assert.equal(schema.additionalProperties,false);
 for(const key of ["provider","eventId","eventType","orderId","occurredAt","receivedAt","payloadSha256","processingStatus"])assert.ok(schema.required.includes(key));
 assert.deepEqual(schema.properties.processingStatus.enum,["received","processed","ignored","failed"]);
 assert.match(schema.properties.payloadSha256.pattern,/64/);
 assert.ok(schema.allOf.some(rule=>rule.if?.properties?.processingStatus?.const==="processed"&&rule.then?.required?.includes("processedAt")));
 assert.ok(schema.allOf.some(rule=>rule.if?.properties?.processingStatus?.const==="failed"&&rule.then?.required?.includes("failureCode")));
 assert.match(schema.description,/never persist webhook secrets or raw payment payloads/);
 assert.ok(schema.properties.refundAmountMinor.minimum > 0);
 assert.ok(schema.allOf.some(rule => rule.if?.properties?.eventType?.enum?.includes("payment.refund.partial") && rule.if?.properties?.eventType?.enum?.includes("payment.refund.full") && rule.then?.required?.includes("refundAmountMinor")));
 assert.ok(schema.allOf.some(rule => rule.if?.properties?.eventType?.enum?.includes("payment.dispute.opened") && rule.if?.properties?.eventType?.enum?.includes("payment.chargeback") && rule.then?.required?.includes("currency")));
});

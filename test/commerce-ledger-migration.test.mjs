import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const migration=await readFile(path.join(root,"migrations/0001_commerce_ledger.sql"),"utf8");

function database(){
 const db=new DatabaseSync(":memory:");
 db.exec(migration);
 return db;
}
function insertOrder(db,{orderId="order-001",licenseeId="licensee-001",packageId="sample-kit",packageVersion="1.2.3",licenseVersion="1.0.0",status="pending"}={}){
 db.prepare(`INSERT INTO commerce_orders
 (order_id,licensee_id,sku_id,package_id,package_version,license_version,amount_minor,currency,status,provider,provider_account_id,provider_environment,provider_checkout_id,created_at,updated_at,paid_at)
 VALUES (?,?,?,?,?,?,1000,'USD',?,'paddle','acct-migration-test','test','checkout-001','2026-12-06T00:00:00Z','2026-12-06T00:00:00Z',?)`)
 .run(orderId,licenseeId,"single-project-"+packageId,packageId,packageVersion,licenseVersion,status,status==="paid"?"2026-12-06T00:00:00Z":null);
}
function insertEvent(db,eventId="evt-001"){
 db.prepare(`INSERT INTO payment_events
 (provider,event_id,provider_account_id,environment,event_type,order_id,occurred_at,received_at,payload_sha256,amount_minor,currency,processing_status)
 VALUES ('paddle',?,'acct-migration-test','test','payment.succeeded','order-001','2026-12-06T00:00:00Z','2026-12-06T00:00:01Z',?,1000,'USD','received')`)
 .run(eventId,"a".repeat(64));
}
function insertGrant(db,{grantId="grant-001",licenseeId="licensee-001",packageId="sample-kit",orderId="order-001"}={}){
 db.prepare(`INSERT INTO entitlement_grants
 (grant_id,licensee_id,package_id,package_version,license_version,permissions_json,max_projects,project_ids_json,issued_at,status,order_id)
 VALUES (?,?,?,'1.2.3','1.0.0','{"commercialUse":true,"clientDelivery":false}',1,'["project-001"]','2026-12-06T00:00:00Z','active',?)`)
 .run(grantId,licenseeId,packageId,orderId);
}

test("D1 commerce migration creates normalized orders, events and grants without raw payload storage",()=>{
 const db=database();
 const tables=db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all().map(row=>row.name);
 assert.deepEqual(tables,["commerce_audit_events","commerce_orders","commerce_outbox","commerce_settlement_receipts","download_attempt_events","download_rate_buckets","entitlement_grants","payment_events"]);
 const columns=db.prepare("PRAGMA table_info(payment_events)").all().map(row=>row.name);
 assert.equal(columns.includes("raw_payload"),false);
 assert.equal(columns.includes("webhook_secret"),false);
 db.close();
});

test("provider event identity is idempotent and immutable",()=>{
 const db=database();insertOrder(db);insertEvent(db);
 assert.throws(()=>insertEvent(db),/UNIQUE constraint failed/);
 assert.throws(()=>db.prepare("UPDATE payment_events SET event_id='evt-002' WHERE provider='paddle' AND event_id='evt-001'").run(),/payment event identity and digest are immutable/);
 db.close();
});

test("grants require a matching paid order and immutable package/license scope",()=>{
 const db=database();insertOrder(db);
 assert.throws(()=>insertGrant(db),/must match a paid order/);
 db.prepare("UPDATE commerce_orders SET status='paid',paid_at='2026-12-06T00:01:00Z',updated_at='2026-12-06T00:01:00Z' WHERE order_id='order-001'").run();
 insertGrant(db);
 assert.throws(()=>insertGrant(db,{grantId:"grant-002",licenseeId:"other-licensee"}),/must match a paid order/);
 assert.throws(()=>db.prepare("UPDATE entitlement_grants SET permissions_json=? WHERE grant_id='grant-001'").run('{"resale":true}'),/grant scope is immutable/);
 db.close();
});

test("commercial order price and package snapshot cannot be edited after creation",()=>{
 const db=database();insertOrder(db);
 assert.throws(()=>db.prepare("UPDATE commerce_orders SET amount_minor=1 WHERE order_id='order-001'").run(),/commercial order snapshot is immutable/);
 assert.throws(()=>db.prepare("UPDATE commerce_orders SET package_version='9.9.9' WHERE order_id='order-001'").run(),/commercial order snapshot is immutable/);
 db.close();
});

test("database constraints reject invalid currency, event digest and inconsistent order states",()=>{
 const db=database();
 assert.throws(()=>db.prepare(`INSERT INTO commerce_orders
 (order_id,licensee_id,sku_id,package_id,package_version,license_version,amount_minor,currency,status,created_at,updated_at)
 VALUES ('bad-order','licensee-001','sku','sample-kit','1.2.3','1.0.0',100,'US','paid','2026-12-06T00:00:00Z','2026-12-06T00:00:00Z')`).run());
 insertOrder(db);
 assert.throws(()=>db.prepare(`INSERT INTO payment_events
 (provider,event_id,event_type,order_id,occurred_at,received_at,payload_sha256)
 VALUES ('paddle','evt-bad','transaction.completed','order-001','2026-12-06T00:00:00Z','2026-12-06T00:00:01Z','bad')`).run());
 db.close();
});

test("settlement receipt trigger requires exact paid order, processed event and grant",()=>{
 const db=database();insertOrder(db);insertEvent(db);
 db.prepare("UPDATE commerce_orders SET status='paid',paid_at='2026-12-06T00:00:00Z' WHERE order_id='order-001'").run();
 db.prepare("UPDATE payment_events SET processing_status='processed',processed_at='2026-12-06T00:01:00Z',grant_id='grant-001' WHERE provider='paddle' AND event_id='evt-001'").run();
 const sql="INSERT INTO commerce_settlement_receipts(provider,event_id,order_id,grant_id,settled_at) VALUES('paddle','evt-001','order-001','grant-001','2026-12-06T00:01:00Z')";
 assert.throws(()=>db.prepare(sql).run(),/exact paid order, processed event and matching grant/);
 db.prepare("INSERT INTO entitlement_grants(grant_id,licensee_id,package_id,package_version,license_version,permissions_json,issued_at,status,order_id,payment_provider,payment_event_id) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
   .run("grant-001","licensee-001","sample-kit","1.2.3","1.0.0",JSON.stringify({commercialUse:true}),"2026-12-06T00:00:00Z","active","order-001","paddle","evt-001");
 db.prepare(sql).run();
 assert.equal(db.prepare("SELECT count(*) AS n FROM commerce_settlement_receipts").get().n,1);
 assert.throws(()=>db.prepare("UPDATE commerce_settlement_receipts SET settled_at='2026-12-07T00:00:00Z' WHERE provider='paddle' AND event_id='evt-001'").run(),/append-only/);
 assert.throws(()=>db.prepare("DELETE FROM commerce_settlement_receipts WHERE provider='paddle' AND event_id='evt-001'").run(),/append-only/);
 db.close();
});

test("refund, chargeback and immutable delivery ledgers are enforced by SQLite",()=>{
 const db=database();
 insertOrder(db,{status:"paid"});
 db.prepare("UPDATE commerce_orders SET paid_at='2026-12-06T00:00:00Z' WHERE order_id='order-001'").run();
 db.prepare("UPDATE commerce_orders SET status='partially_refunded',refunded_amount_minor=250,last_provider_event_at=1796533200000,last_provider_event_id='evt-r1' WHERE order_id='order-001'").run();
 assert.throws(()=>db.prepare("UPDATE commerce_orders SET status='refunded' WHERE order_id='order-001'").run(),/CHECK constraint failed/);
 db.prepare("UPDATE commerce_orders SET status='refunded',refunded_amount_minor=1000,refunded_at='2026-12-06T02:00:00Z' WHERE order_id='order-001'").run();
 assert.throws(()=>db.prepare("UPDATE commerce_orders SET status='paid' WHERE order_id='order-001'").run(),/status transition is not allowed/);
 db.prepare("INSERT INTO commerce_audit_events (audit_id,licensee_id,order_id,action,outcome,occurred_at,recorded_at,details_json) VALUES ('audit-001','licensee-001','order-001','admin.refund.note','applied','2026-12-06T02:00:00Z','2026-12-06T02:00:01Z','{}')").run();
 assert.throws(()=>db.prepare("UPDATE commerce_audit_events SET outcome='ignored' WHERE audit_id='audit-001'").run(),/append-only/);
 assert.throws(()=>db.prepare("DELETE FROM commerce_audit_events WHERE audit_id='audit-001'").run(),/append-only/);
 db.prepare("INSERT INTO download_attempt_events (event_id,attempt_id,sequence_no,licensee_id,package_id,package_version,license_version,action,occurred_at) VALUES ('download-001','attempt-001',1,'licensee-001','sample-kit','1.2.3','1.0.0','denied','2026-12-06T02:00:00Z')").run();
 assert.throws(()=>db.prepare("UPDATE download_attempt_events SET action='completed' WHERE event_id='download-001'").run(),/append-only/);
 assert.throws(()=>db.prepare("DELETE FROM download_attempt_events WHERE event_id='download-001'").run(),/append-only/);
 db.close();
});

test("outbox lease and retry columns enforce coherent delivery states",()=>{
 const db=database();
 db.prepare("INSERT INTO commerce_outbox (outbox_id,dedupe_key,aggregate_type,aggregate_id,event_type,payload_json,available_at,created_at) VALUES ('outbox-001','provider:event:action','order','order-001','order.paid','{}','2026-12-06T00:00:00Z','2026-12-06T00:00:00Z')").run();
 db.prepare("UPDATE commerce_outbox SET status='processing',attempt_count=1,lease_token='lease-001',lease_expires_at='2026-12-06T00:01:00Z' WHERE outbox_id='outbox-001'").run();
 assert.throws(()=>db.prepare("UPDATE commerce_outbox SET status='pending',lease_token=NULL WHERE outbox_id='outbox-001'").run(),/CHECK constraint failed/);
 db.prepare("UPDATE commerce_outbox SET status='delivered',delivered_at='2026-12-06T00:01:00Z',lease_token=NULL,lease_expires_at=NULL WHERE outbox_id='outbox-001'").run();
 assert.throws(()=>db.prepare("UPDATE commerce_outbox SET payload_json='{\"altered\":true}' WHERE outbox_id='outbox-001'").run(),/identity is immutable/);
 db.close();
});

test("order, payment-event and grant lifecycle transitions are enforced by SQLite",()=>{
 const db=database();insertOrder(db);insertEvent(db);
 assert.throws(()=>db.prepare("UPDATE commerce_orders SET status='refunded' WHERE order_id='order-001'").run(),/status transition is not allowed/);
 db.prepare("UPDATE payment_events SET processing_status='ignored',processed_at='2026-12-06T00:02:00Z' WHERE provider='paddle' AND event_id='evt-001'").run();
 assert.throws(()=>db.prepare("UPDATE payment_events SET processing_status='processed',processed_at='2026-12-06T00:03:00Z' WHERE provider='paddle' AND event_id='evt-001'").run(),/already finalized/);
 db.prepare("UPDATE commerce_orders SET status='paid',paid_at='2026-12-06T00:01:00Z' WHERE order_id='order-001'").run();
 insertGrant(db);
 db.prepare("UPDATE entitlement_grants SET status='revoked' WHERE grant_id='grant-001'").run();
 assert.throws(()=>db.prepare("UPDATE entitlement_grants SET status='active' WHERE grant_id='grant-001'").run(),/status transition is not allowed/);
 db.close();
});

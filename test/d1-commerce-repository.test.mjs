import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createCommerceOrder, attachCommerceCheckoutSession, getCommerceOrderByProviderCheckout,
  getCommerceOrder, getCommerceOrderForLicensee, listCommerceOrdersForLicensee,
  recordPaymentEvent as recordPaymentEventRaw, finishPaymentEvent, transitionCommerceOrder, createEntitlementGrant,
  getEntitlementGrant, getEntitlementGrantForLicensee, listEntitlementGrantsForLicensee,
  transitionEntitlementGrant, settleVerifiedPaidOrder
} from "../lib/d1-commerce-repository.mjs";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const migration=await readFile(path.join(root,"migrations/0001_commerce_ledger.sql"),"utf8");
function d1({failBatchAt=-1,zeroBatchAt=-1}={}){
  const sqlite=new DatabaseSync(":memory:"); sqlite.exec(migration);
  return {
    prepare(sql){
      let statement;
      return {
        bind(...values){ statement=sqlite.prepare(sql); this.values=values; return this; },
        async first(){ return statement.get(...(this.values||[])) ?? null; },
        async all(){ return {results:statement.all(...(this.values||[]))}; },
        async run(){ const result=statement.run(...(this.values||[])); return {success:true,meta:{changes:Number(result.changes)}}; }
      };
    },
    async batch(statements){
      sqlite.exec("BEGIN");
      try {
        const results=[];
        for(let i=0;i<statements.length;i++){
          if(i===failBatchAt) throw new Error("simulated batch interruption");
          if(i===zeroBatchAt){results.push({success:true,meta:{changes:0}});continue;}
          results.push(await statements[i].run());
        }
        sqlite.exec("COMMIT");
        return results;
      } catch(error) { sqlite.exec("ROLLBACK"); throw error; }
    },
    close(){sqlite.close();}
  };
}
const now="2026-12-06T03:00:00Z";
const order={orderId:"order-001",licenseeId:"licensee-001",skuId:"single-project-sample-kit",
  packageId:"sample-kit",packageVersion:"1.2.3",licenseVersion:"1.0.0",amountMinor:2900,currency:"USD",createdAt:now,updatedAt:now};
const event={schemaVersion:"1.0.0",provider:"paddle",providerAccountId:"acct-test-paddle",environment:"test",eventId:"evt-001",eventType:"payment.succeeded",
  orderId:order.orderId,occurredAt:now,receivedAt:now,payloadSha256:"a".repeat(64),processingStatus:"received",amountMinor:order.amountMinor,currency:order.currency};
const grant={schemaVersion:"1.0.0",grantId:"grant-001",status:"active",packageId:order.packageId,
  packageVersion:order.packageVersion,licenseVersion:order.licenseVersion,licenseeId:order.licenseeId,
  permissions:{sourceDownload:true,commercialUse:true},issuedAt:now,orderId:order.orderId,
  paymentProvider:event.provider,paymentEventId:event.eventId};


async function recordPaymentEvent({db,event}={}) {
  const checkout=await attachCommerceCheckoutSession({
    db,orderId:event.orderId,provider:event.provider,providerAccountId:event.providerAccountId,
    environment:event.environment,providerCheckoutId:"checkout-test-"+event.orderId,attachedAt:now
  });
  if(!checkout.attached)return {recorded:false,reason:checkout.reason};
  return recordPaymentEventRaw({db,event});
}

test("order repository creates and reads an immutable server-side order snapshot",async()=>{
 const db=d1(); const created=await createCommerceOrder({db,order});
 assert.equal(created.created,true); assert.equal(created.order.amountMinor,2900);
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).packageVersion,"1.2.3");
 assert.equal((await createCommerceOrder({db,order})).created,false);
 assert.equal((await createCommerceOrder({db,order:{...order,amountMinor:0}})).reason,"order_invalid_snapshot");
 db.close();
});

test("owner-scoped order and grant reads prevent IDOR and support deterministic pagination",async()=>{
 const db=d1();
 const first=await createCommerceOrder({db,order});
 assert.equal(first.created,true);
 assert.equal((await getCommerceOrderForLicensee({db,orderId:order.orderId,authenticatedLicenseeId:"licensee-999"})),null);
 assert.equal((await getCommerceOrderForLicensee({db,orderId:order.orderId,authenticatedLicenseeId:order.licenseeId})).orderId,order.orderId);
 await createCommerceOrder({db,order:{...order,orderId:"order-002",createdAt:"2026-12-06T03:01:00Z",updatedAt:"2026-12-06T03:01:00Z"}});
 await createCommerceOrder({db,order:{...order,orderId:"order-003",licenseeId:"licensee-002"}});
 const history=await listCommerceOrdersForLicensee({db,authenticatedLicenseeId:order.licenseeId,limit:1});
 assert.equal(history.orders.length,1);
 assert.equal(history.orders[0].orderId,"order-002");
 assert.ok(history.nextCursor);
 const second=await listCommerceOrdersForLicensee({db,authenticatedLicenseeId:order.licenseeId,limit:10,beforeCreatedAt:history.nextCursor.beforeCreatedAt,beforeOrderId:history.nextCursor.beforeOrderId});
 assert.deepEqual(second.orders.map(x=>x.orderId),[order.orderId]);
 assert.equal((await listCommerceOrdersForLicensee({db,authenticatedLicenseeId:"licensee-002"})).orders[0].orderId,"order-003");
 assert.equal((await listCommerceOrdersForLicensee({db,authenticatedLicenseeId:""})).orders.length,0);
 db.close();
});

test("payment event repository is idempotent and rejects event identity collisions",async()=>{
 const db=d1(); await createCommerceOrder({db,order});
 assert.equal((await recordPaymentEvent({db,event})).duplicate,false);
 assert.equal((await recordPaymentEvent({db,event:{...event,receivedAt:"2026-12-06T03:04:00Z"}})).duplicate,true);
 assert.equal((await recordPaymentEvent({db,event:{...event,amountMinor:undefined,currency:undefined}})).reason,"payment_event_invalid");
 assert.equal((await recordPaymentEvent({db,event:{...event,payloadSha256:"b".repeat(64)}})).reason,"payment_event_identity_conflict");
 await assert.rejects(() => db.prepare("UPDATE payment_events SET amount_minor=1 WHERE provider=? AND event_id=?").bind(event.provider,event.eventId).run(), /immutable/);
 assert.equal((await recordPaymentEvent({db,event:{...event,rawPayload:"secret"}})).reason,"payment_event_invalid");
 assert.equal((await finishPaymentEvent({db,provider:event.provider,eventId:event.eventId,status:"processed",processedAt:now,grantId:grant.grantId})).reason,"processed_requires_atomic_settlement");
 db.close();
});

test("orders enforce legal state transitions and paid timestamps",async()=>{
 const db=d1(); await createCommerceOrder({db,order});
 assert.equal((await transitionCommerceOrder({db,orderId:order.orderId,status:"paid",at:now})).reason,"order_transition_not_allowed");
 assert.equal((await transitionCommerceOrder({db,orderId:order.orderId,status:"refunded",at:now})).reason,"order_transition_not_allowed");
 assert.equal((await transitionCommerceOrder({db,orderId:order.orderId,status:"canceled",at:now})).updated,true);
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).status,"canceled");
 assert.equal((await transitionCommerceOrder({db,orderId:order.orderId,status:"paid",at:now})).reason,"order_transition_not_allowed");
 db.close();
});

test("grant persistence is paid-order-bound, loadable and revocable without scope mutation",async()=>{
 const db=d1(); await createCommerceOrder({db,order});
 const approvedManifest={id:grant.packageId,version:grant.packageVersion,commercial:{commercialLicense:"granted",licenseVersion:grant.licenseVersion},provenance:{source:{publisherAttestation:"confirmed"},rights:{externalUse:"granted"}}};
 assert.equal((await createEntitlementGrant({db,grant,packageManifest:approvedManifest})).reason,"grant_order_or_scope_constraint_failed");
 const unapproved={...approvedManifest,provenance:{...approvedManifest.provenance,source:{publisherAttestation:"pending"}}};
 assert.equal((await createEntitlementGrant({db,grant,packageManifest:unapproved})).reason,"grant_invalid_or_rights_not_approved");
 await recordPaymentEvent({db,event});
 const settled=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(settled.settled,true);
 assert.equal(settled.grant.paymentEventId,event.eventId);
 assert.deepEqual((await getEntitlementGrant({db,grantId:grant.grantId})).permissions,grant.permissions);
 assert.equal((await transitionEntitlementGrant({db,grantId:grant.grantId,status:"suspended"})).reason,"grant_transition_invalid");
 assert.equal((await transitionEntitlementGrant({db,grantId:grant.grantId,status:"suspended",suspensionReason:"manual_review"})).updated,true);
 assert.equal((await getEntitlementGrant({db,grantId:grant.grantId})).suspensionReason,"manual_review");
 assert.equal((await transitionEntitlementGrant({db,grantId:grant.grantId,status:"active"})).updated,true);
 assert.equal((await getEntitlementGrant({db,grantId:grant.grantId})).suspensionReason,undefined);
 assert.equal((await transitionEntitlementGrant({db,grantId:grant.grantId,status:"revoked"})).updated,true);
 assert.equal((await transitionEntitlementGrant({db,grantId:grant.grantId,status:"active"})).reason,"grant_transition_not_allowed");
 db.close();
});


const approvedManifest={id:grant.packageId,version:grant.packageVersion,
  commercial:{commercialLicense:"granted",licenseVersion:grant.licenseVersion},
  provenance:{source:{publisherAttestation:"confirmed"},rights:{externalUse:"granted"}}};

test("owner-scoped grant reads never disclose a grant by ID alone",async()=>{
 const db=d1(); await createCommerceOrder({db,order}); await recordPaymentEvent({db,event});
 const settled=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(settled.settled,true);
 assert.equal(await getEntitlementGrantForLicensee({db,grantId:grant.grantId,authenticatedLicenseeId:"licensee-999"}),null);
 assert.equal((await getEntitlementGrantForLicensee({db,grantId:grant.grantId,authenticatedLicenseeId:grant.licenseeId})).grantId,grant.grantId);
 const own=await listEntitlementGrantsForLicensee({db,authenticatedLicenseeId:grant.licenseeId});
 assert.deepEqual(own.grants.map(x=>x.grantId),[grant.grantId]);
 assert.deepEqual((await listEntitlementGrantsForLicensee({db,authenticatedLicenseeId:"licensee-999"})).grants,[]);
 db.close();
});

test("verified paid event and entitlement grant settle atomically and idempotently",async()=>{
 const db=d1(); await createCommerceOrder({db,order}); await recordPaymentEvent({db,event});
 const settled=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(settled.settled,true); assert.equal(settled.duplicate,false);
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).status,"paid");
 assert.equal((await getEntitlementGrant({db,grantId:grant.grantId})).paymentEventId,event.eventId);
 const receipt=await db.prepare("SELECT order_id,grant_id FROM commerce_settlement_receipts WHERE provider=? AND event_id=?").bind(event.provider,event.eventId).first();
 assert.equal(receipt.order_id,order.orderId);assert.equal(receipt.grant_id,grant.grantId);
 const duplicate=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(duplicate.settled,true); assert.equal(duplicate.duplicate,true);
 const changed=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant:{...grant,permissions:{sourceDownload:true,commercialUse:false}},packageManifest:approvedManifest});
 assert.equal(changed.settled,false);assert.equal(changed.reason,"settlement_precondition_failed");
 db.close();
});

test("settlement rejects non-success events, amount/currency mismatches and unapproved rights",async()=>{
 const db=d1(); await createCommerceOrder({db,order});
 const refund={...event,eventId:"evt-refund",eventType:"payment.refunded"};
 await recordPaymentEvent({db,event:refund});
 assert.equal((await settleVerifiedPaidOrder({db,provider:refund.provider,eventId:refund.eventId,processedAt:now,grant:{...grant,paymentEventId:refund.eventId},packageManifest:approvedManifest})).settled,false);
 const wrongAmount={...event,eventId:"evt-wrong-amount",amountMinor:1};
 await recordPaymentEvent({db,event:wrongAmount});
 assert.equal((await settleVerifiedPaidOrder({db,provider:event.provider,eventId:wrongAmount.eventId,processedAt:now,grant:{...grant,paymentEventId:wrongAmount.eventId},packageManifest:approvedManifest})).settled,false);
 const wrongCurrency={...event,eventId:"evt-wrong-currency",currency:"EUR"};
 await recordPaymentEvent({db,event:wrongCurrency});
 assert.equal((await settleVerifiedPaidOrder({db,provider:event.provider,eventId:wrongCurrency.eventId,processedAt:now,grant:{...grant,paymentEventId:wrongCurrency.eventId},packageManifest:approvedManifest})).settled,false);
 const unapproved={...approvedManifest,commercial:{...approvedManifest.commercial,commercialLicense:"pending"}};
 await recordPaymentEvent({db,event});
 assert.equal((await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:unapproved})).settled,false);
 db.close();
});

test("zero-row grant insert aborts receipt and rolls back paid order and processed event",async()=>{
 const db=d1({zeroBatchAt:2});await createCommerceOrder({db,order});await recordPaymentEvent({db,event});
 const result=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(result.settled,false);assert.equal(result.reason,"settlement_transaction_rolled_back");
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).status,"pending");
 const eventRow=await db.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?").bind(event.provider,event.eventId).first();
 assert.equal(eventRow.processing_status,"received");assert.equal(await getEntitlementGrant({db,grantId:grant.grantId}),null);
 const receipt=await db.prepare("SELECT count(*) AS n FROM commerce_settlement_receipts").bind().first();assert.equal(receipt.n,0);db.close();
});

test("settlement treats zero-row guarded updates as a precondition failure without partial writes",async()=>{
 const db=d1(); await createCommerceOrder({db,order}); await recordPaymentEvent({db,event});
 const otherAccountGrant={...grant,licenseeId:"licensee-999"};
 const result=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,
   grant:otherAccountGrant,packageManifest:approvedManifest});
 assert.equal(result.settled,false);
 assert.equal(result.reason,"settlement_transaction_rolled_back");
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).status,"pending");
 const eventRow=await db.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?")
   .bind(event.provider,event.eventId).first();
 assert.equal(eventRow.processing_status,"received");
 assert.equal(await getEntitlementGrant({db,grantId:grant.grantId}),null);
 db.close();
});

test("settlement transaction rolls back order and event when grant insertion fails",async()=>{
 const db=d1({failBatchAt:2}); await createCommerceOrder({db,order}); await recordPaymentEvent({db,event});
 const settled=await settleVerifiedPaidOrder({db,provider:event.provider,eventId:event.eventId,processedAt:now,grant,packageManifest:approvedManifest});
 assert.equal(settled.settled,false); assert.equal(settled.reason,"settlement_transaction_rolled_back");
 assert.equal((await getCommerceOrder({db,orderId:order.orderId})).status,"pending");
 const eventRow=await db.prepare("SELECT processing_status FROM payment_events WHERE provider=? AND event_id=?").bind(event.provider,event.eventId).first();
 assert.equal(eventRow.processing_status,"received");
 assert.equal(await getEntitlementGrant({db,grantId:grant.grantId}),null);
 db.close();
});

test("checkout binding is immutable, idempotent and scoped by provider account and environment",async()=>{
 const db=d1();await createCommerceOrder({db,order});
 const args={db,orderId:order.orderId,provider:event.provider,providerAccountId:event.providerAccountId,environment:"test",providerCheckoutId:"checkout-explicit",attachedAt:now};
 const first=await attachCommerceCheckoutSession(args);
 assert.equal(first.attached,true);assert.equal(first.duplicate,false);
 const duplicate=await attachCommerceCheckoutSession(args);
 assert.equal(duplicate.attached,true);assert.equal(duplicate.duplicate,true);
 assert.equal((await getCommerceOrderByProviderCheckout(args)).orderId,order.orderId);
 assert.equal(await getCommerceOrderByProviderCheckout({...args,providerAccountId:"acct-other"}),null);
 assert.equal(await getCommerceOrderByProviderCheckout({...args,environment:"live"}),null);
 assert.equal((await attachCommerceCheckoutSession({...args,providerCheckoutId:"checkout-replaced"})).reason,"checkout_session_identity_conflict");
 await assert.rejects(()=>db.prepare("UPDATE commerce_orders SET provider_checkout_id=? WHERE order_id=?").bind("replacement",order.orderId).run(),/immutable/);
 db.close();
});

test("raw normalized event persistence refuses missing or mismatched checkout binding",async()=>{
 const db=d1();await createCommerceOrder({db,order});
 assert.equal((await recordPaymentEventRaw({db,event})).reason,"payment_event_checkout_binding_mismatch");
 await attachCommerceCheckoutSession({db,orderId:order.orderId,provider:event.provider,providerAccountId:event.providerAccountId,environment:"test",providerCheckoutId:"checkout-one",attachedAt:now});
 assert.equal((await recordPaymentEventRaw({db,event:{...event,environment:"live"}})).reason,"payment_event_checkout_binding_mismatch");
 db.close();
});

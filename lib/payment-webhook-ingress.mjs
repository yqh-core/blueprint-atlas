import {getCommerceOrderByProviderCheckout,recordPaymentEvent} from "./d1-commerce-repository.mjs";
const ID=/^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const PROVIDER=/^[a-z][a-z0-9-]{1,31}$/;
const DATE=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/;
const ENVS=new Set(["test","live"]);
const STATES=Object.freeze({"payment.succeeded":["pending"],"payment.refund.partial":["paid","partially_refunded"],"payment.refund.full":["paid","partially_refunded"],"payment.dispute.opened":["paid","partially_refunded"],"payment.dispute.won":["disputed"],"payment.dispute.lost":["disputed"],"payment.chargeback":["paid","partially_refunded","disputed"]});
const deny=(status,reason)=>({accepted:false,status,reason});
async function readBody(request,maxBytes){
 if(!request.body||typeof request.body.getReader!=="function")return {ok:false,reason:"webhook_body_missing"};
 const length=request.headers.get("content-length");
 if(length!==null&&(!/^\d+$/.test(length)||!Number.isSafeInteger(Number(length))||Number(length)>maxBytes))return {ok:false,reason:"webhook_body_too_large"};
 const reader=request.body.getReader(),chunks=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;const chunk=value instanceof Uint8Array?value:new Uint8Array(value);total+=chunk.byteLength;if(total>maxBytes){try{await reader.cancel();}catch{}return {ok:false,reason:"webhook_body_too_large"};}chunks.push(chunk);}}
 catch{return {ok:false,reason:"webhook_body_read_failed"};}finally{try{reader.releaseLock();}catch{}}
 if(!total)return {ok:false,reason:"webhook_body_missing"};
 const raw=new Uint8Array(total);let offset=0;for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.byteLength;}return {ok:true,raw};
}
function canonical(e){
 if(!e||typeof e!=="object"||Array.isArray(e))return false;
 const allow=new Set(["eventId","eventType","providerCheckoutId","occurredAt","amountMinor","refundAmountMinor","currency","ignored","reasonCode"]);
 if(Object.keys(e).some(k=>!allow.has(k)))return false;
 if(e.ignored===true)return typeof e.reasonCode==="string"&&/^[a-z][a-z0-9._-]{1,95}$/.test(e.reasonCode);
 return ID.test(e.eventId||"")&&ID.test(e.providerCheckoutId||"")&&typeof e.eventType==="string"&&Object.hasOwn(STATES,e.eventType)
  &&DATE.test(e.occurredAt||"")&&Number.isFinite(Date.parse(e.occurredAt))&&/^[A-Z]{3}$/.test(e.currency||"")
  &&(e.amountMinor===undefined||(Number.isSafeInteger(e.amountMinor)&&e.amountMinor>0))
  &&(e.refundAmountMinor===undefined||(Number.isSafeInteger(e.refundAmountMinor)&&e.refundAmountMinor>0))
  &&(e.eventType!=="payment.succeeded"||Number.isSafeInteger(e.amountMinor))
  &&(!["payment.refund.partial","payment.refund.full"].includes(e.eventType)||Number.isSafeInteger(e.refundAmountMinor));
}
/** A provider adapter verifies exact raw bytes and signed context before normalizing a canonical event. */
export async function ingestVerifiedPaymentWebhook({db,request,adapter,expectedProviderAccountId,expectedEnvironment,now=Date.now(),replayToleranceMs=300000,maxBodyBytes=262144}={}){
 if(!db||typeof db.prepare!=="function")return deny(503,"webhook_database_unavailable");
 if(!request||typeof request.headers?.get!=="function")return deny(400,"webhook_request_invalid");
 if(request.method!=="POST")return deny(405,"webhook_method_not_allowed");
 if(!adapter||!PROVIDER.test(adapter.provider||"")||typeof adapter.verifySignature!=="function"||typeof adapter.normalizeVerifiedEvent!=="function")return deny(503,"webhook_adapter_unavailable");
 if(!ID.test(expectedProviderAccountId||"")||!ENVS.has(expectedEnvironment))return deny(503,"webhook_provider_context_unconfigured");
 if(!Number.isFinite(now)||!Number.isInteger(replayToleranceMs)||replayToleranceMs<1000||replayToleranceMs>900000||!Number.isSafeInteger(maxBodyBytes)||maxBodyBytes<1||maxBodyBytes>1048576)return deny(500,"webhook_ingress_configuration_invalid");
 const body=await readBody(request,maxBodyBytes);if(!body.ok)return deny(body.reason==="webhook_body_too_large"?413:400,body.reason);
 let proof;try{proof=await adapter.verifySignature({rawBody:body.raw.slice(),headers:request.headers});}catch{return deny(401,"webhook_signature_invalid");}
 if(!proof||proof.verified!==true)return deny(401,"webhook_signature_invalid");
 const signed=typeof proof.signedAt==="string"&&DATE.test(proof.signedAt)?Date.parse(proof.signedAt):NaN;
 if(!Number.isFinite(signed)||Math.abs(now-signed)>replayToleranceMs)return deny(401,"webhook_signature_timestamp_outside_window");
 if(proof.providerAccountId!==expectedProviderAccountId)return deny(403,"webhook_provider_account_mismatch");
 if(proof.environment!==expectedEnvironment)return deny(403,"webhook_environment_mismatch");
 let event;try{event=await adapter.normalizeVerifiedEvent({rawBody:body.raw.slice(),headers:request.headers});}catch{return deny(400,"webhook_event_normalization_failed");}
 if(event?.ignored===true&&canonical(event))return {accepted:true,ignored:true,status:202,reason:event.reasonCode};
 if(!canonical(event))return deny(400,"webhook_event_invalid");
 let order;try{order=await getCommerceOrderByProviderCheckout({db,provider:adapter.provider,providerAccountId:expectedProviderAccountId,environment:expectedEnvironment,providerCheckoutId:event.providerCheckoutId});}catch{return deny(503,"webhook_order_lookup_unavailable");}
 if(!order)return deny(404,"webhook_checkout_not_found");
 if(!STATES[event.eventType].includes(order.status)){
  let prior;try{prior=await db.prepare("SELECT event_id FROM payment_events WHERE provider=? AND event_id=?").bind(adapter.provider,event.eventId).first();}catch{return deny(503,"webhook_event_lookup_unavailable");}
  if(!prior)return deny(409,"webhook_order_state_not_applicable");
 }
 if(event.currency!==order.currency)return deny(409,"webhook_currency_mismatch");
 if(event.amountMinor!==undefined&&event.amountMinor!==order.amountMinor)return deny(409,"webhook_amount_mismatch");
 if(event.refundAmountMinor!==undefined&&event.refundAmountMinor>order.amountMinor)return deny(409,"webhook_refund_amount_invalid");
 let digest;try{digest=await globalThis.crypto.subtle.digest("SHA-256",body.raw);}catch{return deny(503,"webhook_digest_unavailable");}
 const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
 const normalized={schemaVersion:"1.0.0",provider:adapter.provider,providerAccountId:expectedProviderAccountId,environment:expectedEnvironment,
  eventId:event.eventId,eventType:event.eventType,orderId:order.orderId,occurredAt:event.occurredAt,receivedAt:new Date(now).toISOString(),
  payloadSha256:hash,processingStatus:"received",...(event.amountMinor===undefined?{}:{amountMinor:event.amountMinor}),
  ...(event.refundAmountMinor===undefined?{}:{refundAmountMinor:event.refundAmountMinor}),currency:event.currency};
 let result;try{result=await recordPaymentEvent({db,event:normalized});}catch{return deny(503,"webhook_event_persistence_unavailable");}
 if(!result.recorded)return deny(result.reason==="payment_event_identity_conflict"?409:503,result.reason||"webhook_event_persistence_failed");
 return {accepted:true,status:202,duplicate:result.duplicate===true,eventId:event.eventId,orderId:order.orderId,processingStatus:result.processingStatus};
}

import test from "node:test";
import assert from "node:assert/strict";
import {selectPreviewUrl,resolvePreview} from "../scripts/resolve-cloudflare-preview.mjs";
const sha="2e3ae22ddde146eb63f2ee730004afee0a7cbc6f";
const comment=rows=>({body:"[cloudflare-bot-data]: #"+Buffer.from(JSON.stringify({version:2,rows})).toString("base64")});
test("selects only exact-SHA Cloudflare Preview deployments",()=>{
 const comments=[comment([{commit_hash:"a".repeat(40),deployment_urls:["https://old.workers.dev"]}]),comment([{commit_hash:sha,deployment_urls:["https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev"]}])];
 assert.equal(selectPreviewUrl(comments,sha),"https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev");
 assert.throws(()=>selectPreviewUrl(comments,sha.slice(0,7)),/40-character/);
});
test("rejects production, insecure and non-workers.dev URLs",()=>{
 const comments=[comment([{commit_hash:sha,deployment_urls:["https://blueprint-atlas.yqhgry.workers.dev","http://unsafe.workers.dev","https://example.com"]}])];
 assert.equal(selectPreviewUrl(comments,sha),null);
});
test("ignores malformed and unrelated comments",()=>{
 assert.equal(selectPreviewUrl([{body:"https://fake.workers.dev"},{body:"[cloudflare-bot-data]: #broken"}],sha),null);
});
test("waits for the exact-SHA Workers Builds check before resolving its deployment comment", async () => {
 const body=comment([{commit_hash:sha,status:"Deployed",deployment_urls:["https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev"]}]);
 let checkCalls=0,commentCalls=0;
 const result=await resolvePreview({repository:"yqh-core/blueprint-atlas",prNumber:69,expectedCommit:sha,token:"test",buildAttempts:2,buildIntervalMs:0,commentAttempts:2,commentIntervalMs:0,fetchImpl:async(url,options)=>{
  assert.equal(options.headers.authorization,"Bearer test");
  if(url.includes("/check-runs?per_page=100")){
   checkCalls++;
   assert.ok(url.includes(sha));
   return {ok:true,json:async()=>({check_runs:[{name:"Workers Builds: blueprint-atlas",head_sha:sha,status:checkCalls===1?"in_progress":"completed",conclusion:checkCalls===1?null:"success",started_at:"2026-12-05T16:00:00Z"}]})};
  }
  if(url.includes("/issues/69/comments?per_page=100")){
   commentCalls++;
   return {ok:true,json:async()=>commentCalls===1?[]:[body]};
  }
  throw new Error("Unexpected API route: "+url);
 }});
 assert.equal(result,"https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev");
 assert.equal(checkCalls,2);
 assert.equal(commentCalls,2);
});
test("fails closed when the exact-SHA Workers Build fails",async()=>{
 let commentCalls=0;
 await assert.rejects(resolvePreview({repository:"yqh-core/blueprint-atlas",prNumber:69,expectedCommit:sha,token:"test",buildAttempts:1,commentAttempts:1,fetchImpl:async(url)=>{
  if(url.includes("/check-runs?per_page=100"))return{ok:true,json:async()=>({check_runs:[{name:"Workers Builds: blueprint-atlas",head_sha:sha,status:"completed",conclusion:"failure"}]})};
  if(url.includes("/issues/69/comments"))commentCalls++;
  throw new Error("Unexpected API route after failed build: "+url);
 }}),/concluded failure/);
 assert.equal(commentCalls,0);
});
test("fails closed for short SHA and missing token",async()=>{
 assert.throws(()=>selectPreviewUrl([],sha.slice(0,7)),/40-character/);
 await assert.rejects(resolvePreview({repository:"yqh-core/blueprint-atlas",prNumber:69,expectedCommit:sha}),/GITHUB_TOKEN/);
});

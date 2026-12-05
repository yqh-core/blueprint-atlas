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
test("resolves after reading exact PR deployment comment",async()=>{
 const body=comment([{commit_hash:sha,deployment_urls:["https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev"]}]);
 const result=await resolvePreview({repository:"yqh-core/blueprint-atlas",prNumber:69,expectedCommit:sha,token:"test",attempts:1,fetchImpl:async(url,options)=>{assert.match(url,/issues\/69\/comments/);assert.equal(options.headers.authorization,"Bearer test");return{ok:true,json:async()=>[body]};}});
 assert.equal(result,"https://a1bd60ee-blueprint-atlas.yqhgry.workers.dev");
});
test("fails closed for short SHA and missing token",async()=>{
 assert.throws(()=>selectPreviewUrl([],sha.slice(0,7)),/40-character/);
 await assert.rejects(resolvePreview({repository:"yqh-core/blueprint-atlas",prNumber:69,expectedCommit:sha}),/GITHUB_TOKEN/);
});

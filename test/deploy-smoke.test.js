import { blueprints } from "../src/catalog.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { verifyDeployment } from "../scripts/deploy-smoke.mjs";

const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const html=(title,body="")=>`<!doctype html><html><head><title>${title}</title>${body}</head><body></body></html>`;
const ids=["json-workbench","devtool-launch-kit","micro-saas-marketing-kit","service-agency-leadgen-kit","commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio","forma-modular-desk-configurator","tracepath-api-lifecycle-explainer"];
const detailIds=["json-workbench","devtool-launch-kit","micro-saas-marketing-kit","service-agency-leadgen-kit","commerce-store","analytics-dashboard","local-booking","creator-portfolio","forma-modular-desk-configurator","tracepath-api-lifecycle-explainer"];
const titles=["JSON Workbench","Developer Tool Launch Kit","Micro-SaaS Marketing Kit","Service & Agency Lead Generation Kit","FORMA Objects Commerce Storefront","Northstar Operations Dashboard","Stillpoint Studio Appointment Booking","Aster Studio Creative Portfolio","FORMA Modular Desk Configurator","Tracepath — API Request Lifecycle Explorer"];
const demoTitles=["JSON Workbench","Hookscope","SignalDesk","Northline Studio","FORMA","Northstar Ops","Stillpoint Studio","Aster Studio","FORMA Modular Desk Configurator","Tracepath — API Request Lifecycle Explorer"];
const configuratorAssetRoutes = {
  "/blueprints/forma-modular-desk-configurator/core.js": ["text/javascript; charset=utf-8", "export function calculatePrice(){} export function validateConfiguration(){}"],
  "/blueprints/forma-modular-desk-configurator/app.js": ["text/javascript; charset=utf-8", "document.getElementById('save-config'); document.getElementById('export-json');"],
  "/blueprints/forma-modular-desk-configurator/styles.css": ["text/css; charset=utf-8", "@media(max-width:700px){} @media(prefers-reduced-motion:reduce){}"],
  "/blueprints/tracepath-api-lifecycle-explainer/core.js": ["text/javascript; charset=utf-8", "export const SCENARIOS={} export function buildExport(){}"],
  "/blueprints/tracepath-api-lifecycle-explainer/app.js": ["text/javascript; charset=utf-8", "data-scenario waterfall"],
  "/blueprints/tracepath-api-lifecycle-explainer/styles.css": ["text/css; charset=utf-8", "@media(max-width:600px){} @media(prefers-reduced-motion:reduce){}"]
};

const previewAssetRoutes = Object.fromEntries(
  ["commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio"].flatMap(slug => ["desktop", "mobile"].map(size => [
    `/assets/previews/${slug}-${size}.webp`,
    ["image/webp; charset=binary", Buffer.alloc(2048, 1)]
  ]))
);

async function withServer(handler,callback){
 const server=createServer(handler);await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
 const address=server.address();try{await callback(`http://127.0.0.1:${address.port}/`);}finally{await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}
}

test("deployment smoke verifies all ten kits, canonical URLs, sitemap and frame policy",async()=>{
 await withServer((request,response)=>{
  const origin=`http://${request.headers.host}`,canonical=path=>`<link rel="canonical" href="${origin}${path}">`;
  const publicPaths=["/","/methodology","/compare/",...detailIds.map(id=>`/blueprint/${id}/`)];
  const sitemap=`<?xml version="1.0"?><urlset>${publicPaths.map(path=>`<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>`;
  const routes={
   "/":["text/html; charset=utf-8",html("Blueprint Atlas",canonical("/"))],
   "/methodology":["text/html; charset=utf-8",html("Build methodology",canonical("/methodology"))],
   "/compare/":["text/html; charset=utf-8",html("Compare kits",canonical("/compare/")+"BUYER DECISION WORKSPACE Check fit before features <script src=\"/compare/comparison.js\"></script>")],
   "/compare/comparison.js":["text/javascript; charset=utf-8","fetch(\"/compare/comparison.json\");window.addEventListener(String.fromCharCode(108,111,97,100),function(){window.comparisonReady=true;});"],
   "/compare/comparison.json":["application/json; charset=utf-8",JSON.stringify({packages:Array.from({length:10},(_,i)=>({id:String(i)})),matrix:Array.from({length:18},(_,i)=>({id:String(i)}))})],
   "/src/app.js":["text/javascript; charset=utf-8","preview-demo-frame dialog-live-preview-frame"],
   "/src/catalog.mjs":["text/javascript; charset=utf-8","previewMode live-embed forma-modular-desk-configurator tracepath-api-lifecycle-explainer"],
   "/sitemap.xml":["application/xml; charset=utf-8",sitemap],
   "/BUILD-INFO.txt":["text/plain; charset=utf-8","Blueprint Atlas static build\nSource commit: test-commit\nBuild branch: main"],
   "/robots.txt":["text/plain; charset=utf-8",`User-agent: *\nAllow: /\n`],
   "/llms.txt":["text/plain; charset=utf-8","Runnable packages — automated-verified\nConcept briefs — not runnable"],
   "/llms-full.txt":["text/plain; charset=utf-8","Full machine-readable catalogue\n## Rights"],
   ...previewAssetRoutes,
   ...configuratorAssetRoutes
  };
  blueprints.forEach(item=>{routes[`/blueprint/${item.id}.md`]=["text/markdown; charset=utf-8",`# ${item.title}\n\n## Evidence\n\n## Rights`];});
  ids.forEach((id,i)=>{
   routes[`/blueprints/${id}/`]=["text/html; charset=utf-8",html(demoTitles[i]),{"x-frame-options":"SAMEORIGIN","content-security-policy":"frame-ancestors 'self'"}];
   routes[`/blueprints/${id}/manifest.json`]=["application/json; charset=utf-8",JSON.stringify({id,evidence:{level:"automated-verified"}})];
   routes[`/blueprint/${detailIds[i]}/`]=["text/html; charset=utf-8",html(`${escapeHtml(titles[i])} — Blueprint Atlas`,canonical(`/blueprint/${detailIds[i]}/`)+'<section id="buyer-fit"></section><section id="production-handoff"></section>')];
  });
   if(request.url==="/methodology.html"){response.writeHead(307,{"location":"/methodology"});response.end();return;}
   const route=routes[request.url];if(!route){response.writeHead(404);response.end("not found");return;}
   response.writeHead(200,{"content-type":route[0],...(route[2]||{})});response.end(route[1]);
 },async siteUrl=>{
  const checked=await verifyDeployment(siteUrl);
  assert.equal(checked.length,70);
  const productionOrigin="https://blueprint-atlas.yqhgry.workers.dev";
  const localOrigin=new URL(siteUrl).origin;
  const previewFetch=async(url,init)=>{
   const response=await fetch(url,init);
   const pathname=new URL(url).pathname;
   const headers=new Headers(response.headers);
   headers.delete("content-length");
   if(pathname==="/robots.txt")return new Response("User-agent: *\nDisallow: /\n",{status:200,headers});
   if(pathname==="/sitemap.xml"){
    const body=(await response.text()).replaceAll(localOrigin,productionOrigin);
    return new Response(body,{status:response.status,headers});
   }
   if((headers.get("content-type")||"").includes("text/html")){
    const body=(await response.text()).replaceAll(localOrigin,productionOrigin).replace("</head>",'<meta name="robots" content="noindex,follow"></head>');
    return new Response(body,{status:response.status,headers});
   }
   return response;
  };
  const preview=await verifyDeployment(siteUrl,previewFetch,{mode:"preview",productionOrigin});
  assert.equal(preview.length,70);
 });
});

test("deployment smoke rejects an unverified package manifest",async()=>{
 await withServer((request,response)=>{
  const routes={
   ...previewAssetRoutes,
   "/":["text/html; charset=utf-8",html("Blueprint Atlas")],
   "/methodology":["text/html; charset=utf-8",html("Build methodology")],
   "/compare/":["text/html; charset=utf-8",html("Compare kits",`<link rel="canonical" href="http://127.0.0.1:${request.headers.host}/compare/">BUYER DECISION WORKSPACE Check fit before features <script src="/compare/comparison.js"></script>`)],
   "/compare/comparison.js":["text/javascript; charset=utf-8","fetch(\"/compare/comparison.json\");window.addEventListener(String.fromCharCode(108,111,97,100),function(){window.comparisonReady=true;});"],
   "/compare/comparison.json":["application/json; charset=utf-8",JSON.stringify({packages:Array.from({length:9},(_,i)=>({id:String(i)})),matrix:Array.from({length:18},(_,i)=>({id:String(i)}))})],
   "/src/app.js":["text/javascript; charset=utf-8","preview-demo-frame dialog-live-preview-frame"],
   "/src/catalog.mjs":["text/javascript; charset=utf-8","previewMode live-embed forma-modular-desk-configurator tracepath-api-lifecycle-explainer"],
   "/blueprints/json-workbench/":["text/html; charset=utf-8",html("JSON Workbench"),{"x-frame-options":"SAMEORIGIN","content-security-policy":"frame-ancestors 'self'"}],
   "/blueprints/json-workbench/manifest.json":["application/json; charset=utf-8",JSON.stringify({id:"json-workbench",evidence:{level:"built"}})]
  };
   if(request.url==="/methodology.html"){response.writeHead(307,{"location":"/methodology"});response.end();return;}
   const route=routes[request.url];response.writeHead(route?200:404,route?{"content-type":route[0],...(route[2]||{})}:{});response.end(route?route[1]:"not found");
 },async siteUrl=>{await assert.rejects(verifyDeployment(siteUrl),/failed its content\/evidence assertion/);});
});

test("deployment smoke rejects insecure remote HTTP URLs",async()=>{
 await assert.rejects(verifyDeployment("http://example.com"),/must use HTTPS/);
});

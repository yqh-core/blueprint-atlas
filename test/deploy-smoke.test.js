import { blueprints } from "../src/catalog.mjs";
import { deploymentPackages, deploymentRoutePaths, verifyDeployment } from "../scripts/deploy-smoke.mjs";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const html=(title,body="")=>`<!doctype html><html><head><title>${title}</title>${body}</head><body></body></html>`;
const ids = deploymentPackages.map(item => item.id);
const detailIds = deploymentPackages.map(item => item.detailId || item.id);
const sourceManifest = JSON.parse(await readFile(new URL("../assets/package-source-manifest.json", import.meta.url), "utf8"));
const wranglerConfig = JSON.parse(await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"));
const configuratorAssetRoutes = {
  "/blueprints/forma-modular-desk-configurator/core.js": ["text/javascript; charset=utf-8", "export function calculatePrice(){} export function validateConfiguration(){}"],
  "/blueprints/forma-modular-desk-configurator/app.js": ["text/javascript; charset=utf-8", "document.getElementById('save-config'); document.getElementById('export-json');"],
  "/blueprints/forma-modular-desk-configurator/styles.css": ["text/css; charset=utf-8", "@media(max-width:700px){} @media(prefers-reduced-motion:reduce){}"],
  "/blueprints/tracepath-api-lifecycle-explainer/core.js": ["text/javascript; charset=utf-8", "export const SCENARIOS={} export function buildExport(){}"],
  "/blueprints/tracepath-api-lifecycle-explainer/app.js": ["text/javascript; charset=utf-8", "data-scenario waterfall"],
  "/blueprints/tracepath-api-lifecycle-explainer/styles.css": ["text/css; charset=utf-8", "@media(max-width:600px){} @media(prefers-reduced-motion:reduce){}"]
};

const fieldnotePwaRoutes = {
  "/blueprints/fieldnote-pwa/manifest.webmanifest": ["application/manifest+json; charset=utf-8", JSON.stringify({
    name: "Fieldnote — Offline Worklog",
    short_name: "Fieldnote",
    start_url: "./",
    scope: "./",
    display: "standalone",
    icons: [
      { src: "icons/icon-192.svg", sizes: "192x192", type: "image/svg+xml" },
      { src: "icons/icon-512.svg", sizes: "512x512", type: "image/svg+xml" }
    ]
  })],
  "/blueprints/fieldnote-pwa/sw.js": ["text/javascript; charset=utf-8", "const CACHE_NAME='fieldnote-shell-v1'; const SHELL_FILES=['./','./index.html','./offline.html']; self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL_FILES)))); self.clients.claim(); self.skipWaiting(); self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()}); self.addEventListener('fetch',event=>{if(event.request.mode===\"navigate\")return caches.match(event.request)||caches.match('./offline.html')});"],
  "/blueprints/fieldnote-pwa/app.js": ["text/javascript; charset=utf-8", "indexedDB.open('fieldnote'); addEventListener('beforeinstallprompt',()=>{}); function exportData(){}"],
  "/blueprints/fieldnote-pwa/styles.css": ["text/css; charset=utf-8", "@media(max-width:700px){} @media(prefers-reduced-motion:reduce){}"],
  "/blueprints/fieldnote-pwa/offline": ["text/html; charset=utf-8", html("Offline — Fieldnote", "No signal. No problem. Return to Fieldnote")],
  "/blueprints/fieldnote-pwa/icons/icon-192.svg": ["image/svg+xml; charset=utf-8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"></svg>'],
  "/blueprints/fieldnote-pwa/icons/icon-512.svg": ["image/svg+xml; charset=utf-8", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"></svg>']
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

test("deployment package inventory matches the source manifest and route definitions are unique", () => {
  assert.deepEqual(ids.slice().sort(), Object.keys(sourceManifest.packageSummaries).sort());
  assert.equal(deploymentRoutePaths.length, new Set(deploymentRoutePaths).size);
  assert.ok(deploymentRoutePaths.includes("/blueprints/fieldnote-pwa/offline"));
  assert.ok(!deploymentRoutePaths.includes("/blueprints/fieldnote-pwa/offline.html"));
});

test("Worker keeps the canonical custom domain, workers.dev rollback and Preview URL hosts enabled", () => {
  assert.equal(wranglerConfig.workers_dev, true);
  assert.equal(wranglerConfig.preview_urls, true);
  assert.deepEqual(
    wranglerConfig.routes.filter(route => route.custom_domain).map(route => route.pattern),
    ["blueprint.digdevbox.com"]
  );
});

test("deployment smoke verifies runnable kits, Fieldnote clean URLs, canonical URLs, sitemap and frame policy",async()=>{
 await withServer((request,response)=>{
  const origin=`http://${request.headers.host}`,canonical=path=>`<link rel="canonical" href="${origin}${path}">`;
  const publicPaths=["/","/methodology","/compare/",...detailIds.map(id=>`/blueprint/${id}/`)];
  const sitemap=`<?xml version="1.0"?><urlset>${publicPaths.map(path=>`<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>`;
  const routes={
   "/":["text/html; charset=utf-8",html("Blueprint Atlas",canonical("/"))],
   "/methodology":["text/html; charset=utf-8",html("Build methodology",canonical("/methodology"))],
   "/compare/":["text/html; charset=utf-8",html("Compare kits",canonical("/compare/")+"BUYER DECISION WORKSPACE Check fit before features <script src=\"/compare/comparison.js\"></script>")],
   "/compare/comparison.js":["text/javascript; charset=utf-8","fetch(\"/compare/comparison.json\");window.addEventListener(String.fromCharCode(108,111,97,100),function(){window.comparisonReady=true;});"],
   "/compare/comparison.json":["application/json; charset=utf-8",JSON.stringify({packages:deploymentPackages.map(item=>({id:item.id})),matrix:Array.from({length:18},(_,i)=>({id:String(i)}))})],
   "/src/app.js":["text/javascript; charset=utf-8","preview-demo-frame dialog-live-preview-frame"],
   "/src/catalog.mjs":["text/javascript; charset=utf-8","previewMode live-embed forma-modular-desk-configurator tracepath-api-lifecycle-explainer"],
   "/sitemap.xml":["application/xml; charset=utf-8",sitemap],
   "/BUILD-INFO.txt":["text/plain; charset=utf-8","Blueprint Atlas static build\nSource commit: test-commit\nBuild branch: main"],
   "/robots.txt":["text/plain; charset=utf-8",`User-agent: *\nAllow: /\n`],
   "/llms.txt":["text/plain; charset=utf-8","Runnable packages — automated-verified\nConcept briefs — not runnable"],
   "/llms-full.txt":["text/plain; charset=utf-8","Full machine-readable catalogue\n## Rights"],
   ...previewAssetRoutes,
   ...configuratorAssetRoutes,
   ...fieldnotePwaRoutes
  };
  blueprints.forEach(item=>{routes[`/blueprint/${item.id}.md`]=["text/markdown; charset=utf-8",`# ${item.title}\n\n## Evidence\n\n## Rights`];});
  deploymentPackages.forEach(item=>{
   const {id,title,demoTitle}=item;
   const detailId=item.detailId||id;
   routes[`/blueprints/${id}/`]=["text/html; charset=utf-8",html(demoTitle),{"x-frame-options":"SAMEORIGIN","content-security-policy":"frame-ancestors 'self'"}];
   routes[`/blueprints/${id}/manifest.json`]=["application/json; charset=utf-8",JSON.stringify({id,evidence:{level:"automated-verified"}})];
   routes[`/blueprint/${detailId}/`]=["text/html; charset=utf-8",html(`${escapeHtml(title)} — Blueprint Atlas`,canonical(`/blueprint/${detailId}/`)+'<section id="buyer-fit"></section><section id="production-handoff"></section>')];
  });
   if(request.url==="/methodology.html"){response.writeHead(307,{"location":"/methodology"});response.end();return;}
   if(request.url==="/blueprints/fieldnote-pwa/offline.html"){response.writeHead(307,{"location":"/blueprints/fieldnote-pwa/offline"});response.end();return;}
   const route=routes[request.url];if(!route){response.writeHead(404);response.end("not found");return;}
   response.writeHead(200,{"content-type":route[0],...(route[2]||{})});response.end(route[1]);
 },async siteUrl=>{
  const checked=await verifyDeployment(siteUrl);
  assert.deepEqual(checked, deploymentRoutePaths);
  const productionOrigin="https://blueprint.digdevbox.com";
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
  assert.deepEqual(preview, deploymentRoutePaths);
  const aliasFetch=async(url,init)=>{
   const response=await fetch(url,init);
   const pathname=new URL(url).pathname;
   const headers=new Headers(response.headers);
   headers.delete("content-length");
   if(pathname==="/sitemap.xml"){
    const body=(await response.text()).replaceAll(localOrigin,productionOrigin);
    return new Response(body,{status:response.status,headers});
   }
   if((headers.get("content-type")||"").includes("text/html")){
    const body=(await response.text()).replaceAll(localOrigin,productionOrigin);
    return new Response(body,{status:response.status,headers});
   }
   return response;
  };
  const alias=await verifyDeployment(siteUrl,aliasFetch,{mode:"alias",productionOrigin});
  assert.deepEqual(alias, deploymentRoutePaths);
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
   "/compare/comparison.json":["application/json; charset=utf-8",JSON.stringify({packages:deploymentPackages.map(item=>({id:item.id})),matrix:Array.from({length:18},(_,i)=>({id:String(i)}))})],
   "/src/app.js":["text/javascript; charset=utf-8","preview-demo-frame dialog-live-preview-frame"],
   "/src/catalog.mjs":["text/javascript; charset=utf-8","previewMode live-embed forma-modular-desk-configurator tracepath-api-lifecycle-explainer"],
   "/blueprints/json-workbench/":["text/html; charset=utf-8",html("JSON Workbench"),{"x-frame-options":"SAMEORIGIN","content-security-policy":"frame-ancestors 'self'"}],
   "/blueprints/json-workbench/manifest.json":["application/json; charset=utf-8",JSON.stringify({id:"json-workbench",evidence:{level:"built"}})]
  };
   if(request.url==="/methodology.html"){response.writeHead(307,{"location":"/methodology"});response.end();return;}
   const route=routes[request.url];response.writeHead(route?200:404,route?{"content-type":route[0],...(route[2]||{})}:{});response.end(route?route[1]:"not found");
 },async siteUrl=>{await assert.rejects(verifyDeployment(siteUrl),/json-workbench\/manifest\.json failed its content\/evidence assertion/);});
});

test("deployment smoke rejects insecure remote HTTP URLs",async()=>{
 await assert.rejects(verifyDeployment("http://example.com"),/must use HTTPS/);
});

import { blueprints } from "../src/catalog.mjs";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const deploymentPackages = [
  {id:"json-workbench",title:"JSON Workbench",demoTitle:"JSON Workbench"},
  {id:"devtool-launch-kit",title:"Developer Tool Launch Kit",demoTitle:"Hookscope"},
  {id:"micro-saas-marketing-kit",title:"Micro-SaaS Marketing Kit",demoTitle:"SignalDesk"},
  {id:"service-agency-leadgen-kit",title:"Service & Agency Lead Generation Kit",demoTitle:"Northline Studio"},
  {id:"commerce-storefront",detailId:"commerce-store",title:"FORMA Objects Commerce Storefront",demoTitle:"FORMA"},
  {id:"operations-dashboard",detailId:"analytics-dashboard",title:"Northstar Operations Dashboard",demoTitle:"Northstar Ops"},
  {id:"appointment-booking",detailId:"local-booking",title:"Stillpoint Studio Appointment Booking",demoTitle:"Stillpoint Studio"},
  {id:"creative-portfolio",detailId:"creator-portfolio",title:"Aster Studio Creative Portfolio",demoTitle:"Aster Studio"},
  {id:"forma-modular-desk-configurator",detailId:"forma-modular-desk-configurator",title:"FORMA Modular Desk Configurator",demoTitle:"FORMA Modular Desk Configurator"},
  {id:"tracepath-api-lifecycle-explainer",detailId:"tracepath-api-lifecycle-explainer",title:"Tracepath — API Request Lifecycle Explorer",demoTitle:"Tracepath — API Request Lifecycle Explorer"},
  {id:"fieldnote-pwa",detailId:"fieldnote-pwa",title:"Fieldnote — Offline Worklog",demoTitle:"Fieldnote — Offline Worklog"}
];
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const routes = [
  {path:"/",contentType:"text/html",validate:body=>body.includes("<title>Blueprint Atlas")},
  {path:"/methodology",contentType:"text/html",validate:body=>body.includes("Build methodology")},
  {path:"/compare/",contentType:"text/html",validate:body=>body.includes("BUYER DECISION WORKSPACE")&&body.includes("Check fit before features")&&body.includes("/compare/comparison.js")},
  {path:"/compare/comparison.js",contentType:"text/javascript",validate:body=>body.includes('fetch("/compare/comparison.json")')&&body.includes("addEventListener")},
  {path:"/compare/comparison.json",contentType:"application/json",validate:body=>{const data=JSON.parse(body);return data.packages.length===deploymentPackages.length&&data.matrix.length===18;}},
  {path:"/src/app.js",contentType:"text/javascript",validate:body=>body.includes("preview-demo-frame")&&body.includes("dialog-live-preview-frame")},
  {path:"/src/catalog.mjs",contentType:"text/javascript",validate:body=>body.includes("previewMode")&&body.includes("live-embed")&&body.includes("forma-modular-desk-configurator")&&body.includes("tracepath-api-lifecycle-explainer")},
  ...deploymentPackages.flatMap(item=>[
    {path:`/blueprints/${item.id}/`,contentType:"text/html",validate:body=>body.includes(`<title>${item.demoTitle}`)},
    {path:`/blueprints/${item.id}/manifest.json`,contentType:"application/json",validate:body=>{const m=JSON.parse(body);return m.id===item.id&&m.evidence?.level==="automated-verified";}},
    {path:`/blueprint/${item.detailId||item.id}/`,contentType:"text/html",validate:body=>body.includes(`<title>${escapeHtml(item.title)} — Blueprint Atlas`)&&body.includes('id="buyer-fit"')&&body.includes('id="production-handoff"')}
  ]),
    {path:"/blueprints/forma-modular-desk-configurator/core.js",contentType:"text/javascript",validate:body=>body.includes("calculatePrice")&&body.includes("validateConfiguration")},
  {path:"/blueprints/forma-modular-desk-configurator/app.js",contentType:"text/javascript",validate:body=>body.includes("save-config")&&body.includes("export-json")},
  {path:"/blueprints/forma-modular-desk-configurator/styles.css",contentType:"text/css",validate:body=>body.includes("@media(max-width:700px)")&&body.includes("prefers-reduced-motion")},
  {path:"/blueprints/tracepath-api-lifecycle-explainer/core.js",contentType:"text/javascript",validate:body=>body.includes("SCENARIOS")&&body.includes("buildExport")},
  {path:"/blueprints/tracepath-api-lifecycle-explainer/app.js",contentType:"text/javascript",validate:body=>body.includes("data-scenario")&&body.includes("waterfall")},
  {path:"/blueprints/tracepath-api-lifecycle-explainer/styles.css",contentType:"text/css",validate:body=>body.includes("prefers-reduced-motion")&&body.includes("@media")},
  {path:"/blueprints/fieldnote-pwa/manifest.webmanifest",contentType:"application/manifest+json",validate:body=>{const manifest=JSON.parse(body);return manifest.display==="standalone"&&manifest.icons.some(icon=>icon.sizes==="192x192")&&manifest.icons.some(icon=>icon.sizes==="512x512");}},
  {path:"/blueprints/fieldnote-pwa/sw.js",contentType:"text/javascript",validate:body=>body.includes("CACHE_NAME")&&body.includes("cache.addAll(SHELL_FILES)")&&body.includes("self.clients.claim()")&&body.includes('request.mode==="navigate"')&&body.includes("offline.html")&&body.includes("SKIP_WAITING")},
  {path:"/blueprints/fieldnote-pwa/app.js",contentType:"text/javascript",validate:body=>body.includes("indexedDB.open")&&body.includes("beforeinstallprompt")&&body.includes("exportData")},
  {path:"/blueprints/fieldnote-pwa/styles.css",contentType:"text/css",validate:body=>body.includes("prefers-reduced-motion")&&body.includes("@media(max-width:700px)")},
  {path:"/blueprints/fieldnote-pwa/offline",contentType:"text/html",validate:body=>body.includes("No signal.")&&body.includes("Return to Fieldnote")},
  {path:"/blueprints/fieldnote-pwa/icons/icon-192.svg",contentType:"image/svg+xml",validate:body=>body.includes("<svg")&&body.includes('viewBox="0 0 192 192"')},
  {path:"/blueprints/fieldnote-pwa/icons/icon-512.svg",contentType:"image/svg+xml",validate:body=>body.includes("<svg")&&body.includes('viewBox="0 0 512 512"')},
  {path:"/llms.txt",contentType:"text/plain",validate:body=>body.includes("Runnable packages — automated-verified")&&body.includes("Concept briefs — not runnable")},
  {path:"/llms-full.txt",contentType:"text/plain",validate:body=>body.includes("Full machine-readable catalogue")&&body.includes("## Rights")},
  ...blueprints.map(item=>({path:`/blueprint/${item.id}.md`,contentType:"text/markdown",validate:body=>body.startsWith(`# ${item.title}`)&&body.includes("## Evidence")&&body.includes("## Rights")})),
  {path:"/sitemap.xml",contentType:"application/xml",validate:body=>body.includes("<urlset")},
  ...["commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio"].flatMap(slug=>["desktop","mobile"].map(size=>({path:`/assets/previews/${slug}-${size}.webp`,contentType:"image/webp",binary:true,validate:bytes=>bytes.byteLength>1024}))),
  {path:"/robots.txt",contentType:"text/plain",validate:body=>/^User-agent:\s*\*/im.test(body)},
  {path:"/BUILD-INFO.txt",contentType:"text/plain",validate:body=>body.includes("Source commit:")&&body.includes("Build branch:")}
];

export const deploymentRoutePaths = Object.freeze(routes.map(route=>route.path));

async function waitForExpectedBuild(base,fetchImpl,expectedCommit){
 if(!expectedCommit)return;
 let lastObserved="BUILD-INFO.txt not available";
 for(let attempt=1;attempt<=10;attempt++){
  try{
   const response=await fetchImpl(new URL("/BUILD-INFO.txt",base),{signal:AbortSignal.timeout(10000)});
   if(response.status===200){
    const info=await response.text();
    if(info.includes(`Source commit: ${expectedCommit}`)){
     console.log(`Confirmed deployed source commit: ${expectedCommit}`);
     return;
    }
    lastObserved=info.trim().replace(/\s+/g," ").slice(0,240);
   }else lastObserved=`BUILD-INFO.txt returned HTTP ${response.status}`;
  }catch(error){lastObserved=error.message;}
  if(attempt<10)await new Promise(resolve=>setTimeout(resolve,10000));
 }
 throw new Error(`Timed out waiting for deployed commit ${expectedCommit}. Last observed: ${lastObserved}`);
}

export async function verifyDeployment(siteUrl,fetchImpl=fetch,options={}){
 const base=new URL(siteUrl);
 const mode=options.mode||process.env.DEPLOY_SMOKE_MODE||"production";
 assert.ok(["production","preview","alias"].includes(mode),"unsupported deployment smoke mode: "+mode);
 const productionOrigin=new URL(options.productionOrigin||process.env.PRODUCTION_ORIGIN||"https://blueprint.digdevbox.com").origin;
 const canonicalOrigin=mode==="preview"||mode==="alias"?productionOrigin:base.origin;
 assert.ok(["https:","http:"].includes(base.protocol),"site URL must use HTTP or HTTPS");
 assert.ok(base.protocol==="https:"||["localhost","127.0.0.1"].includes(base.hostname),"non-local deployment URLs must use HTTPS");
 await waitForExpectedBuild(base,fetchImpl,process.env.EXPECTED_DEPLOY_COMMIT);
 const checked=[];
 const failures=[];
 for(const route of routes){
  try{
   const response=await fetchImpl(new URL(route.path,base),{signal:AbortSignal.timeout(10000)});
   const contentType=response.headers.get("content-type")||"";
   if(response.status!==200){
    failures.push(`${route.path}: HTTP ${response.status} (content-type: ${contentType||"missing"})`);
    continue;
   }
   assert.ok(contentType.includes(route.contentType),`${route.path} should return ${route.contentType} (received ${contentType||"missing"})`);
   const body=route.binary?await response.arrayBuffer():await response.text();
   if(route.path==="/BUILD-INFO.txt")console.log(`Deployed build metadata:\n${body.trim()}`);
   if(route.path==="/robots.txt"&&mode==="preview"){
    assert.ok(/^Disallow:\s*\/\s*$/im.test(body)&&!/^Allow:\s*\/\s*$/im.test(body),"Preview robots.txt must block indexing with Disallow: /");
   }else if(route.path==="/robots.txt"&&(mode==="production"||mode==="alias")){
    assert.ok(/^Allow:\s*\/\s*$/im.test(body)&&!/^Disallow:\s*\/\s*$/im.test(body),"Production robots.txt must allow crawling and must not block the site");
   }else assert.ok(route.validate(body),route.path+" failed its content/evidence assertion");
   if(route.path.startsWith("/blueprints/")&&route.path.endsWith("/")){
    assert.equal((response.headers.get("x-frame-options")||"").toLowerCase(),"sameorigin","same-origin demo iframe must be allowed");
    assert.ok((response.headers.get("content-security-policy")||"").includes("frame-ancestors 'self'"),"demo CSP must allow same-origin embedding only");
   }
   checked.push(route.path);
  }catch(error){failures.push(`${route.path}: ${error.message}`);}
 }
 try{
  const legacyResponse=await fetchImpl(new URL("/methodology.html",base),{signal:AbortSignal.timeout(10000),redirect:"manual"});
  const location=(legacyResponse.headers.get("location")||"").trim();
  const targetPath=location?new URL(location,base).pathname:"";
  if((legacyResponse.status!==307&&legacyResponse.status!==308)||targetPath!=="/methodology"){
   failures.push(`/methodology.html: expected 307/308 redirect to /methodology (received HTTP ${legacyResponse.status}, location: ${location||"missing"})`);
  }
 }catch(error){failures.push(`/methodology.html redirect check: ${error.message}`);}
 try{
  const offlineResponse=await fetchImpl(new URL("/blueprints/fieldnote-pwa/offline.html",base),{signal:AbortSignal.timeout(10000),redirect:"manual"});
  const offlineLocation=(offlineResponse.headers.get("location")||"").trim();
  const offlineTarget=offlineLocation?new URL(offlineLocation,base):null;
  if(![307,308].includes(offlineResponse.status)||!offlineTarget||offlineTarget.origin!==base.origin||offlineTarget.pathname!=="/blueprints/fieldnote-pwa/offline"){
   failures.push(`/blueprints/fieldnote-pwa/offline.html: expected same-origin 307/308 redirect to /blueprints/fieldnote-pwa/offline (received HTTP ${offlineResponse.status}, location: ${offlineLocation||"missing"})`);
  }
 }catch(error){failures.push(`/blueprints/fieldnote-pwa/offline.html redirect check: ${error.message}`);}
 const canonicalPaths=["/","/methodology","/compare/",...deploymentPackages.map(item=>`/blueprint/${item.detailId||item.id}/`)];
 for(const route of canonicalPaths){
  try{
   const response=await fetchImpl(new URL(route,base),{signal:AbortSignal.timeout(10000)});
   if(response.status!==200){failures.push(`${route} canonical page: HTTP ${response.status}`);continue;}
   const body=await response.text();
   if(!body.includes(`rel="canonical" href="${canonicalOrigin}${route}"`))failures.push(route+": canonical URL does not match expected "+mode+" canonical origin ("+canonicalOrigin+")");
   if(mode==="preview"&&!/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']noindex,follow["'])[^>]*>/i.test(body))failures.push(route+": Preview page must declare meta robots noindex,follow");
   if((mode==="production"||mode==="alias")&&/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']noindex[^>]*>)[^>]*>/i.test(body))failures.push(route+": production page must not be marked noindex");
  }catch(error){failures.push(`${route} canonical check: ${error.message}`);}
 }
 try{
  const response=await fetchImpl(new URL("/sitemap.xml",base),{signal:AbortSignal.timeout(10000)});
  const sitemap=await response.text();
  if(response.status!==200)failures.push(`/sitemap.xml: HTTP ${response.status}`);
  else{
   for(const route of canonicalPaths)if(!sitemap.includes(`<loc>${canonicalOrigin}${route}</loc>`))failures.push(`sitemap missing ${canonicalOrigin}${route}`);
   const count=(sitemap.match(/<url>/g)||[]).length;
   if(count!==canonicalPaths.length)failures.push(`sitemap expected ${canonicalPaths.length} entries, received ${count}`);
  }
 }catch(error){failures.push(`/sitemap.xml: ${error.message}`);}
 try{
  const response=await fetchImpl(new URL("/robots.txt",base),{signal:AbortSignal.timeout(10000)});
  const robots=await response.text();
  if(response.status!==200)failures.push(`/robots.txt: HTTP ${response.status}`);
  else if(mode==="preview"){
   if(!/^Disallow:\s*\/\s*$/im.test(robots))failures.push("Preview robots.txt must disallow indexing");
   if(/^Allow:\s*\/\s*$/im.test(robots))failures.push("Preview robots.txt must not allow site-wide indexing");
  }else{
   if(/^Disallow:\s*\/\s*$/im.test(robots))failures.push("production robots.txt blocks the site");
   if(!/^Allow:\s*\/\s*$/im.test(robots))failures.push("production robots.txt must explicitly allow crawling");
  }
 }catch(error){failures.push(`/robots.txt: ${error.message}`);}
 if(failures.length)throw new Error(`Deployed smoke failed: ${checked.length}/${routes.length} routes passed.\n${failures.map(item=>"- "+item).join("\n")}`);
 return checked;
}
const invokedPath=process.argv[1]?pathToFileURL(resolve(process.argv[1])).href:"";
if(import.meta.url===invokedPath){
 const siteUrl=process.argv[2]||process.env.SITE_URL;
 if(!siteUrl){console.error("Usage: DEPLOY_SMOKE_MODE=preview|production npm run smoke:deployed -- https://deployment-host");process.exit(2);}
 try{
  const mode=process.env.DEPLOY_SMOKE_MODE||"production";
  const canonicalOrigin=(mode==="preview"||mode==="alias")?(process.env.PRODUCTION_ORIGIN||"https://blueprint.digdevbox.com"):new URL(siteUrl).origin;
  const checked=await verifyDeployment(siteUrl);
  console.log(`Deployed smoke passed: ${checked.length} routes plus ${mode} canonical, sitemap, robots and frame policy at ${new URL(siteUrl).origin} (canonical origin: ${canonicalOrigin})`);
 }
 catch(error){console.error(error);process.exit(1);}
}

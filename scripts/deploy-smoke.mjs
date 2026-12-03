import { blueprints } from "../src/catalog.mjs";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const packages = [
  {id:"json-workbench",title:"JSON Workbench",demoTitle:"JSON Workbench"},
  {id:"devtool-launch-kit",title:"Developer Tool Launch Kit",demoTitle:"Hookscope"},
  {id:"micro-saas-marketing-kit",title:"Micro-SaaS Marketing Kit",demoTitle:"SignalDesk"},
  {id:"service-agency-leadgen-kit",title:"Service & Agency Lead Generation Kit",demoTitle:"Northline Studio"}
];
const routes = [
  {path:"/",contentType:"text/html",validate:body=>body.includes("<title>Blueprint Atlas")},
  {path:"/methodology.html",contentType:"text/html",validate:body=>body.includes("Build methodology")},
  ...packages.flatMap(item=>[
    {path:`/blueprints/${item.id}/`,contentType:"text/html",validate:body=>body.includes(`<title>${item.demoTitle}`)},
    {path:`/blueprints/${item.id}/manifest.json`,contentType:"application/json",validate:body=>{const m=JSON.parse(body);return m.id===item.id&&m.evidence?.level==="automated-verified";}},
    {path:`/blueprint/${item.id}/`,contentType:"text/html",validate:body=>body.includes(`<title>${item.title} — Blueprint Atlas`)}
  ]),
  {path:"/llms.txt",contentType:"text/plain",validate:body=>body.includes("Runnable packages — automated-verified")&&body.includes("Concept briefs — not runnable")},
  {path:"/llms-full.txt",contentType:"text/plain",validate:body=>body.includes("Full machine-readable catalogue")&&body.includes("## Rights")},
  ...blueprints.map(item=>({path:`/blueprint/${item.id}.md`,contentType:"text/markdown",validate:body=>body.startsWith(`# ${item.title}`)&&body.includes("## Evidence")&&body.includes("## Rights")})),
  {path:"/sitemap.xml",contentType:"application/xml",validate:body=>body.includes("<urlset")},
  {path:"/robots.txt",contentType:"text/plain",validate:body=>body.includes("Sitemap:")}
];

export async function verifyDeployment(siteUrl,fetchImpl=fetch){
 const base=new URL(siteUrl);
 assert.ok(["https:","http:"].includes(base.protocol),"site URL must use HTTP or HTTPS");
 assert.ok(base.protocol==="https:"||["localhost","127.0.0.1"].includes(base.hostname),"non-local deployment URLs must use HTTPS");
 const checked=[];
 for(const route of routes){
  const response=await fetchImpl(new URL(route.path,base),{signal:AbortSignal.timeout(10000)});
  assert.equal(response.status,200,`${route.path} should return HTTP 200 (received ${response.status})`);
  assert.ok((response.headers.get("content-type")||"").includes(route.contentType),`${route.path} should return ${route.contentType}`);
  const body=await response.text();
  assert.ok(route.validate(body),`${route.path} failed its content/evidence assertion`);
  if(route.path.startsWith("/blueprints/")&&route.path.endsWith("/")){
   assert.equal((response.headers.get("x-frame-options")||"").toLowerCase(),"sameorigin","same-origin demo iframe must be allowed");
   assert.ok((response.headers.get("content-security-policy")||"").includes("frame-ancestors 'self'"),"demo CSP must allow same-origin embedding only");
  }
  checked.push(route.path);
 }
 const canonicalPaths=["/","/methodology.html",...packages.map(item=>`/blueprint/${item.id}/`)];
 for(const route of canonicalPaths){
  const body=await (await fetchImpl(new URL(route,base))).text();
  assert.ok(body.includes(`rel="canonical" href="${base.origin}${route}"`),`${route} canonical URL must use the production origin`);
 }
 const sitemap=await (await fetchImpl(new URL("/sitemap.xml",base))).text();
 for(const route of canonicalPaths)assert.ok(sitemap.includes(`<loc>${base.origin}${route}</loc>`),`sitemap must include ${route}`);
 assert.equal((sitemap.match(/<url>/g)||[]).length,canonicalPaths.length,"sitemap should contain the homepage, methodology and four verified details");
 const robots=await (await fetchImpl(new URL("/robots.txt",base))).text();
 assert.ok(robots.includes(`Sitemap: ${base.origin}/sitemap.xml`),"robots.txt must reference the canonical sitemap");
 assert.ok(!robots.includes("Disallow: /"),"production robots.txt must not block the site");
 return checked;
}
const invokedPath=process.argv[1]?pathToFileURL(resolve(process.argv[1])).href:"";
if(import.meta.url===invokedPath){
 const siteUrl=process.argv[2]||process.env.SITE_URL;
 if(!siteUrl){console.error("Usage: npm run smoke:deployed -- https://your-production-domain");process.exit(2);}
 try{const checked=await verifyDeployment(siteUrl);console.log(`Deployed smoke passed: ${checked.length} routes plus canonical, sitemap, robots and frame policy at ${new URL(siteUrl).origin}`);}
 catch(error){console.error(error);process.exit(1);}
}

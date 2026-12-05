import test from "node:test";
import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const writer=fileURLToPath(new URL("../scripts/write-release-manifest.mjs",import.meta.url));
const ids=["json-workbench","devtool-launch-kit","micro-saas-marketing-kit","service-agency-leadgen-kit","commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio","forma-modular-desk-configurator","tracepath-api-lifecycle-explainer"];
function sha256(content){return createHash("sha256").update(content).digest("hex");}
function blobSha1(content){return createHash("sha1").update("blob "+content.length+String.fromCharCode(0)).update(content).digest("hex");}
function canonicalize(value){if(Array.isArray(value))return "["+value.map(canonicalize).join(",")+"]";if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonicalize(value[k])).join(",")+"}";return JSON.stringify(value);}

async function runFixture({approval=false,status="approved",sourceMatch=true}={}){
 const cwd=await mkdtemp(path.join(tmpdir(),"blueprint-release-manifest-"));
 try{
  const assets=path.join(cwd,"assets"),blueprints=path.join(cwd,"blueprints"),output=path.join(cwd,"output");
  await Promise.all([mkdir(assets,{recursive:true}),mkdir(blueprints,{recursive:true}),mkdir(output,{recursive:true})]);
  const sourceCommit="a".repeat(40),sourceTreeSha="b".repeat(40);
  const sourceFiles=ids.map(id=>({path:"blueprints/"+id+"/README.md",packageId:id,mode:"100644",bytes:8,gitBlobSha1:"c".repeat(40)}));
  const sourceInventory={schemaVersion:"1.0.0",sourceCommit,sourceTreeSha,fileCount:10,totalBytes:80,packageSummaries:Object.fromEntries(ids.map(id=>[id,{fileCount:1,totalBytes:8}])),files:sourceFiles};
  await writeFile(path.join(assets,"package-source-manifest.json"),JSON.stringify(sourceInventory,null,2));
  for(const id of ids){
   await mkdir(path.join(blueprints,id),{recursive:true});
   const manifest={id,title:id,version:"0.1.0",provenance:{rights:{repositoryLicense:"All Rights Reserved",externalUse:"not granted"}},commercial:{commercialLicense:"not granted"}};
   await writeFile(path.join(blueprints,id,"manifest.json"),JSON.stringify(manifest));
   const zipName=id+"-v0.1.0.zip",bytes=Buffer.from("archive "+id);
   await writeFile(path.join(output,zipName),bytes);
   await writeFile(path.join(output,zipName+".sha256"),sha256(bytes)+"  "+zipName+"\n");
  }
  const env={...process.env,BLUEPRINT_PACKAGE_OUTPUT:output,BLUEPRINT_SOURCE_COMMIT:sourceCommit,BLUEPRINT_RELEASE_TAG:"atlas-2026.12.05"};
  let approvalBytes=null,approvalPath=null;
  if(approval){
   const relative="rights/approvals/fixture.json";
   const full=path.join(cwd,relative);
   await mkdir(path.dirname(full),{recursive:true});
   await mkdir(path.join(cwd,"rights","trust"),{recursive:true});
   await mkdir(path.join(cwd,"rights","revocations"),{recursive:true});
   const record={
    schemaVersion:"1.1.0",
    status,approvalId:"fixture-approval",approvedAt:"2026-12-05T00:00:00.000Z",licenseVersion:"1.0.0",
    approvedPackageIds:ids,
    sourceInventory:{path:"assets/package-source-manifest.json",sourceCommit:sourceMatch?sourceCommit:"d".repeat(40),sourceTreeSha,filesSha256:sha256(JSON.stringify(sourceFiles))}
   };
   const {publicKey,privateKey}=generateKeyPairSync("ed25519");
   const publicKeyPem=publicKey.export({type:"spki",format:"pem"});
   const fingerprint=createHash("sha256").update(publicKey.export({type:"spki",format:"der"})).digest("hex");
   await writeFile(path.join(cwd,"rights","trust","approval-keyring.json"),JSON.stringify({schemaVersion:"1.0.0",keys:[{keyId:"fixture-owner-key",algorithm:"Ed25519",publicKeyPem,publicKeySha256:fingerprint,capabilities:["approve","revoke"],status:"active",validFrom:"2026-01-01T00:00:00.000Z"}]},null,2));
   record.signature={algorithm:"Ed25519",keyId:"fixture-owner-key",value:""};
   record.signature.value=sign(null,Buffer.from(canonicalize(record)),privateKey).toString("base64");
   approvalBytes=Buffer.from(JSON.stringify(record,null,2));
   await writeFile(full,approvalBytes);
   await writeFile(path.join(cwd,"rights","revocations","registry.json"),JSON.stringify({schemaVersion:"1.0.0",records:[]},null,2));
   approvalPath=relative;
   env.BLUEPRINT_LICENSE_VERSION="1.0.0";
   env.BLUEPRINT_RIGHTS_APPROVAL_REFERENCE=relative;
  }
  const result=spawnSync(process.execPath,[writer],{cwd,env,encoding:"utf8"});
  return {cwd,output,result,approvalBytes,approvalPath};
 }catch(error){
  await rm(cwd,{recursive:true,force:true});
  throw error;
 }
}
async function cleanup(fixture){await rm(fixture.cwd,{recursive:true,force:true});}

test("routine CI release manifests explicitly carry no rights approval",async()=>{
 const fixture=await runFixture();
 try{
  assert.equal(fixture.result.status,0,fixture.result.stderr);
  const manifest=JSON.parse(await readFile(path.join(fixture.output,"release-manifest.json"),"utf8"));
  assert.equal(manifest.rightsApproval,null);
  assert.equal(manifest.packages.length,10);
 }finally{await cleanup(fixture);}
});

test("formal release manifest records the exact supplied approval reference and file fingerprints",async()=>{
 const fixture=await runFixture({approval:true});
 try{
  assert.equal(fixture.result.status,0,fixture.result.stderr);
  const manifest=JSON.parse(await readFile(path.join(fixture.output,"release-manifest.json"),"utf8"));
  assert.equal(manifest.rightsApproval.status,"approved");
  assert.equal(manifest.rightsApproval.approvalReference,fixture.approvalPath);
  assert.equal(manifest.rightsApproval.approvalId,"fixture-approval");
  assert.equal(manifest.rightsApproval.licenseVersion,"1.0.0");
  assert.equal(manifest.rightsApproval.signatureVerified,true);
  assert.equal(manifest.rightsApproval.signatureAlgorithm,"Ed25519");
  assert.equal(manifest.rightsApproval.signingKeyId,"fixture-owner-key");
  assert.equal(manifest.rightsApproval.recordSha256,sha256(fixture.approvalBytes));
  assert.equal(manifest.rightsApproval.recordGitBlobSha1,blobSha1(fixture.approvalBytes));
  assert.equal(manifest.rightsApproval.sourceInventory.filesSha256,sha256(JSON.stringify(JSON.parse(await readFile(path.join(fixture.cwd,"assets/package-source-manifest.json"),"utf8")).files)));
 }finally{await cleanup(fixture);}
});

test("release manifest refuses pending or source-mismatched approval records",async()=>{
 const pending=await runFixture({approval:true,status:"pending"});
 try{assert.notEqual(pending.result.status,0);assert.match(pending.result.stderr,/not approved/);}
 finally{await cleanup(pending);}
 const stale=await runFixture({approval:true,sourceMatch:false});
 try{assert.notEqual(stale.result.status,0);assert.match(stale.result.stderr,/does not match the current package source inventory/);}
 finally{await cleanup(stale);}
});

import test from "node:test";
import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const releaseScript=fileURLToPath(new URL("../scripts/validate-release-authorization.mjs",import.meta.url));
const packageIds=["json-workbench","devtool-launch-kit","micro-saas-marketing-kit","service-agency-leadgen-kit","commerce-storefront","operations-dashboard","appointment-booking","creative-portfolio","forma-modular-desk-configurator","tracepath-api-lifecycle-explainer","fieldnote-pwa"];
const approvalRef="rights/approvals/fixture-owner-approval-001.json";
const version="1.0.0";
function blobHash(content){const b=Buffer.isBuffer(content)?content:Buffer.from(content);return createHash("sha1").update("blob "+b.length+String.fromCharCode(0)).update(b).digest("hex");}
function sha256(value){return createHash("sha256").update(value).digest("hex");}
function canonicalize(value){if(Array.isArray(value))return "["+value.map(canonicalize).join(",")+"]";if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonicalize(value[k])).join(",")+"}";return JSON.stringify(value);}
async function runFixture(options={}){
 const cwd=await mkdtemp(path.join(tmpdir(),"atlas-rights-fixture-"));
 try{
  const s={status:"approved",publisher:"confirmed",external:"granted",tier:"personal",manifestVersion:version,fileVersion:version,approvalVersion:version,allIds:true,inventoryMatch:true,rootMatch:true,packageMapMatch:true,entitlementMatch:true,sharedMatch:true,owner:true,authority:true,evidence:true,...options};
  const bp=path.join(cwd,"blueprints"),assets=path.join(cwd,"assets"),approvals=path.join(cwd,"rights","approvals"),trust=path.join(cwd,"rights","trust"),revocations=path.join(cwd,"rights","revocations");
  await Promise.all([mkdir(bp,{recursive:true}),mkdir(assets,{recursive:true}),mkdir(approvals,{recursive:true}),mkdir(trust,{recursive:true}),mkdir(revocations,{recursive:true})]);
  const rootText="Copyright (c) 2026 Blueprint Atlas. All rights reserved.\\nNo permission is granted to copy, modify or distribute without prior written permission.\\n";
  await writeFile(path.join(cwd,"LICENSE"),rootText);
  const rootHash=blobHash(rootText),assetPath="assets/fixture.svg",assetText="<svg></svg>\\n";
  await writeFile(path.join(cwd,assetPath),assetText);
  const assetHash=blobHash(assetText),licenseHashes={},rightsByPackage={},sourceFiles=[];
  const sourceCommit="a".repeat(40),sourceTreeSha="b".repeat(40);
  let totalBytes=0;
  for(const id of packageIds){
   const folder=path.join(bp,id);await mkdir(folder,{recursive:true});
   const lic="Blueprint Atlas Licence v"+s.fileVersion+"\\nCopyright (c) 2026 Blueprint Atlas. All rights reserved.\\nNo permission is granted to copy without prior written permission.\\n";
   await writeFile(path.join(folder,"LICENSE.md"),lic);
   const readme="Source fixture for "+id+"\\n",readmePath="blueprints/"+id+"/README.md";
   await writeFile(path.join(folder,"README.md"),readme);
   const manifest={id:id,provenance:{source:{publisherAttestation:s.publisher,origin:"fixture"},rights:{repositoryLicense:"All Rights Reserved",externalUse:s.external}},commercial:{commercialLicense:s.tier,licenseVersion:s.manifestVersion}};
   await writeFile(path.join(folder,"manifest.json"),JSON.stringify(manifest,null,2));
   licenseHashes[id]=blobHash(lic);
   rightsByPackage[id]={externalUse:s.external,commercialLicense:s.tier};
   sourceFiles.push({path:readmePath,packageId:id,mode:"100644",bytes:Buffer.byteLength(readme),gitBlobSha1:blobHash(readme)});
   totalBytes+=Buffer.byteLength(readme);
  }
  const source={schemaVersion:"1.0.0",sourceCommit:sourceCommit,sourceTreeSha:sourceTreeSha,fileCount:sourceFiles.length,totalBytes:totalBytes,packageSummaries:Object.fromEntries(packageIds.map(id=>[id,{fileCount:1,totalBytes:sourceFiles.find(f=>f.packageId===id).bytes}])),files:sourceFiles};
  await writeFile(path.join(assets,"package-source-manifest.json"),JSON.stringify(source,null,2));
  const provenance={repositoryLicense:{path:"LICENSE",gitBlobSha1:rootHash},packageSourceInventory:{sourceCommit:sourceCommit,sourceTreeSha:sourceTreeSha,fileCount:sourceFiles.length,totalBytes:totalBytes},packages:packageIds.map(id=>({id:id,licenseFile:"blueprints/"+id+"/LICENSE.md",licenseFileGitBlobSha1:licenseHashes[id]})),sharedAssets:[{path:assetPath,gitBlobSha1:assetHash}]};
  await writeFile(path.join(assets,"provenance.json"),JSON.stringify(provenance,null,2));
  const approvedIds=s.allIds?packageIds:packageIds.slice(0,9),approvedHashes={...licenseHashes},approvedRights={...rightsByPackage};
  if(!s.packageMapMatch)approvedHashes[packageIds[0]]="0".repeat(40);
  if(!s.entitlementMatch)approvedRights[packageIds[0]]={externalUse:"granted",commercialLicense:"commercial"};
  const approval={
   schemaVersion:"1.1.0",approvalId:"fixture-owner-approval-001",status:s.status,approvedAt:"2026-12-05T00:00:00.000Z",
   rightsOwner:{legalName:s.owner?"Fixture Rights Owner Ltd":" ",authorityBasis:s.authority?"Sole rights owner":" ",evidenceReference:s.evidence?"https://evidence.example/approval/fixture":" "},
   licenseVersion:s.approvalVersion,approvedPackageIds:approvedIds,
   sourceInventory:{path:"assets/package-source-manifest.json",sourceCommit:s.inventoryMatch?sourceCommit:"c".repeat(40),sourceTreeSha:sourceTreeSha,filesSha256:s.inventoryMatch?sha256(JSON.stringify(sourceFiles)):"f".repeat(64)},
   repositoryLicenseGitBlobSha1:s.rootMatch?rootHash:"0".repeat(40),
   packageLicenseGitBlobSha1:approvedHashes,packageEntitlements:approvedRights,
   sharedAssetGitBlobSha1:s.sharedMatch?{[assetPath]:assetHash}:{[assetPath]:"0".repeat(40)}
  };
  if(s.expired)approval.expiresAt="2020-01-01T00:00:00.000Z";
  const {publicKey,privateKey}=generateKeyPairSync("ed25519");
  const publicKeyPem=publicKey.export({type:"spki",format:"pem"});
  const fingerprint=sha256(publicKey.export({type:"spki",format:"der"}));
  const keyring={schemaVersion:"1.0.0",keys:[{keyId:"fixture-owner-key",algorithm:"Ed25519",publicKeyPem,publicKeySha256:fingerprint,capabilities:["approve","revoke"],status:s.keyRevoked?"revoked":"active",validFrom:"2026-01-01T00:00:00.000Z",...(s.keyRevoked?{revokedAt:"2026-12-05T00:01:00.000Z",revocationReference:"fixture-key-revocation"}:{})}]};
  await writeFile(path.join(trust,"approval-keyring.json"),JSON.stringify(keyring,null,2));
  approval.signature={algorithm:"Ed25519",keyId:"fixture-owner-key",value:""};
  approval.signature.value=sign(null,Buffer.from(canonicalize(approval)),privateKey).toString("base64");
  if(s.tamperSignature)approval.signature.value=(approval.signature.value[0]==="A"?"B":"A")+approval.signature.value.slice(1);
  await writeFile(path.join(cwd,approvalRef),JSON.stringify(approval,null,2));
  const registry={schemaVersion:"1.0.0",records:[]};
  if(s.revoked){const record={approvalId:approval.approvalId,revokedAt:"2026-12-05T00:01:00.000Z",reason:"Fixture approval revoked",evidenceReference:"https://evidence.example/revocation/fixture"};record.signature={algorithm:"Ed25519",keyId:"fixture-owner-key",value:""};
   record.signature.value=sign(null,Buffer.from(canonicalize(record)),privateKey).toString("base64");registry.records.push(record);}
  await writeFile(path.join(revocations,"registry.json"),JSON.stringify(registry,null,2));
  const env={...process.env,BLUEPRINT_RELEASE_TAG:"atlas-2026.12.05",BLUEPRINT_LICENSE_VERSION:version,BLUEPRINT_RIGHTS_APPROVAL_REFERENCE:approvalRef,...s.environment};
  return spawnSync(process.execPath,[releaseScript],{cwd:cwd,env:env,encoding:"utf8"});
 }finally{await rm(cwd,{recursive:true,force:true});}
}
function out(r){return (r.stderr||"")+(r.stdout||"");}
async function rejects(options,pattern){const r=await runFixture(options);assert.notEqual(r.status,0,out(r));assert.match(out(r),pattern);}
test("requires release metadata and a repository-local approval JSON path",async()=>{
 await rejects({environment:{BLUEPRINT_RELEASE_TAG:""}},/Release tag must be/);
 await rejects({environment:{BLUEPRINT_LICENSE_VERSION:""}},/approved, versioned licence is required/);
 await rejects({environment:{BLUEPRINT_RIGHTS_APPROVAL_REFERENCE:"fixture-approval"}},/must point to a JSON record/);
 await rejects({environment:{BLUEPRINT_RIGHTS_APPROVAL_REFERENCE:"rights\\/approvals\\/..\\/elsewhere.json"}},/must point to a JSON record/);
 await rejects({environment:{BLUEPRINT_RIGHTS_APPROVAL_REFERENCE:"rights/approvals/missing.json"}},/existing regular JSON file/);
});
test("requires approved status, owner identity, authority, evidence and a live expiry",async()=>{
 await rejects({status:"pending"},/not approved/);
 await rejects({owner:false},/rightsOwner.legalName is missing/);
 await rejects({authority:false},/rightsOwner.authorityBasis is missing/);
 await rejects({evidence:false},/rightsOwner.evidenceReference is missing/);
 await rejects({expired:true},/has expired/);
 await rejects({tamperSignature:true},/signature verification failed/);
 await rejects({keyRevoked:true},/Signing key is not active/);
});
test("rejects an approval present in the signed revocation registry",async()=>{ await rejects({revoked:true},/approval has been revoked/); });
test("binds approval to the exact current source inventory",async()=>{
 await rejects({inventoryMatch:false},/sourceInventory.sourceCommit|sourceInventory.filesSha256/);
});
test("binds approval to the exact canonical runnable package IDs",async()=>{
 await rejects({allIds:false},/exact package IDs in the canonical source inventory/);
});
test("binds approval to the root and every package/shared asset fingerprint",async()=>{
 await rejects({rootMatch:false},/root licence hash/);
 await rejects({packageMapMatch:false},/package licence fingerprints/);
 await rejects({sharedMatch:false},/shared-asset fingerprints/);
});
test("matches approved package entitlements and licence version",async()=>{
 await rejects({approvalVersion:"0.9.0"},/approval licence version/);
 await rejects({entitlementMatch:false},/packageEntitlements/);
});
test("rejects package manifests that are not explicitly confirmed and licensed",async()=>{
 await rejects({publisher:"pending"},/publisher authorship attestation is not confirmed/);
 await rejects({external:"not granted"},/external-use rights are not granted/);
 await rejects({tier:"not granted"},/no approved licence class is declared/);
 await rejects({manifestVersion:"0.9.0"},/licence version does not match/);
 await rejects({fileVersion:"0.9.0"},/lacks the approved licence version/);
});
test("accepts a complete internally consistent fixture matching the eleven-package inventory",async()=>{
 const r=await runFixture();assert.equal(r.status,0,out(r));const data=JSON.parse(r.stdout);
 assert.equal(data.approvedPackageIds.length,packageIds.length);assert.equal(data.licenceVersion,version);
 assert.equal(data.approvalReference,approvalRef);assert.equal(data.approvalId,"fixture-owner-approval-001");
 assert.equal(data.rightsOwner,"Fixture Rights Owner Ltd");assert.match(data.sourceTreeSha,/^[a-f0-9]{40}$/);
 assert.equal(data.signingKeyId,"fixture-owner-key");
 assert.match(data.notice,/legal authority/);
});

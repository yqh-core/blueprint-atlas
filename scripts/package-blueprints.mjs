
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const outputRoot=path.resolve(process.env.BLUEPRINT_PACKAGE_OUTPUT??path.join(os.tmpdir(),"blueprint-atlas-packages"));
const blueprintRoot=path.join(root,"blueprints");
function run(command,args,options={}){const result=spawnSync(command,args,{encoding:"utf8",...options});if(result.status!==0)throw new Error(command+" "+args.join(" ")+" failed: "+(result.stderr||result.stdout));return result;}
await rm(outputRoot,{recursive:true,force:true});await mkdir(path.join(outputRoot,"extracted"),{recursive:true});
const dirs=(await readdir(blueprintRoot,{withFileTypes:true})).filter(x=>x.isDirectory()).sort((a,b)=>a.name.localeCompare(b.name));const releaseVersion=process.env.BLUEPRINT_RELEASE_VERSION;let packaged=0;
for(const dir of dirs){const slug=dir.name,folder=path.join(blueprintRoot,slug);let manifest;try{manifest=JSON.parse(await readFile(path.join(folder,"manifest.json"),"utf8"));}catch{continue;}if(manifest.id!==slug)throw new Error("Package ID mismatch: "+slug);if(releaseVersion&&manifest.version!==releaseVersion)throw new Error(slug+" version mismatch: "+manifest.version);for(const name of ["manifest.json","README.md","PROMPT.md","DESIGN.md","TESTING.md","LICENSE.md","CHANGELOG.md","index.html","browser-check.py"])await readFile(path.join(folder,name));const zipName=slug+"-v"+manifest.version+".zip",zipPath=path.join(outputRoot,zipName);run("zip",["-qr",zipPath,"."],{cwd:folder});const archive=await readFile(zipPath),digest=createHash("sha256").update(archive).digest("hex");await writeFile(zipPath+".sha256",digest+"  "+zipName+"\n");run("unzip",["-t",zipPath]);const extracted=path.join(outputRoot,"extracted",slug);await mkdir(extracted,{recursive:true});run("unzip",["-q",zipPath,"-d",extracted]);const manifest2=JSON.parse(await readFile(path.join(extracted,"manifest.json"),"utf8"));if(manifest2.id!==slug||manifest2.version!==manifest.version)throw new Error("Extracted manifest mismatch: "+slug);const html=await readFile(path.join(extracted,"index.html"),"utf8");if(!/<!doctype html>/i.test(html))throw new Error("Missing HTML entrypoint: "+slug);const verifiedDigest=createHash("sha256").update(await readFile(zipPath)).digest("hex");const sidecar=(await readFile(zipPath+".sha256","utf8")).slice(0,64);if(verifiedDigest!==digest||sidecar!==digest)throw new Error("Checksum mismatch: "+slug);console.log("Packaged "+slug+" v"+manifest.version+": "+Math.round(archive.length/1024)+" KB, SHA-256 "+digest);packaged++;}
if(packaged!==4)throw new Error("Expected four packages, got "+packaged);console.log("Verified "+packaged+" archives and extracted source at "+outputRoot);


import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildRegistry } from "./generate-registry.mjs";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const registry=JSON.parse(await readFile(path.join(root,"registry.json"),"utf8"));
if(registry.$schema!=="https://ui.shadcn.com/schema/registry.json"||registry.name!=="blueprint-atlas"||!Array.isArray(registry.items))throw new Error("Invalid registry root");
if(registry.items.length!==11)throw new Error("Expected eleven runnable package items");
const names=new Set();
for(const item of registry.items){if(names.has(item.name))throw new Error("Duplicate registry item: "+item.name);names.add(item.name);if(item.type!=="registry:item"||!item.files?.length)throw new Error("Invalid item: "+item.name);const paths=new Set(item.files.map(x=>x.path));for(const required of ["manifest.json","README.md","PROMPT.md","DESIGN.md","TESTING.md","LICENSE.md","CHANGELOG.md","index.html","browser-check.py"])if(![...paths].some(p=>p.endsWith("/"+required)))throw new Error(item.name+" missing "+required);for(const file of item.files){if(file.type!=="registry:file"||!file.target||file.target.startsWith("/")||file.target.split("/").includes(".."))throw new Error("Unsafe target: "+file.target);await access(path.join(root,file.path));}}
const generated=await buildRegistry();if(generated!==await readFile(path.join(root,"registry.json"),"utf8"))throw new Error("Registry does not match package source; run npm run registry:generate");
console.log("Registry validation OK: "+registry.items.length+" packages, "+registry.items.reduce((n,x)=>n+x.files.length,0)+" files.");

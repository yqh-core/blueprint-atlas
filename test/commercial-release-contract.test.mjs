import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
test("commercial release uses one canonical, rights-gated release workflow",async()=>{
 const workflows=path.join(root,".github","workflows");
 const names=(await readdir(workflows)).filter(name=>/\.ya?ml$/i.test(name));
 const publishers=[];
 for(const name of names){
  const content=await readFile(path.join(workflows,name),"utf8");
  if(content.includes("gh release create"))publishers.push(name);
 }
 assert.deepEqual(publishers,["release-packages.yml"]);
 const workflow=await readFile(path.join(workflows,"release-packages.yml"),"utf8");
 assert.match(workflow,/workflow_dispatch:/);
 assert.match(workflow,/if: github\.ref == 'refs\/heads\/main'/);
 assert.match(workflow,/node scripts\/validate-release-authorization\.mjs/);
 assert.doesNotMatch(workflow,/on:\s*\n\s*(?:push|pull_request):/);
});

test("commercial release authorization follows the canonical package inventory",async()=>{
 const source=JSON.parse(await readFile(path.join(root,"assets","package-source-manifest.json"),"utf8"));
 const ids=Object.keys(source.packageSummaries).sort();
 const directories=(await readdir(path.join(root,"blueprints"),{withFileTypes:true})).filter(entry=>entry.isDirectory()).map(entry=>entry.name).sort();
 assert.deepEqual(ids,directories);
 assert.equal(ids.length,11);
 const validator=await readFile(path.join(root,"scripts","validate-release-authorization.mjs"),"utf8");
 assert.match(validator,/Object\.keys\(sourceManifest\.packageSummaries \|\| \{\}\)/);
 assert.doesNotMatch(validator,/const expectedIds = \[/);
});

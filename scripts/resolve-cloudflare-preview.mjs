import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PRODUCTION_HOST = "blueprint-atlas.yqhgry.workers.dev";
export function selectPreviewUrl(comments, expectedCommit) {
  if (!/^[a-f0-9]{40}$/i.test(expectedCommit || "")) throw new Error("Expected an exact 40-character commit SHA.");
  const matches = [];
  for (const comment of comments || []) {
    const match = String(comment.body || "").match(/^\[cloudflare-bot-data\]:\s*#([A-Za-z0-9+/=]+)\s*$/m);
    if (!match) continue;
    let data;
    try { data = JSON.parse(Buffer.from(match[1], "base64").toString("utf8")); } catch { continue; }
    for (const row of data.rows || []) {
      if (String(row.commit_hash || "").toLowerCase() !== expectedCommit.toLowerCase()) continue;
      for (const candidate of row.deployment_urls || []) {
        try {
          const url = new URL(candidate);
          if (url.protocol === "https:" && url.hostname.endsWith(".workers.dev") && url.hostname !== PRODUCTION_HOST) matches.push(url.origin);
        } catch {}
      }
    }
  }
  return matches.length ? matches[matches.length - 1] : null;
}
export async function resolvePreview({repository, prNumber, expectedCommit, token, fetchImpl=fetch, attempts=36, intervalMs=10000}) {
  if (!/^[^/]+\/[^/]+$/.test(repository || "")) throw new Error("Invalid GITHUB_REPOSITORY.");
  if (!Number.isInteger(Number(prNumber)) || Number(prNumber)<1) throw new Error("Invalid PR_NUMBER.");
  if (!token) throw new Error("GITHUB_TOKEN is required.");
  if (!/^[a-f0-9]{40}$/i.test(expectedCommit || "")) throw new Error("EXPECTED_COMMIT must be a full SHA.");
  const endpoint="https://api.github.com/repos/"+repository+"/issues/"+prNumber+"/comments?per_page=100";
  for(let attempt=1;attempt<=attempts;attempt++){
    const response=await fetchImpl(endpoint,{headers:{accept:"application/vnd.github+json",authorization:"Bearer "+token,"x-github-api-version":"2022-11-28","user-agent":"blueprint-atlas-preview-smoke"},signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw new Error("GitHub comments API HTTP "+response.status+": "+(await response.text()).slice(0,400));
    const url=selectPreviewUrl(await response.json(),expectedCommit);
    if(url){console.log("Exact-SHA Cloudflare Preview: "+url);return url;}
    if(attempt<attempts)await new Promise(resolve=>setTimeout(resolve,intervalMs));
  }
  throw new Error("No Cloudflare workers.dev Preview was published for exact SHA "+expectedCommit);
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const url=await resolvePreview({repository:process.env.GITHUB_REPOSITORY,prNumber:process.env.PR_NUMBER,expectedCommit:process.env.EXPECTED_COMMIT,token:process.env.GITHUB_TOKEN});
    if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,"preview_url="+url+"\n");else console.log("PREVIEW_URL="+url);
  }catch(error){console.error(error.message);process.exit(1);}
}

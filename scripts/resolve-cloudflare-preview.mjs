import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PRODUCTION_HOST = "blueprint-atlas.yqhgry.workers.dev";
const API_HEADERS = token => ({
  accept: "application/vnd.github+json",
  authorization: "Bearer " + token,
  "x-github-api-version": "2022-11-28",
  "user-agent": "blueprint-atlas-preview-smoke"
});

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

function latestWorkersBuild(checkRuns, expectedCommit) {
  return (checkRuns || [])
    .filter(check => String(check.name || "").startsWith("Workers Builds:") &&
      String(check.head_sha || "").toLowerCase() === expectedCommit.toLowerCase())
    .sort((a, b) => String(b.started_at || b.created_at || "").localeCompare(String(a.started_at || a.created_at || "")))[0] || null;
}

async function readJson(fetchImpl, endpoint, headers, label) {
  const response = await fetchImpl(endpoint, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("GitHub " + label + " API HTTP " + response.status + ": " + (await response.text()).slice(0, 400));
  return response.json();
}

export async function resolvePreview({
  repository,
  prNumber,
  expectedCommit,
  token,
  fetchImpl = fetch,
  buildAttempts = 50,
  buildIntervalMs = 10000,
  commentAttempts = 18,
  commentIntervalMs = 5000
}) {
  if (!/^[^/]+\/[^/]+$/.test(repository || "")) throw new Error("Invalid GITHUB_REPOSITORY.");
  if (!Number.isInteger(Number(prNumber)) || Number(prNumber) < 1) throw new Error("Invalid PR_NUMBER.");
  if (!token) throw new Error("GITHUB_TOKEN is required.");
  if (!/^[a-f0-9]{40}$/i.test(expectedCommit || "")) throw new Error("EXPECTED_COMMIT must be a full SHA.");
  if (!Number.isInteger(buildAttempts) || buildAttempts < 1 || !Number.isInteger(commentAttempts) || commentAttempts < 1) throw new Error("Preview polling attempts must be positive integers.");

  const headers = API_HEADERS(token);
  const checksEndpoint = "https://api.github.com/repos/" + repository + "/commits/" + expectedCommit + "/check-runs?per_page=100";
  let build = null;
  for (let attempt = 1; attempt <= buildAttempts; attempt++) {
    const checks = await readJson(fetchImpl, checksEndpoint, headers, "check-runs");
    build = latestWorkersBuild(checks.check_runs, expectedCommit);
    if (build?.status === "completed") {
      if (build.conclusion !== "success") {
        throw new Error("Cloudflare Workers Build for exact SHA " + expectedCommit + " concluded " + (build.conclusion || "without success") + ".");
      }
      console.log("Exact-SHA Cloudflare Workers Build succeeded: " + (build.details_url || build.html_url || "check run"));
      break;
    }
    if (attempt < buildAttempts) await new Promise(resolve => setTimeout(resolve, buildIntervalMs));
  }
  if (build?.status !== "completed" || build.conclusion !== "success") {
    throw new Error("Cloudflare Workers Build did not complete successfully for exact SHA " + expectedCommit + " within the Preview build wait window.");
  }

  const commentsEndpoint = "https://api.github.com/repos/" + repository + "/issues/" + prNumber + "/comments?per_page=100";
  for (let attempt = 1; attempt <= commentAttempts; attempt++) {
    const comments = await readJson(fetchImpl, commentsEndpoint, headers, "comments");
    const url = selectPreviewUrl(comments, expectedCommit);
    if (url) {
      console.log("Exact-SHA Cloudflare Preview deployment URL: " + url);
      return url;
    }
    if (attempt < commentAttempts) await new Promise(resolve => setTimeout(resolve, commentIntervalMs));
  }
  throw new Error("Cloudflare Workers Build succeeded, but no exact-SHA workers.dev deployment URL was published in PR #" + prNumber + " comments.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const url = await resolvePreview({
      repository: process.env.GITHUB_REPOSITORY,
      prNumber: process.env.PR_NUMBER,
      expectedCommit: process.env.EXPECTED_COMMIT,
      token: process.env.GITHUB_TOKEN
    });
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "preview_url=" + url + "\n");
    else console.log("PREVIEW_URL=" + url);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PRODUCTION_HOST = "blueprint-atlas.yqhgry.workers.dev";
const GITHUB_HEADERS = token => ({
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

export function parseCloudflareBuildReference(detailsUrl) {
  let parsed;
  try { parsed = new URL(detailsUrl); } catch { throw new Error("Cloudflare Workers Build check is missing a valid details URL."); }
  if (parsed.protocol !== "https:" || parsed.hostname !== "dash.cloudflare.com") {
    throw new Error("Cloudflare Workers Build details URL must point to dash.cloudflare.com.");
  }
  const parts = parsed.pathname.split("/").filter(Boolean);
  const accountId = parts[0] || "";
  const buildsIndex = parts.indexOf("builds");
  const buildUuid = buildsIndex >= 0 ? (parts[buildsIndex + 1] || "") : "";
  if (!/^[a-f0-9]{32}$/i.test(accountId)) throw new Error("Could not extract the Cloudflare account ID from the Workers Build details URL.");
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(buildUuid)) {
    throw new Error("Could not extract the Cloudflare Build UUID from the Workers Build details URL.");
  }
  const viewIndex = parts.indexOf("view");
  const previewIndex = parts.indexOf("previews");
  if (viewIndex < 0 || previewIndex <= viewIndex || buildsIndex <= previewIndex + 1) {
    throw new Error("Cloudflare Build details URL is not a Worker Preview build path.");
  }
  const workerName = parts[viewIndex + 1] || "";
  const previewName = parts[previewIndex + 1] || "";
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/i.test(workerName)) {
    throw new Error("Could not extract the Worker name from the Cloudflare Build details URL.");
  }
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/i.test(previewName)) {
    throw new Error("Could not extract the Preview name from the Cloudflare Build details URL.");
  }
  return { accountId, buildUuid, workerName: workerName.toLowerCase(), previewName: previewName.toLowerCase() };
}

export function deriveWorkersPreviewUrl(detailsUrl) {
  const reference = parseCloudflareBuildReference(detailsUrl);
  const [productionWorker, accountSubdomain, domain, zone] = PRODUCTION_HOST.split(".");
  if (reference.workerName !== productionWorker) {
    throw new Error("Cloudflare Build details refer to an unexpected Worker; refusing to derive its Preview host.");
  }
  if (domain !== "workers" || zone !== "dev" || !accountSubdomain) {
    throw new Error("The configured production workers.dev hostname is not a valid account base for Preview derivation.");
  }
  // Cloudflare Workers Preview hosts use:
  // <preview-name>-<worker-name>.<account-subdomain>.workers.dev
  // https://developers.cloudflare.com/workers/previews/
  const previewLabel = reference.previewName + "-" + reference.workerName;
  if (previewLabel.length > 63) {
    throw new Error("Derived Cloudflare Preview DNS label exceeds the 63-character limit.");
  }
  return new URL("https://" + previewLabel + "." + accountSubdomain + ".workers.dev").origin;
}

export function validateCloudflareBuildPreview(payload, { expectedCommit, expectedBuildUuid }) {
  if (!payload || payload.success === false) {
    const message = payload?.errors?.map(item => item.message).filter(Boolean).join("; ");
    throw new Error("Cloudflare Workers Builds API rejected the build lookup." + (message ? " " + message : ""));
  }
  const build = payload.result || payload;
  const metadata = build.build_trigger_metadata || {};
  const commit = String(build.commit_hash || metadata.commit_hash || "").toLowerCase();
  if (commit !== String(expectedCommit).toLowerCase()) {
    throw new Error("Cloudflare Build API commit SHA does not match the expected PR head.");
  }
  if (build.build_uuid && String(build.build_uuid).toLowerCase() !== String(expectedBuildUuid).toLowerCase()) {
    throw new Error("Cloudflare Build API returned a different Build UUID.");
  }
  if (build.build_outcome !== "success") {
    throw new Error("Cloudflare Build API outcome is not success: " + String(build.build_outcome || "missing") + ".");
  }
  if (metadata.build_trigger_source && metadata.build_trigger_source !== "pull_request") {
    throw new Error("Cloudflare Build API record is not a pull-request Preview build.");
  }
  if (!build.preview_url) return null;
  let preview;
  try { preview = new URL(build.preview_url); } catch { throw new Error("Cloudflare Build API returned an invalid preview_url."); }
  if (preview.protocol !== "https:" || preview.hostname === PRODUCTION_HOST || !preview.hostname) {
    throw new Error("Cloudflare Build API preview_url is not a safe HTTPS Preview host.");
  }
  return preview.origin;
}

async function readJson(fetchImpl, endpoint, headers, label) {
  const response = await fetchImpl(endpoint, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(label + " API HTTP " + response.status + ": " + (await response.text()).slice(0, 400));
  return response.json();
}

async function resolveFromCloudflareBuildApi({
  fetchImpl,
  build,
  expectedCommit,
  apiToken,
  attempts,
  intervalMs
}) {
  const reference = parseCloudflareBuildReference(build.details_url || build.html_url);
  const endpoint = "https://api.cloudflare.com/client/v4/accounts/" + reference.accountId +
    "/builds/builds/" + reference.buildUuid;
  const headers = {
    accept: "application/json",
    authorization: "Bearer " + apiToken,
    "user-agent": "blueprint-atlas-preview-smoke"
  };
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const payload = await readJson(fetchImpl, endpoint, headers, "Cloudflare Workers Builds");
    const previewUrl = validateCloudflareBuildPreview(payload, {
      expectedCommit,
      expectedBuildUuid: reference.buildUuid
    });
    if (previewUrl) {
      console.log("Exact-SHA Cloudflare Preview URL resolved from Build API: " + previewUrl);
      return previewUrl;
    }
    if (attempt < attempts) await new Promise(resolve => setTimeout(resolve, intervalMs));
  }
  console.warn("Cloudflare Build API confirms the exact build but has not exposed preview_url yet; trying the exact-SHA PR comment fallback.");
  return null;
}

export async function resolvePreview({
  repository,
  prNumber,
  expectedCommit,
  token,
  cloudflareApiToken,
  fetchImpl = fetch,
  buildAttempts = 50,
  buildIntervalMs = 10000,
  apiAttempts = 18,
  apiIntervalMs = 5000,
  commentAttempts = 1,
  commentIntervalMs = 5000
}) {
  if (!/^[^/]+\/[^/]+$/.test(repository || "")) throw new Error("Invalid GITHUB_REPOSITORY.");
  if (!Number.isInteger(Number(prNumber)) || Number(prNumber) < 1) throw new Error("Invalid PR_NUMBER.");
  if (!token) throw new Error("GITHUB_TOKEN is required.");
  if (!/^[a-f0-9]{40}$/i.test(expectedCommit || "")) throw new Error("EXPECTED_COMMIT must be a full SHA.");
  if (![buildAttempts, apiAttempts, commentAttempts].every(value => Number.isInteger(value) && value >= 1)) {
    throw new Error("Preview polling attempts must be positive integers.");
  }

  const headers = GITHUB_HEADERS(token);
  const checksEndpoint = "https://api.github.com/repos/" + repository + "/commits/" + expectedCommit + "/check-runs?per_page=100";
  let build = null;
  for (let attempt = 1; attempt <= buildAttempts; attempt++) {
    const checks = await readJson(fetchImpl, checksEndpoint, headers, "GitHub check-runs");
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

  if (cloudflareApiToken) {
    const apiPreviewUrl = await resolveFromCloudflareBuildApi({
      fetchImpl,
      build,
      expectedCommit,
      apiToken: cloudflareApiToken,
      attempts: apiAttempts,
      intervalMs: apiIntervalMs
    });
    if (apiPreviewUrl) return apiPreviewUrl;
  } else {
    console.warn("CLOUDFLARE_API_TOKEN is not configured; using exact-SHA PR-comment fallback. The Cloudflare Builds API is the preferred Preview URL source.");
  }

  const commentsEndpoint = "https://api.github.com/repos/" + repository + "/issues/" + prNumber + "/comments?per_page=100";
  for (let attempt = 1; attempt <= commentAttempts; attempt++) {
    const comments = await readJson(fetchImpl, commentsEndpoint, headers, "GitHub PR comments");
    const url = selectPreviewUrl(comments, expectedCommit);
    if (url) {
      console.log("Exact-SHA Cloudflare Preview deployment URL resolved from PR comment: " + url);
      return url;
    }
    if (attempt < commentAttempts) await new Promise(resolve => setTimeout(resolve, commentIntervalMs));
  }
  const setupHint = cloudflareApiToken
    ? " Verify that the token can read Workers Builds and that Preview Builds are enabled."
    : " Add a user-scoped CLOUDFLARE_API_TOKEN GitHub Actions secret with Workers Builds Configuration: Edit and Workers Scripts: Read permissions, or wait for Cloudflare's exact-SHA PR comment.";
  // The exact-SHA Workers Build details path contains both Preview and Worker names.
  // This is only a candidate: the following remote smoke independently verifies
  // BUILD-INFO.txt against EXPECTED_DEPLOY_COMMIT before accepting the deployment.
  const derivedPreviewUrl = deriveWorkersPreviewUrl(build.details_url || build.html_url);
  console.log("Exact-SHA Workers Preview candidate derived from its Build details: " + derivedPreviewUrl);
  return derivedPreviewUrl;
  throw new Error("Cloudflare Workers Build succeeded, but no exact-SHA Preview URL was available from the Build API or PR comments." + setupHint);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const url = await resolvePreview({
      repository: process.env.GITHUB_REPOSITORY,
      prNumber: process.env.PR_NUMBER,
      expectedCommit: process.env.EXPECTED_COMMIT,
      token: process.env.GITHUB_TOKEN,
      cloudflareApiToken: process.env.CLOUDFLARE_API_TOKEN
    });
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "preview_url=" + url + "\n");
    else console.log("PREVIEW_URL=" + url);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

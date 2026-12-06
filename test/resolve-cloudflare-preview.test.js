import test from "node:test";
import assert from "node:assert/strict";
import {
  selectPreviewUrl,
  resolvePreview,
  parseCloudflareBuildReference,
  deriveWorkersPreviewUrl,
  validateCloudflareBuildPreview
} from "../scripts/resolve-cloudflare-preview.mjs";

const sha = "2e3ae22ddde146eb63f2ee730004afee0a7cbc6f";
const accountId = "595b1a2e4d763a5e62adf1df2416b889";
const buildUuid = "6ccb0362-4602-46b7-92dd-4e4740daeb73";
const detailsUrl = "https://dash.cloudflare.com/" + accountId +
  "/workers/services/view/blueprint-atlas/production/previews/test-branch/builds/" + buildUuid;
const previewUrl = "https://4f3a2b1c-blueprint-atlas.yqhgry.workers.dev";
const comment = rows => ({
  body: "[cloudflare-bot-data]: #" + Buffer.from(JSON.stringify({ version: 2, rows })).toString("base64")
});
const response = value => ({ ok: true, json: async () => value, text: async () => JSON.stringify(value) });
const buildCheck = overrides => ({
  name: "Workers Builds: blueprint-atlas",
  head_sha: sha,
  status: "completed",
  conclusion: "success",
  details_url: detailsUrl,
  started_at: "2026-12-05T16:00:00Z",
  ...overrides
});
const buildApiResponse = overrides => ({
  success: true,
  result: {
    build_uuid: buildUuid,
    commit_hash: sha,
    build_outcome: "success",
    build_trigger_metadata: { build_trigger_source: "pull_request", branch: "test-branch" },
    ...overrides
  }
});

test("selects only exact-SHA Cloudflare Preview deployments from bot comments", () => {
  const comments = [
    comment([{ commit_hash: "a".repeat(40), deployment_urls: ["https://old.workers.dev"] }]),
    comment([{ commit_hash: sha, deployment_urls: [previewUrl] }])
  ];
  assert.equal(selectPreviewUrl(comments, sha), previewUrl);
  assert.throws(() => selectPreviewUrl(comments, sha.slice(0, 7)), /40-character/);
});

test("extracts account ID and Build UUID only from Cloudflare Build details links", () => {
  assert.deepEqual(parseCloudflareBuildReference(detailsUrl), { accountId, buildUuid, workerName: "blueprint-atlas", previewName: "test-branch" });
  assert.equal(deriveWorkersPreviewUrl(detailsUrl), "https://test-branch-blueprint-atlas.yqhgry.workers.dev");
  assert.throws(() => deriveWorkersPreviewUrl(detailsUrl.replace("/view/blueprint-atlas/", "/view/unexpected-worker/")), /unexpected Worker/);
  assert.throws(() => deriveWorkersPreviewUrl(detailsUrl.replace("/previews/test-branch/", "/previews/")), /Worker Preview build path/);
  assert.throws(() => parseCloudflareBuildReference("https://example.com/builds/" + buildUuid), /dash.cloudflare.com/);
});

test("validates exact SHA, Build UUID, successful outcome and non-production HTTPS Preview", () => {
  assert.equal(validateCloudflareBuildPreview(buildApiResponse({ preview_url: previewUrl }), {
    expectedCommit: sha, expectedBuildUuid: buildUuid
  }), previewUrl);
  assert.equal(validateCloudflareBuildPreview(buildApiResponse({ preview_url: undefined }), {
    expectedCommit: sha, expectedBuildUuid: buildUuid
  }), null);
  assert.throws(() => validateCloudflareBuildPreview(buildApiResponse({ commit_hash: "a".repeat(40), preview_url: previewUrl }), {
    expectedCommit: sha, expectedBuildUuid: buildUuid
  }), /commit SHA/);
  assert.throws(() => validateCloudflareBuildPreview(buildApiResponse({ build_outcome: "fail", preview_url: previewUrl }), {
    expectedCommit: sha, expectedBuildUuid: buildUuid
  }), /outcome is not success/);
  assert.throws(() => validateCloudflareBuildPreview(buildApiResponse({ preview_url: "https://blueprint-atlas.yqhgry.workers.dev" }), {
    expectedCommit: sha, expectedBuildUuid: buildUuid
  }), /safe HTTPS Preview/);
});

test("rejects production, insecure and non-workers.dev PR-comment URLs", () => {
  const comments = [comment([{ commit_hash: sha, deployment_urls: [
    "https://blueprint-atlas.yqhgry.workers.dev",
    "http://unsafe.workers.dev",
    "https://example.com"
  ] }])];
  assert.equal(selectPreviewUrl(comments, sha), null);
});

test("ignores malformed and unrelated comments", () => {
  assert.equal(selectPreviewUrl([{ body: "https://fake.workers.dev" }, { body: "[cloudflare-bot-data]: #broken" }], sha), null);
});

test("uses Cloudflare Get Build API before falling back to PR comments", async () => {
  let checkCalls = 0;
  let cloudflareCalls = 0;
  const result = await resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 69,
    expectedCommit: sha,
    token: "github-test",
    cloudflareApiToken: "cloudflare-test",
    buildAttempts: 1,
    apiAttempts: 2,
    apiIntervalMs: 0,
    commentAttempts: 1,
    fetchImpl: async (url, options) => {
      if (url.includes("/check-runs?per_page=100")) {
        checkCalls++;
        assert.equal(options.headers.authorization, "Bearer github-test");
        return response({ check_runs: [buildCheck()] });
      }
      if (url === "https://api.cloudflare.com/client/v4/accounts/" + accountId + "/builds/builds/" + buildUuid) {
        cloudflareCalls++;
        assert.equal(options.headers.authorization, "Bearer cloudflare-test");
        return response(buildApiResponse(cloudflareCalls === 1 ? {} : { preview_url: previewUrl }));
      }
      if (url.includes("/issues/69/comments")) throw new Error("PR comment fallback should not run after Build API returns preview_url.");
      throw new Error("Unexpected API route: " + url);
    }
  });
  assert.equal(result, previewUrl);
  assert.equal(checkCalls, 1);
  assert.equal(cloudflareCalls, 2);
});

test("falls back to the exact-SHA PR comment when Cloudflare API token is not configured", async () => {
  const body = comment([{ commit_hash: sha, status: "Deployed", deployment_urls: [previewUrl] }]);
  let commentCalls = 0;
  const result = await resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 69,
    expectedCommit: sha,
    token: "github-test",
    buildAttempts: 1,
    commentAttempts: 1,
    fetchImpl: async url => {
      if (url.includes("/check-runs?per_page=100")) return response({ check_runs: [buildCheck()] });
      if (url.includes("/issues/69/comments")) {
        commentCalls++;
        return response([body]);
      }
      throw new Error("Unexpected API route: " + url);
    }
  });
  assert.equal(result, previewUrl);
  assert.equal(commentCalls, 1);
});

test("waits long enough for a delayed exact-SHA Cloudflare bot comment", async () => {
  const body = comment([{ commit_hash: sha, status: "Deployed", deployment_urls: [previewUrl] }]);
  let commentCalls = 0;
  const result = await resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 94,
    expectedCommit: sha,
    token: "github-test",
    buildAttempts: 1,
    commentAttempts: 30,
    commentIntervalMs: 0,
    fetchImpl: async url => {
      if (url.includes("/check-runs?per_page=100")) return response({ check_runs: [buildCheck()] });
      if (url.includes("/issues/94/comments")) {
        commentCalls++;
        return response(commentCalls <= 20 ? [] : [body]);
      }
      throw new Error("Unexpected API route: " + url);
    }
  });
  assert.equal(result, previewUrl);
  assert.equal(commentCalls, 21);
});

test("fails closed when the exact-SHA Workers Build fails", async () => {
  let commentCalls = 0;
  await assert.rejects(resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 69,
    expectedCommit: sha,
    token: "github-test",
    buildAttempts: 1,
    commentAttempts: 1,
    fetchImpl: async url => {
      if (url.includes("/check-runs?per_page=100")) {
        return response({ check_runs: [buildCheck({ conclusion: "failure" })] });
      }
      if (url.includes("/issues/69/comments")) commentCalls++;
      throw new Error("Unexpected API route after failed build: " + url);
    }
  }), /concluded failure/);
  assert.equal(commentCalls, 0);
});

test("fails closed for short SHA and missing GitHub token", async () => {
  assert.throws(() => selectPreviewUrl([], sha.slice(0, 7)), /40-character/);
  await assert.rejects(resolvePreview({ repository: "yqh-core/blueprint-atlas", prNumber: 69, expectedCommit: sha }), /GITHUB_TOKEN/);
});


test("derives a candidate Preview host only from a successful exact-SHA Build when API token and bot comment are absent", async () => {
  let commentCalls = 0;
  const result = await resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 101,
    expectedCommit: sha,
    token: "github-test",
    buildAttempts: 1,
    commentAttempts: 1,
    fetchImpl: async url => {
      if (url.includes("/check-runs?per_page=100")) return response({ check_runs: [buildCheck()] });
      if (url.includes("/issues/101/comments")) {
        commentCalls++;
        return response([]);
      }
      throw new Error("Unexpected API route: " + url);
    }
  });
  assert.equal(result, "https://test-branch-blueprint-atlas.yqhgry.workers.dev");
  assert.equal(commentCalls, 1);
});

test("does not derive a Preview host when exact-SHA Workers Build details are not a Worker Preview path", async () => {
  await assert.rejects(resolvePreview({
    repository: "yqh-core/blueprint-atlas",
    prNumber: 101,
    expectedCommit: sha,
    token: "github-test",
    buildAttempts: 1,
    commentAttempts: 1,
    fetchImpl: async url => {
      if (url.includes("/check-runs?per_page=100")) {
        return response({ check_runs: [buildCheck({ details_url: "https://dash.cloudflare.com/" + accountId + "/workers/services/view/blueprint-atlas/production/builds/" + buildUuid })] });
      }
      if (url.includes("/issues/101/comments")) return response([]);
      throw new Error("Unexpected API route: " + url);
    }
  }), /Worker Preview build path/);
});

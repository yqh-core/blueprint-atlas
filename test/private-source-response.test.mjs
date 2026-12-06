import test from "node:test";
import assert from "node:assert/strict";
import { createPrivateSourceResponse } from "../lib/private-source-response.mjs";

const authorization = { allowed: true, packageId: "sample-kit", packageVersion: "1.2.0" };
function stream() {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode("zip-bytes"));
      controller.close();
    }
  });
}
function objectResult(overrides = {}) {
  return {
    found: true,
    packageId: "sample-kit",
    packageVersion: "1.2.0",
    bytes: 9,
    body: stream(),
    contentType: "application/zip",
    ...overrides
  };
}

test("authorized source is returned as a private no-store attachment", async () => {
  const response = createPrivateSourceResponse({ authorization, objectResult: objectResult() });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Content-Type"), "application/zip");
  assert.equal(response.headers.get("Content-Length"), "9");
  assert.equal(response.headers.get("Content-Disposition"), 'attachment; filename="sample-kit-1.2.0.zip"');
  assert.equal(response.headers.get("Cache-Control"), "private, no-store, max-age=0");
  assert.equal(response.headers.get("Pragma"), "no-cache");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(response.headers.get("Referrer-Policy"), "no-referrer");
  assert.equal(await response.text(), "zip-bytes");
});

test("unauthorized requests never receive a source response", async () => {
  const response = createPrivateSourceResponse({ authorization: { allowed: false }, objectResult: objectResult() });
  assert.equal(response.status, 403);
  assert.match(await response.text(), /not authorized/);
});

test("missing and unavailable objects map to safe HTTP statuses", () => {
  assert.equal(createPrivateSourceResponse({ authorization, objectResult: { found: false, reason: "private_source_object_missing" } }).status, 404);
  assert.equal(createPrivateSourceResponse({ authorization, objectResult: { found: false, reason: "private_source_storage_unavailable" } }).status, 503);
  assert.equal(createPrivateSourceResponse({ authorization, objectResult: { found: false, reason: "private_source_object_metadata_mismatch" } }).status, 502);
});

test("response refuses package, version, length, content-type and stream mismatches", () => {
  for (const invalid of [
    { packageId: "../other" },
    { packageVersion: "2.0.0" },
    { bytes: 0 },
    { bytes: Number.MAX_SAFE_INTEGER + 1 },
    { contentType: "text/html" },
    { body: null }
  ]) {
    const response = createPrivateSourceResponse({ authorization, objectResult: objectResult(invalid) });
    assert.equal(response.status, 502);
  }
});

test("all non-success responses are also non-cacheable and nosniff", () => {
  for (const response of [
    createPrivateSourceResponse({ authorization: { allowed: false }, objectResult: objectResult() }),
    createPrivateSourceResponse({ authorization, objectResult: { found: false, reason: "private_source_object_missing" } })
  ]) {
    assert.match(response.headers.get("Cache-Control"), /no-store/);
    assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  }
});

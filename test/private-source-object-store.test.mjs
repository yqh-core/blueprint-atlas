import test from "node:test";
import assert from "node:assert/strict";
import { readAuthorizedSourceObject } from "../lib/private-source-object-store.mjs";

const sha256 = "b".repeat(64);
const authorization = {
  allowed: true,
  objectKey: "private/blueprints/sample-kit/1.2.0/" + sha256 + ".zip",
  packageId: "sample-kit",
  packageVersion: "1.2.0",
  licenseVersion: "1.0.0",
  sha256,
  bytes: 2048
};
const body = { getReader() {} };
const storedObject = {
  body,
  size: 2048,
  etag: "opaque-etag",
  customMetadata: {
    sha256,
    packageId: "sample-kit",
    packageVersion: "1.2.0",
    licenseVersion: "1.0.0"
  }
};

function bucketReturning(object) {
  const calls = [];
  return {
    calls,
    async get(key) {
      calls.push(key);
      return object;
    }
  };
}

test("private object adapter streams only a matching authorized artifact", async () => {
  const bucket = bucketReturning(storedObject);
  const result = await readAuthorizedSourceObject({ bucket, authorization });
  assert.equal(result.found, true);
  assert.equal(result.body, body);
  assert.equal(result.bytes, authorization.bytes);
  assert.equal(result.sha256, sha256);
  assert.equal(result.contentType, "application/zip");
  assert.equal(result.filename, "sample-kit-1.2.0.zip");
  assert.equal("url" in result, false);
  assert.equal("signedUrl" in result, false);
  assert.deepEqual(bucket.calls, [authorization.objectKey]);
});

test("private object adapter never touches storage without explicit authorization", async () => {
  const bucket = bucketReturning(storedObject);
  assert.equal((await readAuthorizedSourceObject({ bucket, authorization: { ...authorization, allowed: false } })).reason, "source_download_not_authorized");
  assert.equal((await readAuthorizedSourceObject({ bucket })).reason, "source_download_not_authorized");
  assert.deepEqual(bucket.calls, []);
});

test("private object adapter rejects malformed keys and unavailable storage", async () => {
  const bucket = bucketReturning(storedObject);
  assert.equal((await readAuthorizedSourceObject({ bucket, authorization: { ...authorization, objectKey: "https://example.com/a.zip" } })).reason, "source_download_authorization_malformed");
  assert.equal((await readAuthorizedSourceObject({ bucket: {}, authorization })).reason, "private_bucket_unavailable");
  assert.deepEqual(bucket.calls, []);
});

test("private object adapter fails closed for missing objects and storage errors", async () => {
  assert.equal((await readAuthorizedSourceObject({ bucket: bucketReturning(null), authorization })).reason, "private_source_object_missing");
  const brokenBucket = { async get() { throw new Error("storage detail must not escape"); } };
  assert.equal((await readAuthorizedSourceObject({ bucket: brokenBucket, authorization })).reason, "private_source_storage_unavailable");
});

test("private object adapter rejects size, digest and package metadata mismatches", async () => {
  for (const object of [
    { ...storedObject, size: 2047 },
    { ...storedObject, customMetadata: { ...storedObject.customMetadata, sha256: "c".repeat(64) } },
    { ...storedObject, customMetadata: { ...storedObject.customMetadata, packageId: "other-kit" } },
    { ...storedObject, customMetadata: { ...storedObject.customMetadata, packageVersion: "2.0.0" } },
    { ...storedObject, customMetadata: { ...storedObject.customMetadata, licenseVersion: "2.0.0" } },
    { ...storedObject, body: null }
  ]) {
    const result = await readAuthorizedSourceObject({ bucket: bucketReturning(object), authorization });
    assert.equal(result.found, false);
    assert.ok(["private_source_object_metadata_mismatch", "private_source_object_body_missing"].includes(result.reason));
  }
});

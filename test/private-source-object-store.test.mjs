import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readAuthorizedSourceObject, stagePrivateSourceObject } from "../lib/private-source-object-store.mjs";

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
  checksums: { sha256: new Uint8Array(32).fill(0xbb).buffer },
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

test("private source staging verifies exact bytes, stores R2 SHA-256 and never overwrites content keys", async () => {
  const bytes = new TextEncoder().encode("verified source bytes");
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const artifact = {
    schemaVersion: "1.0.0", packageId: "sample-kit", packageVersion: "1.2.0",
    licenseVersion: "1.0.0", sourceCommit: "a".repeat(40), sha256,
    objectKey: "private/blueprints/sample-kit/1.2.0/" + sha256 + ".zip",
    bytes: bytes.byteLength, status: "staged"
  };
  let putCall;
  const bucket = {
    async put(key, value, options) {
      putCall = { key, value, options };
      const checksum = Uint8Array.from(Buffer.from(sha256, "hex")).buffer;
      return { size: value.byteLength, checksums: { sha256: checksum }, customMetadata: options.customMetadata };
    }
  };
  const result = await stagePrivateSourceObject({ bucket, artifact, bodyBytes: bytes });
  assert.equal(result.staged, true);
  assert.equal(result.sha256, sha256);
  assert.equal(result.objectKey, artifact.objectKey);
  assert.equal("url" in result, false);
  assert.equal("signedUrl" in result, false);
  assert.equal(putCall.key, artifact.objectKey);
  assert.equal(putCall.options.sha256, sha256);
  assert.equal(putCall.options.onlyIf.etagDoesNotMatch, "*");
  assert.equal(putCall.options.httpMetadata.contentType, "application/zip");
  assert.equal(putCall.options.customMetadata.sourceCommit, artifact.sourceCommit);

  const existingBucket = { async put() { return null; } };
  assert.equal((await stagePrivateSourceObject({ bucket: existingBucket, artifact, bodyBytes: bytes })).reason,
    "private_source_object_already_exists");
  const noWriteBucket = { async put() { throw new Error("must not be reached"); } };
  assert.equal((await stagePrivateSourceObject({ bucket: noWriteBucket, artifact: { ...artifact, sha256: "c".repeat(64), objectKey: artifact.objectKey.replace(sha256, "c".repeat(64)) }, bodyBytes: bytes })).reason,
    "private_source_upload_digest_mismatch");
  assert.equal((await stagePrivateSourceObject({ bucket: noWriteBucket, artifact: { ...artifact, status: "available" }, bodyBytes: bytes })).reason,
    "private_source_artifact_must_be_staged");
});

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

test("private object adapter requires the checksum R2 verified at upload time", async () => {
  assert.equal((await readAuthorizedSourceObject({
    bucket: bucketReturning({ ...storedObject, checksums: {} }), authorization
  })).reason, "private_source_object_checksum_missing");
  assert.equal((await readAuthorizedSourceObject({
    bucket: bucketReturning({ ...storedObject, checksums: { sha256: new Uint8Array(32).fill(0xcc).buffer } }), authorization
  })).reason, "private_source_object_checksum_mismatch");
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


test("staged-object metadata verification uses R2 HEAD and checks stored SHA-256 without reading the body", async () => {
  const { verifyPrivateSourceObjectMetadata } = await import("../lib/private-source-object-store.mjs");
  const bytes = new TextEncoder().encode("verified source bytes");
  const digest = createHash("sha256").update(bytes).digest("hex");
  const artifact = {
    schemaVersion: "1.0.0", packageId: "sample-kit", packageVersion: "1.2.0",
    licenseVersion: "1.0.0", sourceCommit: "a".repeat(40), sha256: digest,
    objectKey: "private/blueprints/sample-kit/1.2.0/" + digest + ".zip",
    bytes: bytes.byteLength, status: "staged"
  };
  let calls = 0;
  const object = {
    key: artifact.objectKey,
    size: bytes.byteLength,
    checksums: { sha256: Uint8Array.from(Buffer.from(digest, "hex")).buffer },
    customMetadata: {
      sha256: digest, packageId: artifact.packageId,
      packageVersion: artifact.packageVersion, licenseVersion: artifact.licenseVersion,
      sourceCommit: artifact.sourceCommit
    }
  };
  const bucket = {
    async head(key) { calls++; assert.equal(key, artifact.objectKey); return object; },
    async get() { throw new Error("HEAD verification must not read archive bytes"); }
  };
  const result = await verifyPrivateSourceObjectMetadata({ bucket, artifact });
  assert.equal(result.verified, true);
  assert.equal(result.sha256, digest);
  assert.equal(calls, 1);
  assert.equal((await verifyPrivateSourceObjectMetadata({ bucket: { head: async () => null }, artifact })).reason,
    "private_source_object_missing");
  assert.equal((await verifyPrivateSourceObjectMetadata({
    bucket: { head: async () => ({ ...object, checksums: {} }) }, artifact
  })).reason, "private_source_object_checksum_missing");
  assert.equal((await verifyPrivateSourceObjectMetadata({
    bucket: { head: async () => ({ ...object, size: object.size + 1 }) }, artifact
  })).reason, "private_source_object_metadata_mismatch");
});

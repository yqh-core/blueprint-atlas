import test from "node:test";
import assert from "node:assert/strict";
import { resolveLicenseeContext } from "../lib/licensee-auth-context.mjs";

const key = "test-only-identity-key-with-at-least-256-bits-000000";
const verifier = claims => ({ async verifySession() { return claims; } });
const request = body => ({
  headers: { get(name) { return name.toLowerCase() === "cookie" ? "atlas_session=opaque-test-session" : null; } },
  async json() { return body; }
});
const now = Date.parse("2026-12-06T10:00:00Z");
const claims = {
  iss: "https://identity.example",
  aud: ["blueprint-atlas"],
  sub: "provider-user-subject-123",
  exp: Math.floor(now / 1000) + 600,
  iat: Math.floor(now / 1000) - 10
};
const config = {
  identityKey: key,
  expectedIssuer: "https://identity.example",
  expectedAudience: "blueprint-atlas",
  now
};

test("trusted provider claims derive a stable opaque licensee identity without returning PII", async () => {
  const first = await resolveLicenseeContext({
    request: request({ licenseeId: "forged-account-001" }),
    sessionVerifier: verifier(claims), ...config
  });
  const second = await resolveLicenseeContext({
    request: request({ licenseeId: "forged-account-999" }),
    sessionVerifier: verifier(claims), ...config
  });
  assert.equal(first.authenticated, true);
  assert.match(first.licenseeId, /^licensee_v1_[a-f0-9]{64}$/);
  assert.equal(first.licenseeId, second.licenseeId);
  assert.equal(first.sessionExpiresAt, new Date(claims.exp * 1000).toISOString());
  assert.equal("sub" in first, false);
  assert.equal("email" in first, false);
  assert.equal("licenseeId" in await request({licenseeId:"forged"}).json(), true);
  assert.notEqual(first.licenseeId, "forged-account-001");
});

test("auth context fails closed for expired, wrong-issuer, wrong-audience and future sessions", async () => {
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: verifier({ ...claims, exp: now / 1000 - 1 }), ...config
  })).reason, "auth_session_expired");
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: verifier({ ...claims, iss: "https://evil.example" }), ...config
  })).reason, "auth_identity_claims_invalid");
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: verifier({ ...claims, aud: ["another-app"] }), ...config
  })).reason, "auth_audience_mismatch");
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: verifier({ ...claims, nbf: now / 1000 + 60 }), ...config
  })).reason, "auth_session_not_yet_valid");
});

test("auth context rejects missing verifier, weak identity key and malformed requests", async () => {
  assert.equal((await resolveLicenseeContext({ request: request({}), ...config })).reason, "auth_verifier_unavailable");
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: verifier(claims), ...config, identityKey: "weak"
  })).reason, "licensee_identity_key_invalid");
  assert.equal((await resolveLicenseeContext({
    request: {}, sessionVerifier: verifier(claims), ...config
  })).reason, "auth_request_invalid");
  assert.equal((await resolveLicenseeContext({
    request: request({}), sessionVerifier: { async verifySession() { throw new Error("bad cookie"); } }, ...config
  })).reason, "auth_session_invalid");
});

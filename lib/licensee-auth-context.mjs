const PREFIX = "licensee_v1_";
const utf8 = new TextEncoder();

function denied(reason) {
  return { authenticated: false, reason };
}
function hex(bytes) {
  return Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");
}

/**
 * Resolve a stable opaque licensee ID from a provider-verified server session.
 *
 * sessionVerifier is injected by server configuration and must validate the
 * session signature/MAC, issuer, audience, expiry, nonce/session revocation and
 * cookie transport. This module never reads a licensee ID from request JSON,
 * query parameters, headers or local storage.
 *
 * The identity key is a server secret (>=256 bits), not a client value. Email,
 * display name and provider subject are deliberately not returned or persisted.
 */
export async function resolveLicenseeContext({
  request, sessionVerifier, identityKey, expectedIssuer, expectedAudience, now = Date.now()
} = {}) {
  if (!request || typeof request.headers?.get !== "function") return denied("auth_request_invalid");
  if (!sessionVerifier || typeof sessionVerifier.verifySession !== "function") return denied("auth_verifier_unavailable");
  if (typeof identityKey !== "string" || utf8.encode(identityKey).byteLength < 32) return denied("licensee_identity_key_invalid");
  if (typeof expectedIssuer !== "string" || !expectedIssuer || typeof expectedAudience !== "string" || !expectedAudience) {
    return denied("auth_trust_configuration_invalid");
  }
  if (!Number.isFinite(now)) return denied("auth_clock_invalid");

  let claims;
  try {
    claims = await sessionVerifier.verifySession(request);
  } catch {
    return denied("auth_session_invalid");
  }
  if (!claims || typeof claims !== "object" || Array.isArray(claims)) return denied("auth_session_invalid");
  if (claims.iss !== expectedIssuer || typeof claims.sub !== "string" || !claims.sub.trim()) {
    return denied("auth_identity_claims_invalid");
  }
  const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!audiences.includes(expectedAudience)) return denied("auth_audience_mismatch");
  if (!Number.isFinite(claims.exp) || claims.exp * 1000 <= now) return denied("auth_session_expired");
  if (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf * 1000 > now)) {
    return denied("auth_session_not_yet_valid");
  }
  if (claims.sub.length > 512) return denied("auth_subject_invalid");

  try {
    const key = await globalThis.crypto.subtle.importKey(
      "raw", utf8.encode(identityKey), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );
    const material = utf8.encode(expectedIssuer + "\u0000" + claims.sub);
    const digest = await globalThis.crypto.subtle.sign("HMAC", key, material);
    return {
      authenticated: true,
      licenseeId: PREFIX + hex(digest),
      sessionExpiresAt: new Date(claims.exp * 1000).toISOString()
    };
  } catch {
    return denied("auth_identity_derivation_failed");
  }
}

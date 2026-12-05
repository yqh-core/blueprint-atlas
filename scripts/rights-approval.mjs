import { createHash, createPublicKey, verify as verifySignature } from "node:crypto";
import { lstat, readFile } from "node:fs/promises";
import path from "node:path";

const APPROVAL_SCHEMA = "1.1.0";
const KEYRING_PATH = "rights/trust/approval-keyring.json";
const REVOCATION_PATH = "rights/revocations/registry.json";

export function canonicalizeJson(value) {
  if (Array.isArray(value)) return "[" + value.map(canonicalizeJson).join(",") + "]";
  if (value && typeof value === "object") {
    return "{" + Object.keys(value).sort().map(key => JSON.stringify(key) + ":" + canonicalizeJson(value[key])).join(",") + "}";
  }
  return JSON.stringify(value);
}
export function sha256(value) { return createHash("sha256").update(value).digest("hex"); }
function fail(message) { throw new Error(message); }
function isoTimestamp(value, label) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value)) {
    fail(label + " must be a UTC ISO-8601 timestamp.");
  }
  const time = Date.parse(value);
  if (!Number.isFinite(time)) fail(label + " is invalid.");
  return time;
}
async function readJson(file, label) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { fail(label + " cannot be read as JSON: " + error.message); }
}
function signaturePayload(record) {
  return {
    ...record,
    signature: {
      algorithm: record.signature?.algorithm,
      keyId: record.signature?.keyId,
      value: ""
    }
  };
}
function decodeSignature(value, label) {
  if (typeof value !== "string" || !/^[A-Za-z0-9+/]{86}==$/.test(value)) {
    fail(label + " must be a 64-byte base64 Ed25519 signature.");
  }
  const bytes = Buffer.from(value, "base64");
  if (bytes.length !== 64 || bytes.toString("base64") !== value) fail(label + " is not canonical base64.");
  return bytes;
}
function resolveTrustedKey(keyring, keyId, capability, signedAt, now, allowRevokedHistorical = false) {
  const matches = keyring.keys.filter(item => item.keyId === keyId);
  if (matches.length !== 1) fail("Signing key is missing or duplicated in the trusted keyring: " + keyId);
  const item = matches[0];
  if (item.algorithm !== "Ed25519") fail("Unsupported signing key algorithm: " + keyId);
  if (!Array.isArray(item.capabilities) || !item.capabilities.includes(capability)) {
    fail("Signing key lacks the required " + capability + " capability: " + keyId);
  }
  const validFrom = isoTimestamp(item.validFrom, "Trusted key validFrom");
  if (validFrom > signedAt) fail("Signing key was not valid at the approval/revocation timestamp: " + keyId);
  if (item.status === "revoked") {
    if (!allowRevokedHistorical) fail("Signing key is not active: " + keyId);
    if (!item.revokedAt) fail("Revoked signing key has no revokedAt timestamp: " + keyId);
    if (isoTimestamp(item.revokedAt, "Trusted key revokedAt") <= signedAt) {
      fail("Signing key was revoked before this approval/revocation signature: " + keyId);
    }
  } else if (item.status !== "active") {
    fail("Signing key status is invalid: " + keyId);
  } else if (item.revokedAt && isoTimestamp(item.revokedAt, "Trusted key revokedAt") <= now) {
    fail("Signing key has been revoked: " + keyId);
  }
  const publicKey = createPublicKey(item.publicKeyPem);
  if (publicKey.asymmetricKeyType !== "ed25519") fail("Trusted key is not an Ed25519 public key: " + keyId);
  const fingerprint = sha256(publicKey.export({ type: "spki", format: "der" }));
  if (fingerprint !== item.publicKeySha256) fail("Trusted key fingerprint does not match its public key: " + keyId);
  return { publicKey, fingerprint, keyId };
}
function verifyRecordSignature(record, keyring, capability, signedAt, now, label, allowRevokedHistorical = false) {
  if (!record.signature || record.signature.algorithm !== "Ed25519") fail(label + " requires an Ed25519 signature.");
  const signer = resolveTrustedKey(keyring, record.signature.keyId, capability, signedAt, now, allowRevokedHistorical);
  const signatureBytes = decodeSignature(record.signature.value, label + " signature");
  const payload = Buffer.from(canonicalizeJson(signaturePayload(record)), "utf8");
  if (!verifySignature(null, payload, signer.publicKey, signatureBytes)) fail(label + " signature verification failed.");
  return signer;
}

export async function verifyRightsGovernance(root, options = {}) {
  const now = options.now ?? Date.now();
  const keyringBytes = await readFile(path.resolve(root, KEYRING_PATH));
  const keyring = JSON.parse(keyringBytes.toString("utf8"));
  if (keyring.schemaVersion !== "1.0.0" || !Array.isArray(keyring.keys)) {
    fail("Trusted approval keyring schema is missing or unsupported.");
  }
  const keyIds = keyring.keys.map(item => item.keyId);
  if (new Set(keyIds).size !== keyIds.length) fail("Trusted approval keyring contains duplicate key IDs.");
  for (const item of keyring.keys) {
    if (!item || typeof item.keyId !== "string" || !/^[a-z0-9][a-z0-9.-]{2,79}$/.test(item.keyId)) {
      fail("Trusted approval keyring contains an invalid key ID.");
    }
    if (item.status === "revoked") {
      if (!item.revokedAt || !item.revocationReference) fail("Revoked signing key must include revokedAt and revocationReference: " + item.keyId);
      isoTimestamp(item.revokedAt, "Trusted key revokedAt");
    } else if (item.status !== "active") {
      fail("Trusted signing key status is invalid: " + item.keyId);
    }
    if (!Array.isArray(item.capabilities) || !item.capabilities.length ||
      item.capabilities.some(value => !["approve", "revoke"].includes(value)) ||
      new Set(item.capabilities).size !== item.capabilities.length) {
      fail("Trusted signing key capabilities are invalid: " + item.keyId);
    }
    const validFrom = isoTimestamp(item.validFrom, "Trusted key validFrom");
    const publicKey = createPublicKey(item.publicKeyPem);
    if (publicKey.asymmetricKeyType !== "ed25519") fail("Trusted key is not an Ed25519 public key: " + item.keyId);
    const fingerprint = sha256(publicKey.export({ type: "spki", format: "der" }));
    if (fingerprint !== item.publicKeySha256) fail("Trusted key fingerprint does not match its public key: " + item.keyId);
    if (item.revokedAt && isoTimestamp(item.revokedAt, "Trusted key revokedAt") < validFrom) {
      fail("Trusted key revocation predates its validFrom: " + item.keyId);
    }
  }
  const revocationBytes = await readFile(path.resolve(root, REVOCATION_PATH));
  const revocations = JSON.parse(revocationBytes.toString("utf8"));
  if (revocations.schemaVersion !== "1.0.0" || !Array.isArray(revocations.records)) {
    fail("Approval revocation registry schema is missing or unsupported.");
  }
  const seen = new Set();
  for (const record of revocations.records) {
    if (!record || typeof record.approvalId !== "string" || !/^[a-z0-9][a-z0-9.-]{2,79}$/.test(record.approvalId)) {
      fail("Approval revocation record has an invalid approvalId.");
    }
    if (seen.has(record.approvalId)) fail("Approval revocation registry contains duplicate approval IDs.");
    seen.add(record.approvalId);
    const revokedAt = isoTimestamp(record.revokedAt, "revokedAt");
    if (typeof record.reason !== "string" || record.reason.trim().length < 8) fail("Approval revocation reason is missing or too short.");
    if (typeof record.evidenceReference !== "string" || record.evidenceReference.trim().length < 8) fail("Approval revocation evidenceReference is missing or too short.");
    verifyRecordSignature(record, keyring, "revoke", revokedAt, now, "Approval revocation", true);
  }
  return {
    keyring,
    revocations,
    revocationRegistrySha256: sha256(revocationBytes)
  };
}

export async function verifyRightsApproval(root, reference, options = {}) {
  const now = options.now ?? Date.now();
  const normalizedReference = String(reference || "").replaceAll("\\", "/");
  if (!/^rights\/approvals\/[a-z0-9][a-z0-9.-]*\.json$/.test(normalizedReference)) {
    fail("Rights approval reference must point to a JSON record under rights/approvals/.");
  }
  const approvalPath = path.resolve(root, normalizedReference);
  const approvalsRoot = path.resolve(root, "rights", "approvals") + path.sep;
  if (!approvalPath.startsWith(approvalsRoot)) fail("Rights approval path escapes rights/approvals.");
  const approvalInfo = await lstat(approvalPath).catch(() => null);
  if (!approvalInfo?.isFile() || approvalInfo.isSymbolicLink()) {
    fail("Rights approval reference must be an existing regular JSON file (not a symlink).");
  }
  const approvalBytes = await readFile(approvalPath);
  const approval = JSON.parse(approvalBytes.toString("utf8"));
  if (approval.schemaVersion !== APPROVAL_SCHEMA) fail("Unsupported rights-owner approval schemaVersion; expected " + APPROVAL_SCHEMA + ".");
  if (approval.status !== "approved") fail("Rights-owner approval record is not approved (status must be approved).");
  if (typeof approval.approvalId !== "string" || !/^[a-z0-9][a-z0-9.-]{2,79}$/.test(approval.approvalId)) {
    fail("Rights-owner approval ID is invalid.");
  }
  const approvedAt = isoTimestamp(approval.approvedAt, "approvedAt");
  if (approvedAt > now + 5 * 60 * 1000) fail("Approval record is dated in the future.");
  if (approval.expiresAt && isoTimestamp(approval.expiresAt, "expiresAt") <= now) fail("Rights-owner approval record has expired.");

  const governance = await verifyRightsGovernance(root, { now });
  const signer = verifyRecordSignature(approval, governance.keyring, "approve", approvedAt, now, "Rights-owner approval");
  const revoked = governance.revocations.records.some(record => record.approvalId === approval.approvalId && Date.parse(record.revokedAt) <= now);
  if (revoked) fail("Rights-owner approval has been revoked: " + approval.approvalId);

  return {
    approval,
    approvalBytes,
    approvalReference: normalizedReference,
    signingKeyId: signer.keyId,
    signingKeyFingerprintSha256: signer.fingerprint,
    revocationRegistrySha256: governance.revocationRegistrySha256
  };
}

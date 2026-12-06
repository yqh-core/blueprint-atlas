# Rights-owner approval record — template only

**Status: TEMPLATE ONLY. This file does not approve any package and must not be used as a release reference.**

A real record may be created under `rights/approvals/<approval-id>.json` only after the legal rights owner (or a documented authorised representative) has reviewed and explicitly approved the exact scope. Do not copy this template into that folder as an `approved` record without a genuine decision and supporting evidence.

The machine-readable contract is `schemas/rights-owner-approval.schema.v1.json` (schemaVersion `1.1.0`). The record must be signed with Ed25519 by a key registered in `rights/trust/approval-keyring.json`; CI checks the key fingerprint, capability, validity, signature and live revocation registry.

The approval must identify the legal rights owner, the basis on which the approver may grant rights, and a durable reference to the underlying signed approval/resolution. The Ed25519 signature protects the exact record and verifies possession of a trusted key. It does **not** independently prove the signer's identity or legal authority; those must be verified out of band before registering the public key.

The record is bound to the exact source commit and Git tree; SHA-256 of the ordered source-file inventory; the exact package ID set from the canonical source inventory and per-package external-use/licence class; root repository licence; every package licence file Git blob ID; and all shared media Git blob IDs. Any source, licence, entitlement or shared-asset change invalidates the binding and requires a new approval record.

After independent identity/authority verification and an explicit scope decision, register only the public key and its SHA-256 fingerprint. Keep its private key outside the repository, preferably offline. Sign a completed JSON record locally with `BLUEPRINT_RIGHTS_SIGNING_KEY_ID` and `BLUEPRINT_RIGHTS_PRIVATE_KEY_FILE` set, then commit the signed record. Use `node scripts/revoke-rights-approval.mjs rights/approvals/<id>.json "reason" "evidence-reference"` for a signed approval-specific revocation. Mark a compromised signer key `status: "revoked"` in the keyring to invalidate every approval made by it. Revocations are not undone; a new grant requires a new approval ID and fresh signature.

No actual approval JSON or trusted public key currently exists in this repository. All ten products remain All Rights Reserved, publisher attestation pending, and external/commercial rights not granted.

# Rights approval revocations

`registry.json` is the append-only record of approval-specific revocations. A revocation identifies the approval ID, effective UTC time, reason and durable evidence reference. Each record must carry an Ed25519 signature from a trusted key with the `revoke` capability.

The release validator verifies every revocation record and rejects an approval once its revocation is effective. Revocation is irreversible for that approval ID; a later grant requires a new approval ID, exact source/licence fingerprints and a fresh signature.

For an emergency signer-key withdrawal, mark the key `status: "revoked"` in `rights/trust/approval-keyring.json`. This invalidates all approvals signed by that key, independent of their individual records.

The registry is currently empty. No approval or commercial right has been granted.

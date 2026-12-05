# Rights approval trust keyring

The keyring currently contains **no trusted public keys**. That is intentional: no rights-owner key has been identity-checked or registered, and no commercial release is authorised.

A public key may be added only after the rights owner (or a documented authorised representative) has been independently identified and their authority to grant the exact package rights has been checked out of band. Record the Ed25519 public key, SHA-256 fingerprint, permitted capabilities (approve/revoke), validity start and revocation status. Never commit a private key.

The release validator requires a key with the `approve` capability, an active status and a matching public-key fingerprint. Marking a key `revoked` disables every approval signed by it. A new key requires a new approval record and signature; do not silently re-sign an old approval.

Key registration is a governance/trust decision, not a CI-generated fact. A green workflow does not establish identity or legal authority.

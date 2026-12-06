# 2026-12-06 — Private source artifact registry

## Delivered in this engineering batch

- Added an unapplied second D1 migration for an immutable private artifact inventory and append-only lifecycle event ledger.
- Registration binds exact release-manifest bytes, top-level and per-package source inventory hashes, archive digest/size and private R2 metadata. It performs a metadata-only `head()` check and always creates a `staged` record.
- Promotion is separate, revalidates the exact release-manifest byte digest and R2 metadata, and uses a trusted server-side rights verifier.
- Promotion requires valid signature, not-revoked proof, exact package entitlement, commercial/client/agency/custom rights and independently verified signer authority evidence.
- Database triggers allow only `staged → available → withdrawn` and `staged → withdrawn`; `withdrawn` is terminal. Events are append-only; direct state mutation and deletion are blocked.
- Added a server-only read model that returns only an available artifact for an exact package/version/licence tuple.

## Not activated

- Migration 0002 is not applied to production D1.
- No production R2 bucket/binding or real artifact has been provisioned.
- All 11 packages remain All Rights Reserved; real rights-holder attestation and exact-scope approval remain unresolved.
- The rights-verifier callback is a trusted server-side contract; tests use synthetic proof only and do not represent actual signer/legal evidence.
- The route-ready download handler remains unmounted. No identity provider, payment provider, checkout, commercial grant or paid delivery is active.

## Acceptance gate

One exact-head full CI run is required. Preview scope follows the repository workflow. This batch adds library/schema/SQL contracts rather than a Worker route; a green test does not mean the registry migration or any download path is active.

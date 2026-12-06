# 2026-12-06 — Route-ready private source delivery orchestration

## Delivered engineering boundary

- Adds `handlePrivateSourceDownload()` as a dependency-injected route handler, not mounted in `worker.js`.
- Derives the opaque licensee ID only through the trusted server session verifier; no client-supplied owner identifier is accepted.
- Uses account-scoped order and grant SQL reads; foreign or mismatched records return the same not-found result.
- Confirms paid/partially-refunded order state, exact order/grant/package/version/licence linkage, active entitlement, rights approval and available artifact.
- Loads package manifest and artifact through a server-side resolver using only the immutable order scope.
- Applies fixed-window per-account download rate limiting before R2 reads.
- Reuses the private R2 adapter's stored checksum and exact metadata verification and the safe private ZIP response helper.
- Wraps the R2 body in a pull-based stream that records requested, authorized, streamed, completed or failed events. It does not report completion unless the actual byte count equals the expected archive size; short/oversized streams and client cancellation are recorded as failure.
- No object key, signed URL, bucket URL, secret, email or provider subject is exposed.

## Tests

Tests cover trusted-session ownership, ignored forged query owner, cross-account denial, exact paid order/grant scope, rate limit before object read, unavailable private objects, withdrawn artifact rejection, stream size mismatch and non-GET rejection. Fixtures use synthetic in-memory SQLite, synthetic sessions and a fake private bucket.

## Not activated

- Handler is not imported into `worker.js`; no public route exists.
- No real login/session provider or production identity secret is configured.
- No production D1 migration/binding or R2 bucket/binding is applied.
- No production artifact registry or available package artifact exists.
- All 11 packages remain All Rights Reserved; no grants, checkout or paid download is active.

## Acceptance gate

One exact-head full CI run is required. Preview scope is decided by the repository workflow. No production deployment acceptance should be used to imply the handler is mounted; the worker entrypoint remains unchanged.

# Blueprint Atlas — commerce, account and private delivery boundaries

**Status:** tested provider-neutral persistence and storage adapters; no production D1/R2 binding, account route, checkout or paid download route is enabled.  
**Updated:** 2026-12-06  
**Base migrations:** `migrations/0001_commerce_ledger.sql` and `migrations/0002_private_source_artifact_registry.sql` (both tested in CI and not applied in production).

## Architecture

The commerce path is deliberately separated into five trust boundaries:

1. **Identity:** a provider-specific session verifier validates the incoming secure session; `lib/licensee-auth-context.mjs` derives an opaque, versioned HMAC licensee ID. The browser never chooses the account ID.
2. **Order and payment ledger:** `lib/d1-commerce-repository.mjs` stores an immutable server-priced SKU/package/version/licence snapshot and normalized provider event identity/digest.
3. **Lifecycle orchestration:** `lib/d1-commerce-lifecycle-repository.mjs` handles refunds, disputes, chargebacks, immutable audit, retryable outbox and reconciliation.
4. **Entitlement:** a grant is bound to exactly one licensee, package/version, licence version, permission set, order and source event. Provider-controlled changes are applied only through atomic verified-event transactions.
5. **Private source delivery:** `lib/private-source-object-store.mjs` stages immutable content-addressed ZIPs in a private R2-compatible bucket and reads only after the caller has independently authorized the download. No public or signed URL is returned by this adapter.

## Account identity and owner-scoped queries

`resolveLicenseeContext()` requires a server-injected session verifier, expected issuer/audience and a secret identity key of at least 256 bits. It validates issuer, audience, expiry and not-before claims, then derives `licensee_v1_<HMAC-SHA256>` from issuer + subject. It does not read a licensee ID from request JSON, query parameters, headers or browser storage, and it does not return the provider subject or email.

The injected verifier remains responsible for provider signature/MAC validation, algorithm allow-listing, secure cookie/session transport, revocation, nonce/session checks and session rotation. The helper is a trust adapter, not a login provider or full account-management UI. No provider, production identity key or login route is configured.

Use only these owner-scoped read APIs in request handlers:
- `getCommerceOrderForLicensee()` and `listCommerceOrdersForLicensee()`;
- `getEntitlementGrantForLicensee()` and `listEntitlementGrantsForLicensee()`;
- `listDownloadHistoryForLicensee()`.

The raw ID-only getters are internal repository primitives and must not be exposed as user-facing handlers. Pass `authenticatedLicenseeId` only from the verified server context. A request-supplied owner ID must never override it. A foreign record ID returns the same result as a missing record to avoid IDOR disclosure.

## Paid settlement

`settleVerifiedPaidOrder()` is the only successful payment finalization path. It requires:
- a canonical normalized `payment.succeeded` event;
- provider event ID, order ID, exact licensee/package/package version/licence version match;
- verified captured amount and ISO currency equal to the immutable server-priced order;
- a server-created grant bound to that exact order/event;
- confirmed publisher attestation, explicit `externalUse: granted` and explicit `commercialLicense: granted`.

One D1 `batch()` performs the guarded order transition, event finalization and grant insert. Each subsequent statement is gated by the exact prior database state. SQL exceptions roll back the batch; zero-row guard failures return a precondition failure and do not issue a grant. Duplicate delivery is idempotent. `receivedAt` is the first observed delivery timestamp, not payment-event identity; a redelivery with the same immutable provider event identity but a later received timestamp is accepted.

The legacy `finishPaymentEvent(status='processed')` path is blocked. A browser success redirect is never payment proof. The caller must verify the provider signature over the raw body, timestamp/replay window and provider account/environment before persisting normalized fields. Raw bodies, secrets and unnecessary personal data are not stored.

## Refund, dispute and chargeback state machine

`applyVerifiedCommerceLifecycleEvent()` handles normalized:
- `payment.refund.partial` and `payment.refund.full` (incremental refund amounts in minor currency units);
- `payment.dispute.opened`, `payment.dispute.won`, `payment.dispute.lost`;
- `payment.chargeback`.

The order, payment-event finalization, grant state, append-only audit record and outbox event are issued in one D1 batch. Provider event ordering is compared using UTC epoch milliseconds rather than locale-formatted timestamps; strictly stale/equal events fail closed and remain visible to reconciliation.

| Verified provider outcome | Order state | Grant state |
|---|---|---|
| Partial refund, remaining balance positive | `partially_refunded` | Remains active unless cumulative refund closes the order |
| Cumulative refund reaches full order amount | `refunded` | Revoked |
| Dispute opened | `disputed` | Suspended with `payment_dispute_open` reason |
| Dispute won | `paid` or `partially_refunded` | Reactivated only when suspended by that dispute |
| Dispute lost / chargeback | `chargeback` | Revoked terminally |

Refund totals cannot exceed the order amount. A provider's `payment.refund.full` event must equal the remaining amount; a partial event that cumulatively closes the order also revokes access. Admin/manual suspension requires an explicit reason. Revoked grants cannot be reactivated.

Unmatched or out-of-order provider events do not partially update the order/grant. They remain in the received-event reconciliation queue for controlled recovery rather than being silently discarded.

## Audit, outbox and recovery

The migration adds:
- `commerce_audit_events`: append-only lifecycle outcomes tied to account/order/grant/provider event; no raw webhook body or payment secret;
- `commerce_outbox`: immutable event payload identity, dedupe key, lease token/expiry, attempt count, retry/dead-letter state;
- `download_attempt_events`: append-only request/authorization/stream/completion/failure events; no URL, token or R2 object key;
- `download_rate_buckets`: atomic per-account fixed-window attempt counts.

Outbox workers must claim with a lease token, acknowledge/fail only with the active token, back off between retries, and send exhausted or orphaned expired leases to dead letter. `listCommerceReconciliationFindings()` exposes only identifiers/reason codes for paid-without-grant, stale received event and dead outbox cases. It is an operator read model, not a public endpoint.

## Private R2 object lifecycle and download audit

`stagePrivateSourceObject()`:
- accepts only a schema-valid `staged` artifact and exact byte buffer;
- computes SHA-256 over the bytes and checks digest, size and content-addressed object key;
- passes the digest to R2's `put()` integrity option;
- uses a create-only conditional write so an existing object key is never overwritten;
- verifies R2's returned size, stored checksum and package/version/licence/source-commit metadata;
- returns the opaque object key and digest only, never a URL.

`authorizeSourceDownload()` still runs separately against the authenticated licensee ID, trusted server-loaded grant, manifest and an artifact whose status is `available`. `readAuthorizedSourceObject()` requires the R2-stored SHA-256 checksum, byte size and package/version/licence metadata to match the authorization. The adapter returns a stream and metadata only after that check.

`appendDownloadAttemptEvent()` receives the owner ID separately from event JSON, scoped to trusted server authentication. Successful authorization/stream/completion events require an active grant and paid/partially-refunded matching order. Duplicate writes are idempotent; conflicting event identity is rejected. History queries are account-scoped. Per-account rate limiting is atomic.

**Not implemented/enabled:** production R2 bucket/binding, artifact registry promotion, authenticated Worker route, HTTP streaming/range/abort handling, production rate-limit configuration, customer-facing download history page, monitoring/alert destinations. No signed URL is minted. Staging an object does not set its artifact status to `available`.

## Tests and workflow

The repository uses the same migration against in-memory SQLite in Node tests. Coverage includes:
- order immutability, canonical payment event, amount/currency mismatch and duplicate webhook delivery;
- atomic paid order/event/grant settlement, rollback and zero-row guard failure;
- account-scoped order/grant lookups and pagination/IDOR rejection;
- cumulative partial/full refund, over-refund rejection, dispute suspend/win/loss and chargeback;
- stale event rejection and recovery visibility;
- audit/download append-only constraints, download retries, owner scope and rate-limit isolation;
- outbox lease fencing, retry, dead-letter and expired-lease reaping;
- R2 no-overwrite staging, exact byte hash, stored checksum, metadata and object read integrity;
- trusted session claim validation and opaque licensee ID derivation.

CI remains one sequential `verify` job with version-keyed caches and exact-head acceptance. Keep Preview and production smoke as separate gates. No matrix, manual duplicate dispatch or test deletion is justified without measured evidence. A coherent implementation batch should trigger one full exact-head validation.

## Operational/legal gates

The D1 migration remains unapplied and no production D1/R2 binding exists. No account provider, production session key, checkout, payment provider or paid download endpoint is active. All 11 runnable packages remain All Rights Reserved; publisher attestation, trusted rights signer and commercial approval remain pending. Technical adapter tests do not authorize commercial distribution or establish legal ownership.


## Entitlement suspension contract

A suspended grant must carry a machine-readable `suspensionReason` (for example `payment_dispute_open` or an explicitly supplied administrative reason). The versioned entitlement schema and `validateEntitlementGrant()` enforce:
- `status = suspended` requires a valid reason code.
- `active` and `revoked` grants must not carry a suspension reason.
- Reactivation clears the reason; revocation clears the reason and remains terminal.

This keeps the D1 row, repository read model and authorization evaluator on one contract. The code/tests for this rule are included in PR #80 and require exact-head CI validation.

Long-term stage gates and Definition of Done are in `docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md`.


## Database-enforced settlement commit receipt

A D1 batch transaction does not roll back merely because a guarded statement affects zero rows. The settlement batch ends with a receipt insert whose database trigger requires the exact paid order, processed provider event and matching immutable grant. If the grant insert is a no-op, receipt insertion raises a SQL error and rolls back the complete batch. Receipt identity is unique and append-only. Duplicate settlement checks the processed event, exact receipt and full immutable grant scope before returning success.


## Provider webhook ingress and checkout binding

A pending order is bound once to provider, provider-account ID, test/live environment and provider checkout ID through `attachCommerceCheckoutSession()`. The conditional update, paired-null database constraints and immutability trigger prevent a later webhook or client from replacing that identity. `getCommerceOrderByProviderCheckout()` resolves a verified checkout identity to the internal order; the provider payload's internal order ID is never used to select the order or owner.

`ingestVerifiedPaymentWebhook()` is a provider-neutral ingress contract. An injected provider adapter must verify the signature over the exact raw request bytes and any provider-signed timestamp/header material. Only a successful proof may supply signed timestamp, provider account identity and environment. The ingress enforces a bounded replay window and exact account/environment match against server configuration before calling the normalizer. It then resolves the checkout, checks legal order state and immutable amount/currency, calculates a SHA-256 digest of raw bytes, and stores normalized metadata only.

The event ledger includes provider account and environment in its immutable idempotency identity. A database insert trigger requires each event to match an existing server-bound checkout. Raw request bodies, signatures and secrets are never persisted.

The ingress only acknowledges verified metadata with the event left in `received`. It does not settle an order, create a grant, call a payment API or expose a webhook Worker route. A separate atomic settlement/lifecycle processor remains responsible for paid/refund/dispute state transitions. The synthetic HMAC test adapter validates this contract; it is not a production provider integration.

**Not implemented/enabled:** real provider SDK/signature protocol, provider account secrets, checkout session creation API, public Worker webhook route, production D1 migration/bindings, payment settlement endpoint or live entitlement issuance. The D1 migration remains unapplied.


## Received-event processing boundary

`lib/commerce-event-processor.mjs` is the provider-neutral dispatcher between persisted verified webhook metadata and the atomic commerce repositories. It does not verify signatures itself: the event must already have been accepted by `ingestVerifiedPaymentWebhook()`, which checked raw-body signature proof, timestamp, provider account, environment and checkout binding.

The dispatcher rechecks the persisted event's account/environment against trusted server configuration and the linked immutable order. A canonical `payment.succeeded` event is eligible only when its amount and currency match the immutable order; the server-provided SKU/rights resolver must return a grant and package manifest matching that exact order. It then delegates to `settleVerifiedPaidOrder()`, which enforces publisher attestation and explicit external/commercial permission inside the atomic settlement boundary.

Refund, dispute and chargeback events delegate to `applyVerifiedCommerceLifecycleEvent()`. Deterministic audit/outbox IDs derived from provider + event ID make retries idempotent. Already-processed paid events are acknowledged as duplicates only when the settlement receipt, event grant and grant/order link all agree.

Missing settlement context, unapproved rights, provider-account mismatch, unsupported event types and invalid order state remain unprocessed. They are not converted into paid grants or silently marked complete. The dispatcher is not mounted as a Worker route and must not be passed browser-controlled grant/manifest data.


## Route-ready private source delivery orchestration

`lib/private-source-delivery-handler.mjs` composes the existing trust boundaries without mounting a Worker route. The handler derives the opaque account ID exclusively from `resolveLicenseeContext()`, then performs owner-scoped order and grant lookups. Foreign or mismatched IDs return the same not-found response. The order/grant/package/version/licence tuple must match before the package manifest and artifact are loaded from the injected server-side resolver.

Each request rechecks paid order state, active grant, package rights, artifact availability and the account's fixed-window quota before reading private R2. It never accepts an account ID, price, object key, bucket URL or manifest from the browser. The R2 read still validates the stored checksum and exact package metadata. The response uses the existing non-cacheable ZIP attachment boundary.

Download audit now follows the actual stream lifecycle: `requested → authorized → streamed → completed`, or a terminal `failed` event for storage errors, short/oversized streams or client cancellation. Completion is recorded only when the delivered byte count equals the immutable artifact size. The stream wrapper preserves pull-based backpressure and does not pre-buffer the archive.

This remains a route-ready library, not a production endpoint. It is deliberately not imported by `worker.js`. Production session verification, identity secret, D1/R2 bindings, approved package rights, artifact registry and operational rate-limit settings remain separate release gates.


## Private source artifact registry — staged, approved and withdrawn

`migrations/0002_private_source_artifact_registry.sql` adds `private_source_artifacts` and an append-only `private_source_artifact_events` ledger. Each row binds an immutable package/version/licence, source commit, content-addressed object key, archive digest/size, exact release-manifest SHA-256, top-level source inventory and per-package source-file inventory fingerprints.

Registration uses the `stagePrivateSourceObject()` receipt and then rechecks the private R2 object with `verifyPrivateSourceObjectMetadata()`. The latter uses the Worker R2 metadata-only `head(key)` API; it checks object key, byte size, R2-stored SHA-256 and package/version/licence/source metadata without fetching the archive body. Registration always creates `staged`, even when the release manifest contains a claimed approval; no signature is accepted merely because a JSON field says approved.

Promotion is a separate operation. It requires the exact same release-manifest bytes and package archive binding; a trusted, server-injected verifier must confirm the Ed25519 approval, current non-revocation, exact package entitlement, a commercial/client/agency/custom licence and out-of-band signer authority evidence. A personal-only grant is not enough for a paid commercial source offer. The R2 HEAD verification is repeated immediately before promotion.

The event insert is the lifecycle command. SQL triggers validate the current state and apply the status update in the same transaction. Only `staged → available → withdrawn` or `staged → withdrawn` is allowed; `withdrawn` is terminal. Direct status edits, identity changes, registry deletion and event mutation are rejected. `getAvailablePrivateSourceArtifact()` resolves only the exact available package/version/licence row.

This is an unapplied migration and server-only library contract. The current handler remains unmounted; no production bucket, D1 binding, rights evidence or public route is configured. CI tests use synthetic proof fixtures and do not approve real package rights.

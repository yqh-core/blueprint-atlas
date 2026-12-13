> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

# Blueprint Atlas — commercial entitlement and delivery architecture

**Status:** engineering architecture; no payment or commercial-use permission is active.  
**Updated:** 2026-12-06

## 1. Product and revenue model

Blueprint Atlas should sell a verified starting point and clearly bounded usage rights, not merely a ZIP file.

| Layer | Customer value | Current state |
|---|---|---|
| Discovery | Browse categories, inspect details, compare packages | Available |
| Evaluation | Real demos, prompts, DESIGN.md, setup and integration guidance | Available |
| Agent handoff | Package Schema, Agent Skill, generated catalogue endpoints | Available |
| Reproducible delivery | Versioned ZIP, checksum, Registry consumer verification | Built and CI-verified; public stable release is not active |
| Usage rights | Package/version-specific licence and entitlement | Fail-closed evaluator exists; no grant is active |
| Checkout and account | Opaque account identity contract, owner-scoped D1 reads, order/receipt/download-history data model | Tested repository/auth boundary; no login provider, session issuer, checkout or customer account route |
| Private delivery | Private R2 staging/read adapter, unmounted route-ready handler, metadata-verified artifact registry, byte-counted audit and rate limit | Tested libraries and SQLite contracts; no production D1/R2 binding, identity provider, promoted real artifact or public download route |

### Recommended launch sequence

1. **Free discovery and evaluation:** keep catalogue, comparison, prompts and live demos useful without requiring an account.
2. **Single-project commercial licence:** first paid SKU after rights approval. One package ID and exact version, one named production project, one licensee, explicit commercial use, no template/source resale or redistribution.
3. **Client-delivery permission:** a separate SKU or add-on for a freelancer delivering one named client implementation. Clearly distinguish the finished client website from transfer of the reusable source kit.
4. **Bundle or membership:** only after the catalogue has enough distinct, maintained packages to justify recurring value. A subscription needs a stated update cadence and entitlement renewal rules.
5. **Agency/OEM:** negotiated terms after seat, project, contractor, embedding and redistribution controls can be enforced.

Do not launch a lifetime plan until perpetual access, future updates, support duration and termination rights are explicit. Do not copy competitor prices: their catalogue size, update promise and distribution features are not equivalent to Atlas.

## 2. Licence and entitlement model

The package manifest remains the canonical product metadata. A grant must be bound to:
- a separate `sourceDownload` capability (permission to retrieve the immutable archive; it does not itself grant personal or commercial use);
- `packageId` and exact `packageVersion`;
- exact `licenseVersion`;
- licensee/account identifier;
- granted use cases (`personalUse`, `commercialUse`, `clientDelivery`, `agencyUse`, `saasEmbedding`, `sourceRedistribution`, `resale`);
- project and seat scope where relevant;
- `issuedAt`, `validFrom`, optional `expiresAt`, status and immutable `grantId`;
- source payment/order reference and provider event reference, stored server-side only.

`schemas/entitlement-grant.schema.v1.json` defines the versioned grant contract, and `validateEntitlementGrant()` in `lib/entitlements.mjs` performs fail-closed structural checks before `evaluateEntitlement()` accepts a grant. These checks do not authenticate the issuer. The module does not issue grants, process payments, authenticate users or persist orders. Only a trusted server-side payment/administration service may create a grant after verifying the relevant event and approved package rights. Never trust a client-submitted grant object.

A payment does not widen a licence. A paid event for one SKU must not unlock a different package, package version, seat count or use case. The evaluator requires the authenticated server-side licensee ID to match the grant's opaque licensee ID; email addresses and other direct personal data do not belong in the grant record.

### Private source artifact and download authorization

`schemas/source-artifact.schema.v1.json` defines immutable metadata for a versioned archive: package/version/licence, source commit, SHA-256, byte size, availability state and an opaque private object key. It intentionally has no public URL or signed URL field. `validateSourceArtifact()` rejects public URLs, unsafe keys, digest/key mismatches, unknown fields and invalid metadata. `authorizeSourceDownload()` requires an authenticated licensee ID, a trusted server-loaded grant, the matching package manifest and an available artifact; it checks the distinct `sourceDownload` permission and the existing rights/use-case gate. On success it returns only the private object key and integrity metadata. It does not mint a signed URL, stream bytes, query R2, authenticate users or issue grants. A future delivery adapter must perform authorization server-side, read from a private bucket, issue the shortest practical single-object signed URL (or stream through the Worker), set safe download headers, rate-limit and audit the request, and never expose bucket credentials or stable public object URLs.

## 3. Checkout and payment event lifecycle

Provider selection remains open until seller legal entity, supported payout country, tax treatment, consumer-law obligations, refund policy and operational fees are confirmed. Prefer evaluating a Merchant of Record where cross-border tax collection would otherwise become a major burden; compare total fees, payout availability, supported seller jurisdictions, refund/chargeback tooling and webhook reliability before selecting one.

An initial provider-neutral event record is defined in `schemas/payment-event.schema.v1.json`. The D1 migration `migrations/0001_commerce_ledger.sql` creates normalized order, payment-event and entitlement-grant tables; it enforces a unique `(provider, event_id)` key, immutable order price/package snapshots, immutable grant scope, and a trigger requiring a grant to match a paid order. The migration is tested against an in-memory SQLite database in CI but is not applied to production and no D1 binding is configured. The persistence layer stores normalized event metadata plus a payload digest, never raw webhook bodies or secrets in the grant ledger.

Required lifecycle:
1. Create a server-side order from a fixed SKU-to-package/version/licence mapping.
2. Create provider checkout from that order; never accept arbitrary price or permission fields from the browser.
3. Verify webhook signature against the raw request body and provider secret; validate timestamp/replay window where supported.
4. Persist provider event ID under a unique constraint before side effects. Repeated deliveries must be idempotent.
5. On a verified paid/captured event, re-check package rights and create one immutable grant for the purchased SKU.
6. On refund, chargeback, dispute or cancellation, apply the policy-defined grant state transition and record the provider event. Do not silently erase history.
7. Expose receipt, licence version, package version, permitted use, download history and support/refund route to the buyer.

No checkout session, entitlement or download token is issued from an unverified client redirect. A successful return URL is not proof of payment.

## 4. Source delivery is separate from public release assets

A public GitHub Release asset is public to anyone who has its URL. It cannot enforce a paid entitlement. Therefore:
- use public GitHub Releases only for packages intentionally licensed for unrestricted public download under their exact published terms;
- use private object storage (for example, a private Cloudflare R2 bucket) plus an authenticated Worker delivery endpoint for paid source;
- authorize every download against account, order/grant, package ID, package version and licence version;
- issue short-lived, single-purpose download URLs or stream the object after authorization;
- store immutable object keys by package/version/content digest; never overwrite an existing object;
- publish SHA-256 and a signed release manifest with every delivery;
- log grant ID, artifact digest, timestamp and outcome without logging payment secrets or unnecessary personal data.

The current manual GitHub Release workflow is a **rights-approved public release path**, not a paid download gate. It must remain disabled until its signed rights gate passes. Paid delivery requires a separate private-storage path and must not reuse a public asset URL as access control.

## 5. Rights approval and supply-chain controls

The Ed25519 rights approval record must bind the exact source inventory, package set, root licence, package licence fingerprints, package entitlements and shared assets. The trusted keyring is currently empty and no approval record exists. Signature verification proves that a trusted key signed the record; it does not prove the signer's identity or legal authority. Those require out-of-band verification.

The package ID set must be derived from `assets/package-source-manifest.json` and match the `blueprints/` directory exactly. Never hard-code a catalogue count in a legal or release gate. A newly added package must be included explicitly in a new approval record before a release can proceed.

The public demos, screenshots, source inventory and successful CI do not establish copyright ownership. Publisher attestation, conflict checks and qualified legal review remain separate gates.

## 6. Security and operational acceptance

Before checkout is enabled, require:
- authenticated account model with secure sessions and account recovery;
- server-side SKU catalogue and price mapping;
- webhook signature verification, idempotency and replay protection;
- immutable order, payment-event and entitlement ledgers;
- least-privilege secrets and rotation;
- rate-limited, entitlement-checked download endpoint;
- private object storage, content digest verification and short-lived access;
- refund, dispute, chargeback, cancellation and grant revocation handling;
- privacy notice, retention policy, support contact and seller identity;
- automated tests for forged webhooks, duplicate events, wrong SKU, version mismatch, expired grants, revoked grants, refund replay and unauthorized downloads;
- production smoke against exact deployed SHA, with no secrets or personal data in logs.

## 7. What is intentionally not being activated

As of this update:
- all 11 runnable packages remain All Rights Reserved;
- publisher authorship attestation remains pending;
- the rights keyring and approval registry are empty;
- no external-use or commercial-use licence is granted;
- no public stable package release is published;
- no account, payment checkout or paid download service is implemented;
- no customer, purchase or revenue claims are made.

Engineering can make the commercial path reproducible and testable. It cannot manufacture a rights-owner decision or legal authority.


## 8. Engineering implementation status — 2026-12-06

The design has advanced from interfaces into tested code boundaries, but production activation remains deliberately off.

### Account identity and ownership
- `lib/licensee-auth-context.mjs` accepts a server-injected provider session verifier, validates issuer/audience/expiry/not-before claims and derives a versioned opaque HMAC licensee ID. It does not trust a browser-supplied account ID or return provider subject/email.
- The provider adapter remains responsible for signature/MAC verification, secure cookie/session settings, revocation, nonce/session validation and rotation. No provider or production identity secret has been configured.
- Owner-scoped order/grant lookup and history methods put the authenticated owner ID inside the SQL predicate. Raw ID-only repository getters are internal primitives and must not become request handlers.

### Transaction lifecycle, audit and recovery
- Successful paid settlement requires a canonical `payment.succeeded` event and verified amount/currency matching the immutable server-priced order; order, event and grant are persisted in one D1 batch. The old standalone processed-event path is disabled.
- Refund/dispute/chargeback events update order, event, grant, append-only audit and outbox in one D1 batch. Incremental refunds are capped at the original amount; full cumulative refund revokes. Dispute open suspends; only a matching dispute-win restores that specific suspension; dispute loss/chargeback revokes terminally.
- Provider event ordering uses UTC epoch milliseconds and rejects stale/equal state transitions. Duplicate deliveries are idempotent. Reconciliation reports stale received events, paid orders without grants and dead outbox items.
- Outbox leases are token-fenced; retry exhaustion and expired final leases go to dead letter. Audit and download event ledgers are append-only.

### Private source storage and download evidence
- `stagePrivateSourceObject()` checks the exact bytes' SHA-256, uses R2's SHA-256 write-integrity option and create-only conditional write, then verifies returned object size/checksum/metadata. It does not promote an artifact to available or expose a URL.
- `readAuthorizedSourceObject()` requires the R2-stored SHA-256 checksum and metadata to match the separately authorized artifact.
- Download attempt events derive licensee ownership from trusted server context, reject foreign order/grant scope, require active entitlement for successful download states, support idempotent append and record only identifiers/digests/reason codes—not signed URLs or object keys.
- No production R2 bucket, account route, download HTTP route, streaming/range handling or public paid download is enabled.

### Current hard boundary
All 11 runnable packages remain All Rights Reserved, the publisher attestation and trusted rights approval remain pending, and no commercial/external-use licence is granted. These engineering adapters do not establish authorship or legal authority. Do not choose a payment processor or enable checkout until seller entity, payout jurisdiction, tax handling, refund/consumer terms, privacy and package-specific rights have been verified independently.


## Private delivery orchestration boundary — 2026-12-06

The route-ready `handlePrivateSourceDownload()` service composes the identity, owner-scoped order/grant repositories, rights-aware source authorization, account quota, private R2 checksum read and safe HTTP attachment response. It uses server-injected session verification and a server-side package/artifact resolver; client-supplied licensee IDs, URLs, object keys, prices and rights are ignored. A download is re-authorized on every request.

The response body is pull-streamed with backpressure and audited. The service records request, authorization and stream-start events before returning bytes; it records completion only after the byte count equals the artifact's immutable size, and records failure for storage errors, size mismatches and client cancellation. The Worker entry point is unchanged and does not expose this handler. It remains unmounted until a real identity provider, production bindings, rights approval and operational review are complete.


## Immutable private artifact registry and promotion gate

The registry is a separate, test-only migration plus a server-side repository. It binds the exact release-manifest bytes and source inventories to the private archive digest/size and R2 object metadata. Registration proves only that a private object with the expected bytes and metadata is staged; it does not mean the package is approved or downloadable.

Promotion re-verifies the signed approval through a trusted server-side adapter and requires all of the following: approval signature verified, approval not revoked, exact package included, exact commercial entitlement for the package/licence, out-of-band verification that the signer has legal authority, exact release/source-inventory linkage and an R2 metadata checksum recheck. The test-only callback is synthetic and must not be used as production evidence. All 11 current packages remain All Rights Reserved.

The append-only registry event is the only way to change status. Database triggers allow `staged → available → withdrawn` and `staged → withdrawn`; withdrawal is terminal. There is no direct SQL status update path or registry delete path. The route-ready delivery handler remains unmounted and still needs a trusted artifact resolver backed by this registry, production identity, approved D1/R2 bindings, monitoring and operational rollout before any public endpoint can be introduced.


## Registry-backed delivery scope resolution — 2026-12-06

`lib/private-source-delivery-resolver.mjs` provides the server-side `loadDeliveryScope` adapter expected by `handlePrivateSourceDownload()`. It accepts only a database handle and a trusted `loadPackageManifest` callback; request data never becomes a filesystem path or manifest URL. The adapter queries the private artifact registry for the exact package ID, package version and licence version, and returns a scope only when the artifact is currently `available` and the trusted package manifest's identity and rights fields exactly match the registry record.

The HTTP handler now invokes this resolver twice: once before quota/storage work and again after owner-scoped order/grant revalidation, immediately before the private R2 read. A withdrawn or otherwise unavailable artifact is denied without reading the bucket; a registry/manifest lookup failure returns service-unavailable and fails closed. This also prevents the handler from relying on a stale `available` snapshot after a registry withdrawal.

The resolver is still an unmounted library adapter. `worker.js` does not import the handler or resolver. No D1 migration is applied, no production R2 binding exists, no real package is promoted, and no public route or download is enabled. Rights-verifier and storage tests use synthetic fixtures only; Issue #61 remains an external release gate.

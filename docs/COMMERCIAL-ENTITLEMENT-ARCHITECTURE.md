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
| Checkout and account | Payment, receipts, account access, download history | Not implemented |
| Private delivery | Entitlement-checked, time-limited source delivery | Not implemented |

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

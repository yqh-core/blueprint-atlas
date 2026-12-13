> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

# Blueprint Atlas — long-term commercial delivery roadmap

**Current checkpoint — 2026-12-06 after PR #101 merge:** Main and production source are `90450ff81603f5d13cfebc2180850598600b7d56`. Stage 1 buyer-job homepage discovery (PR #99 / Issue #98) and Stage 2 eleven product-specific buyer-decision journeys (PR #101 / Issue #100) are both complete. Stage 2 exact-head CI [47670342814](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342814) and exact-SHA Cloudflare Preview [47670342825](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342825) passed. Online Deployment Acceptance [47670748780](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670748780) verified `90450ff81603f5d13cfebc2180850598600b7d56` in `BUILD-INFO.txt` and passed 81 routes plus canonical/sitemap/robots/frame policy on both the canonical `blueprint.digdevbox.com` and rollback/diagnostic `blueprint-atlas.yqhgry.workers.dev` hosts.

**Current product stage:** Stage 3 is the comparison workspace: improve readability and decision hierarchy for 2–3 products, mobile comparison, meaningful differences, source/deliverables/implementation trade-offs, actual integration prerequisites and ongoing operator ownership. Stay grounded in existing manifests and package data. Catalogue baseline remains 15 entries (11 runnable + 4 concepts).

**Commercial boundary:** All 11 runnable packages remain All Rights Reserved. Issue [#61](https://github.com/yqh-core/blueprint-atlas/issues/61) publisher authority, per-package rights approval, seller identity/jurisdiction, tax, consumer/refund, privacy and support readiness remain external gates. Issue [#79](https://github.com/yqh-core/blueprint-atlas/issues/79) remains open for account ownership, refunds, private-delivery security and activation controls. No production D1/R2 migration or binding, login, checkout, live payment webhook, paid entitlement or paid download is enabled.


## Historical checkpoint — 2026-12-06 after PR #90 merge

**Historical override — 2026-12-06 after PR #80 merge (superseded by the current checkpoint below):** PR #78 and PR #80 are merged. PR #80 merge SHA: d7cc74b616080b82973cb262f321c54b304565e1; exact-head CI #451 passed and Preview #59 completed with the expected non-runtime skip. The account/refund/R2 changes are tested engineering contracts only. All 11 runnable packages remain All Rights Reserved; no production login, checkout, D1/R2 binding or paid delivery is active. The current competitive audit and product sequence are in [the dated VibeFather benchmark](COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md). Older historical status in this document must not override this checkpoint.


**Current checkpoint — 2026-12-06 after PR #90 merge:** Main is `93ee7aced036a72548fb6ffec03ddb6c3d014940`. PR #90 added a route-ready but unmounted private download handler; exact-head CI Run `47642649554` and Preview Run `47642649530` Attempt 2 passed, and post-merge online acceptance Run `47643087687` confirmed the deployed SHA and 81 routes. The active branch `feat/private-source-artifact-registry-2026-12-06` adds a private source artifact registry and unapplied D1 migration 0002. Registration binds exact release-manifest/source-inventory/archive fingerprints and rechecks R2 via metadata-only HEAD; promotion separately requires verified, non-revoked, exact-scope commercial rights and out-of-band signer authority evidence. SQL triggers enforce append-only state transitions. No production migration/binding or Worker download route is active. All 11 runnable packages remain All Rights Reserved.

**Version:** 1.0  
**Snapshot:** 2026-12-06  
**Scope:** yqh-core/blueprint-atlas only  
**Benchmark:** vibefather.ai  
**Method:** evidence-led stages, coherent implementation batches, exact-head CI and explicit activation gates.

This is the current source of truth for long-term execution order. Historical notes remain useful as evidence, but older handoffs or PR descriptions must not override this roadmap's latest status and gate decisions.

## 1. Product objective and positioning

Blueprint Atlas is a catalogue and delivery system for **verified, implementation-ready website blueprints**. It should not compete only on template count. A buyer should be able to:

1. Discover a relevant starting point quickly.
2. Inspect a real runnable demo before committing.
3. Understand what the package does and does not do, its stack, dependencies, runtime requirements and integration effort.
4. Reproduce it using a prompt/brief, DESIGN.md, source package, manifest and verifiable checksum.
5. Pass it to a coding agent without losing version, setup or permission context.
6. Acquire explicit rights for a defined use and retrieve only the exact source version they are entitled to use.
7. Review orders, licence terms, entitlement and download history from an account, with usable support/refund processes.

Keep the visual system professional, technology-forward and aimed at developers, founders, freelancers and small studios. Avoid generic "ultimate toolbox" copy, inflated catalogue counts, synthetic demo screenshots and unsupported capability claims.

VibeFather's public surface combines taxonomy/search, real demos, prompts and DESIGN.md, stack/model metadata, agent handoff (Skill/MCP/CLI), source ZIP, commercial permissions, paid tiers, catalogue supply and a documented creation methodology. Its 2026-12-06 public pricing snapshot is recorded in the commercial benchmark document; page counters and prices are volatile. Use the buyer journey and quality controls as reference points, not its code, wording, imagery, licence or commercial commitments.

Atlas currently has 15 catalogue entries (11 runnable + 4 concepts). This early catalogue is not a defensible basis for unlimited all-access or lifetime promises. The first paid offer should be small, explicit and enforceable.

## 2. Current verified state and open work

### Product foundation
- 15 catalogue entries: 11 runnable packages and 4 concept briefs.
- Search and multi-axis discovery, product details, real demos, comparison workspace, prompts/DESIGN.md and setup documentation.
- Versioned Package Schema, Agent Skill and Registry export/clean-consumer checks.
- Reproducible ZIP archives, SHA-256 and release-manifest tooling.
- Per-package Chromium checks, all-detail responsive checks, site browser acceptance, comparison interaction checks and production/Preview smoke workflows.
- Third-party asset and rights inventory, release approval and revocation scaffolding.

### Commerce engineering
- **PR #78** — merged D1 order/payment-event/entitlement persistence and atomic settlement on 2026-12-06. The migration remains unapplied in production.
- **PR #80** — merged as d7cc74b616080b82973cb262f321c54b304565e1 on 2026-12-06. Exact PR head 7df1b194c118121d8ce17e6c7a06781f2da64993 passed CI Run #47613562353 (CI #451); Preview Run #47613579707 (Preview #59) completed successfully with the expected non-runtime scope skip. The merge adds owner-scoped reads, a trusted opaque licensee identity contract, refund/dispute/chargeback transitions, audit/outbox recovery, download history and R2 integrity adapters. These remain tested engineering contracts only.
- **Issue #79** tracks the wider activation work; do not close it merely because PR #80's library boundaries merged.
- No production identity provider, login/account routes, D1/R2 binding, checkout, payment provider, webhook endpoint or paid download route is active.
- All 11 runnable packages remain **All Rights Reserved**. Publisher attestation is pending, trusted rights keyring/approval is empty, and no external-use/commercial-use licence is granted.
- No login provider, production identity key, production D1/R2 binding, checkout, payment provider, or public/private paid download route is active.

## 3. Stage-gated delivery plan

Each stage is a deliverable with explicit exit criteria. Independent engineering can continue while an external/legal gate is pending. Do not simulate an external gate as passed.

### Stage A — buyer decision experience

For every runnable package, provide:
- Audience, buyer job, outcome and appropriate use case.
- Real demo and evidence label; distinguish live app, real browser capture, concept and screenshot.
- Complete package contents, exact version, source archive/checksum and source commit.
- Stack, dependencies, environment variables, runtime/build requirements, external services and integration effort.
- Prompt/brief, DESIGN.md, README, setup, customization points and troubleshooting.
- Automated tests and tested browser/responsive evidence.
- Functional limitations, security/data-handling boundaries, licence and prohibited use.
- Related alternatives and comparison path.

Exit gate: every runnable demo works; all 11 detail compositions pass desktop/mobile; comparison is usable on narrow screens and separates dependencies, prerequisites and production integration; claims match package code/tests/release manifest; no fake previews or invented verification labels.

### Stage B — package and agent distribution consistency

Use one versioned package source of truth for web, ZIP, Registry and agent distribution.

Required:
- Canonical manifest and versioned Package Schema.
- Generate catalogue, comparison metadata, registry records and docs from canonical package sources.
- Reproducible archive from exact source inventory; validate extraction, extra/missing files, Git blob identity, byte counts and SHA-256.
- Clean consumer verification, not only a local source-tree check.
- Agent Skill shares the same Package Schema and records version, required inputs, outputs, limitations and rights.
- Future MCP/CLI/GitHub export must be adapters over the same package contract, not separate metadata systems.

Exit gate: schema, source inventory, Registry, ZIP and release manifest agree exactly; every advertised distribution surface installs/hand-offs cleanly; CI checks extracted archives; no external code/font/image/icon/dependency is added without provenance and licence review.

### Stage C — source provenance and rights clearance

Required:
- Inventory first-party code, third-party code, assets, fonts, icons, images, snippets, inspiration and dependencies.
- Record source URL/commit/blob, author/publisher, licence text/version, modification and redistribution rights.
- Check package licence files against root policy and manifest declarations.
- Resolve unclear non-commercial, attribution, copyleft, trademark, screenshot and template-source permissions.
- Obtain publisher authorship attestation and verify signer identity/authority out of band.
- Bind approval signature to exact source inventory/tree, package set, root/package licences, shared assets and allowed use classes.
- Define approval revocation/expiry/takedown and new-version reapproval.

Exit gate: a genuine rights owner or authorized representative signs the exact approval record; legal authority and scope are independently verified; each sellable package/version has explicit licence classes. GitHub commit history and cryptographic signature alone do not establish authorship or authority.

**Until this gate passes, all package source distribution stays closed except already-authorized internal/CI evaluation.**

### Stage D — account identity and ownership

Engineering foundation:
- Provider-neutral resolveLicenseeContext validates provider-supplied verified claims and derives a versioned HMAC opaque licensee ID.
- Owner-scoped order/grant lookup and pagination put owner ID in SQL predicates.
- Download history receives owner ID separately from event JSON.
- D1 rows store opaque account identifiers rather than email/display name.

Before production:
- Choose a consumer identity/session provider after privacy, deployment and operational review.
- Implement login, recovery, logout, session invalidation/revocation, cookie flags, CSRF, origin validation and rate limits.
- Verify provider signature/algorithm, issuer, audience, expiry, not-before, nonce/state and session revocation.
- Keep provider subject/email outside order/grant rows; document opaque-ID key rotation/migration.
- Test same-account visibility, cross-account denial, IDOR by changing IDs, expired/revoked sessions, CSRF and malformed claims.
- Routes derive owner only from verified server context; never accept owner ID from JSON, URL, query string or local storage.

Exit gate: account pages/handlers pass integration tests with two independent accounts; foreign IDs return non-disclosing not-found/denied; raw repository getters are not exposed; privacy notice, account deletion/export and retention are reviewed.

### Stage E — commerce and payment correctness

Required:
- Seller-controlled SKU map binds fixed price/currency, package ID/version, licence version, seat/project scope and allowed use.
- Server creates immutable order snapshot; browser cannot set price, permissions or entitlement.
- Provider adapter verifies raw-body signature, provider account/environment, timestamp/replay window and canonical event type.
- Unique provider/event ledger, idempotency, redelivery tolerance and out-of-order handling.
- Atomic successful settlement: order paid + event processed + grant issued or nothing.
- Actual captured amount/currency equal immutable order snapshot; browser redirect is never proof.
- Atomic refunds/disputes/chargebacks, grant suspend/revoke/restore, append-only audit and outbox.
- Reconciliation for stale events, paid-without-grant, invalid transitions, outbox dead letters and provider/D1 mismatches.
- Receipts/customer licence terms reflect exact package version/use scope.

Exit gate: provider sandbox tests include invalid signatures, replay, duplicate events, amount/currency mismatch, wrong SKU/version, delayed/overlapping events and refunds/chargebacks. Crash recovery proves no paid order permanently lacks a grant and no grant exists without exact paid-order scope. Seller/legal/settlement prerequisites pass before processor choice.

### Stage F — private source delivery

Engineering foundation:
- Schema-valid staged artifact with package/version/licence, source commit, private key, SHA-256, bytes and status.
- R2 create-only stage write with R2-verified SHA-256 and metadata check.
- Separate authorization using authenticated licensee, trusted grant, manifest and artifact status=available.
- Read adapter requires R2 checksum, size and custom metadata to match before stream.
- Append-only download events, per-account rate limit, audit/history.
- Outbox/reconciliation handles downstream side effects.

Before production:
- Provision private R2 bucket and least-privilege Worker binding; no public bucket/custom domain.
- Add authenticated Worker route; revalidate account/grant/order/artifact on every request.
- Prefer Worker-mediated streaming for immediate revocation; no long-lived/reusable bearer URLs.
- Set safe Content-Disposition, Content-Type, Cache-Control private/no-store, nosniff and appropriate security headers.
- Handle client abort, partial stream failure, content-length, optional range semantics, timeouts and backpressure.
- Log grant/order/artifact digest, event IDs, timestamp, bytes and outcome only; never raw tokens, URLs, secrets or unnecessary PII.
- Revoke/test access after refund/chargeback, grant suspension, account disablement, artifact withdrawal and version withdrawal.
- Define backup, retention, lifecycle, deletion, integrity recheck, alerting and incident recovery.

Exit gate: R2 remains private; no public object URL; two-account IDOR tests pass; exact artifact SHA and source commit are verified; revoked/expired/withdrawn entitlements cannot retrieve bytes; history is complete without exposing storage internals; remote acceptance validates exact deployed SHA.

### Stage G — seller, tax, consumer and provider readiness

External evidence required:
- Seller's actual legal person/entity, registration and authority to sell.
- Supported payout/settlement jurisdiction and verified payout details.
- Markets/countries intended to be served.
- VAT/GST/sales-tax/withholding obligations and whether Merchant of Record is preferable.
- Consumer terms, digital-content withdrawal/refund policy, chargeback/cancellation policy, invoice/receipt obligations.
- Privacy notice, cookie policy, retention/deletion, export, subprocessors and cross-border data transfers.
- Public legal identity/contact/support channel, SLA and dispute handling.
- Package-specific IP rights and exact commercial/client-delivery licence wording.

Only then compare provider candidates on seller-country eligibility, payout rails/fees, tax responsibility, payment methods, webhook signature/retry guarantees, refunds/disputes, recurring billing, risk controls, operational burden and total cost. Do not pre-select a provider from reputation alone.

### Stage H — narrow commercial launch and operations

First offer: one package, exact version, one named project commercial licence. Client delivery is a separately worded permission/add-on. No template/source resale, sublicensing or redistribution unless written rights allow it. State update/support duration and change policy.

Later:
- Multi-project/agency licence when scope can be enforced.
- Bundle once packages complement one another and are maintained.
- Subscription after a reliable update cadence and continuing value exist.
- Lifetime only if perpetual updates/support/termination obligations are sustainable and legally clear.

Launch checklist: rights approval, signed licence and release manifest; seller/payment/tax/consumer/privacy readiness; security review; tested checkout/webhook/refund; account order/licence/download pages; private R2 delivery and rollback/revocation tests; exact deployed-SHA smoke, alerts, support workflow and runbook; public copy/price consistent with approved rights and actual package behavior.

## 4. Program management and software lifecycle method

Use a small-batch, stage-gated Kanban/Scrum hybrid. Work is organized around complete buyer-visible or trust-boundary slices, not arbitrary component count or calendar commitments.

Work states:
**Backlog → Ready → In progress → Review → Exact-head CI → Preview/Production acceptance → Done**

- WIP limit: one primary delivery batch and at most one tightly related follow-up. Avoid many parallel branches for coupled database/schema changes.
- Every Issue defines customer outcome, risk/trust boundary, source of truth, non-goals, acceptance criteria, tests and docs.
- Design decisions record schema/version/API/security changes and rejected alternatives.
- If an item depends on external evidence, state exactly what is missing and continue independent engineering work.
- Rights owner/seller retains authority for legal, identity and settlement facts; code cannot manufacture them.

### Definition of Ready
- Buyer task and target audience are explicit.
- Current state checked from GitHub, not inferred from old chats.
- Source-of-truth files and generated outputs identified.
- Rights/dependency implications known or flagged.
- Desktop/mobile, automated and failure-state tests specified.
- Security and data-retention impact considered.

### Definition of Done
- Implementation, unit/integration/browser tests and failure handling complete.
- Generated catalogue/registry/manifests/inventory/ZIP/release outputs consistent.
- Changed files/diffs reviewed; no accidental WIP or unrelated project changes.
- Docs, roadmap and CONTINUITY-NEXT updated with exact commit/CI/Preview evidence.
- CI passes on latest exact head; Preview/production pass where deployment involved.
- Legal/rights evidence is not conflated with technical acceptance.
- No payment/download activation occurs before its separate gate.

## 5. CI and release discipline

Keep the current intentionally simple workflow:
- One sequential verify job with fast-fail prefix and caches for Node/npm, pinned npx tools and Playwright/Chromium.
- Pin Actions to full commit SHAs; least-privilege permissions; concurrency keyed to PR branch with cancel-in-progress.
- Retain syntax, Node tests, structure, build, HTTP smoke, registry/package, source/release tooling, rights/workflow audits, every runnable package Chromium suite, homepage, detail layouts, comparison and evidence upload.
- Preview remote HTTP acceptance stays separate from source CI and verifies exact source SHA; production smoke runs only when deployment inputs or acceptance tooling change.
- No matrix/job split unless measured time/resource data shows net benefit.
- No manual duplicate dispatch while automatic exact-head run exists.
- Documentation-only [skip ci] is permitted only when no source/schema/package/generator/workflow/build input changes.

### Failure response
1. Identify first failing step and exact commit/fixture.
2. Reproduce locally when runtime/credentials permit; otherwise inspect job logs using the same CI assumptions.
3. Classify product defect, test drift, environment, workflow or remote publication race.
4. Fix root cause and add regression test.
5. Commit one coherent repair; new head gets its own exact validation.
6. Do not reduce coverage, hard-code stale counts or label cancelled/superseded run as evidence.

## 6. Evidence levels and metrics

Keep these distinct:
- **Static/source verified:** schema, manifest, provenance, source tree and generated artifacts agree.
- **Unit/integration verified:** deterministic logic and data invariants pass.
- **Browser verified:** runnable UI and responsive interactions pass.
- **Preview verified:** exact PR build responds remotely.
- **Production verified:** exact deployed SHA responds on production.
- **Rights verified:** legally authorized owner/scope confirmed independently.
- **Commercial verified:** terms, seller, payment and support actually available.
- **Market verified:** real usage/customer/revenue evidence; never infer this from CI, page views or catalogue size.

Maintain a truthful record for route/package counts, CI durations, Preview/production results, open security issues and rights gates. No fabricated conversion, demand, active-user or revenue numbers. Automated screenshots are not human visual review.

## 7. Current next sequence

1. **Stage 3 — comparison workspace:** review two/three-product comparisons on desktop and mobile; improve first-scan hierarchy, differences-only behaviour, product deliverable/source/runtime distinctions, manifest-backed prerequisites, cost drivers, data boundaries and maintenance/operational responsibility. No invented effort estimates, prices, customer metrics or universal best product. Create a dedicated issue and verify current behavior before coding.
2. **Stage 4 — distribution and supply chain:** preserve Package Schema as the canonical contract; maintain Agent Skill/ZIP/Registry consumers; then implement MCP and CLI adapters with conformance tests against the same package contract. Add only genuinely distinct runnable buyer jobs.
3. **Stage 5 — formal commercial licensing:** keep identity, payment, entitlements and private downloads locked until Issue #61's rights-owner proof, package-specific licensing approvals and seller/tax/consumer/refund/privacy/support readiness are evidenced. Issue #79 engineering foundations do not imply production activation.
4. **Execution discipline:** one consolidated batch, update GitHub issue/project/README/continuity docs alongside changes, one exact-head full CI and exact-SHA Preview, merge only on same-head success, then online production SHA verification on canonical and rollback hosts.

**Non-negotiable:** green CI verifies tested behaviour; it does not establish legal ownership, permission, seller eligibility, demand or market success.


### Stage E implementation checkpoint — provider-neutral webhook ingress (2026-12-06)

Implemented in this engineering batch:
- One-time server-side binding between pending order, provider checkout ID, provider account and test/live environment.
- Immutable checkout identity and a database guard requiring every normalized event to match the server-side binding.
- A provider-neutral ingress contract that bounds request bytes, verifies exact raw request bytes through an injected adapter, enforces signed timestamp replay tolerance and checks account/environment before normalization.
- Internal order resolution uses verified provider checkout identity, not payload-supplied order ID.
- Captured amount/currency are checked against the immutable order snapshot.
- Only raw-body SHA-256 and normalized event metadata are persisted; raw bodies, signatures and secrets are not stored.
- Duplicate delivery is idempotent; changed event identity is rejected.

This is an adapter interface and deterministic contract test, not a provider SDK, live webhook route or selected gateway. It does not settle orders or issue grants. The migration remains unapplied; no production D1/R2, checkout, payment, webhook, account or download route is enabled.

Remaining Stage E blockers: select a provider only after seller jurisdiction, account ownership and supported payment methods are known; implement that provider's documented signature protocol; add sandbox replay/invalid-signature/late-event tests; connect verified events to the existing atomic lifecycle only after rights and seller gates pass.


### Current private-delivery engineering batch — 2026-12-06

The route-ready handler and failure-path tests are implemented on `feat/private-source-delivery-orchestration-2026-12-06`. It is intentionally not mounted in `worker.js`. Exact-head CI and Preview are required where triggered. No production D1 migration or R2 binding is applied. All packages remain All Rights Reserved.


### Private source artifact registry engineering batch — 2026-12-06

The active branch `feat/private-source-artifact-registry-2026-12-06` adds a private immutable artifact registry:
- registration is always `staged`; it binds archive SHA/bytes to exact release-manifest and source-inventory fingerprints after an R2 metadata-only checksum check;
- promotion revalidates the exact manifest, package scope and R2 metadata, and requires a trusted server-side verifier to confirm approval signature, non-revocation, exact package entitlement and independently verified signer authority;
- paid commercial promotion requires external-use permission and commercial/client/agency/custom licence scope; personal-only approval is insufficient;
- lifecycle is database-enforced and append-only: `staged → available → withdrawn` or `staged → withdrawn`, with no return from withdrawn;
- D1 migration 0002 is test-only and remains unapplied; no Worker route is added and the private delivery handler remains unmounted.

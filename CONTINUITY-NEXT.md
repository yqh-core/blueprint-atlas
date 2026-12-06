# Current Blueprint Atlas handoff — 2026-12-06 (authoritative)

**Latest completed release — 2026-12-06:** PR [#83](https://github.com/yqh-core/blueprint-atlas/pull/83) merged as `45397a0dd5b92241d6f4a1929f6499f1c017650b`. Exact-head CI #460 passed, Preview #68 passed and Online Deployment Acceptance #38 confirmed that exact SHA is live at the production Worker. Issue [#82](https://github.com/yqh-core/blueprint-atlas/issues/82) is closed. The release fixes detail-theme contrast, Fieldnote mobile overflow and the JSON Workbench strict-CSP iframe without weakening CSP. No payment, login or commercial-rights gate was opened.

**Repository:** yqh-core/blueprint-atlas  
**Scope:** Blueprint Atlas only  
**Main:** 45397a0dd5b92241d6f4a1929f6499f1c017650b  
**Production:** https://blueprint-atlas.yqhgry.workers.dev  
**Production product baseline:** PR #83 merge `45397a0dd5b92241d6f4a1929f6499f1c017650b`; Online Deployment Acceptance #38 / Run #47622070398 confirmed exact SHA, 81 routes plus canonical, sitemap, robots and frame policy. Production Worker: https://blueprint-atlas.yqhgry.workers.dev.

> This section is the current authority and supersedes older status snapshots below. Preserve older entries as history; do not use them as current state.

## Current delivery status

- PR #78 merged: D1 order/payment-event/grant persistence and atomic settlement contracts.
- PR #80 merged as d7cc74b616080b82973cb262f321c54b304565e1. Exact PR head 7df1b194c118121d8ce17e6c7a06781f2da64993; CI #451 (Run #47613562353) passed; Preview #59 (Run #47613579707) completed with a deliberate non-runtime skip.
- PR #80 adds tested owner-scoped order/grant/history access, trusted opaque licensee identity boundary, refund/dispute/chargeback transitions, append-only audit, lease-fenced outbox recovery, reconciliation, per-account rate limiting and R2 checksum/metadata stage/read adapters.
- PR #83 (latest runtime): exact-head CI #460 and Preview #68 passed; production Online Acceptance #38 passed. It repaired detail-theme contrast, Fieldnote mobile layout and JSON Workbench strict-CSP iframe via external same-origin CSS/JS. All 11 detail pages passed desktop/mobile contrast and overflow checks; 81 production routes passed online smoke.
- These are engineering contracts, not a live account or payment system. No production D1 migration/binding, R2 bucket binding, login/session provider, account UI/routes, checkout, payment processor/webhook, grant issuer or paid download route is enabled.
- Production catalogue remains 15 entries: 11 runnable packages and 4 concept briefs. All 11 runnable packages remain All Rights Reserved; publisher authorship attestation and approved rights registry/keyring remain pending/empty. No external/commercial/client-delivery licence is granted.
- PR #80 is a commerce-library contract merge and did not itself deploy a runtime. PR #83 is the latest runtime release and is confirmed deployed at exact SHA `45397a0dd5b92241d6f4a1929f6499f1c017650b`.

## Competitor study conclusion

The 2026-12-06 deep public-surface benchmark is recorded in [COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md](docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md). VibeFather connects taxonomy-led discovery, live demos, detailed prompts/design specifications, model/case comparison, Skill/MCP/CLI, source delivery, paid rights and ongoing template supply. Its public snapshot displayed 423 template records, 1,034 source projects, 15 models and 161 Pro prompts; the homepage separately showed 1,034 live websites. These are distinct, volatile counters.

Atlas has strong engineering foundations in reproducible packages, 18-dimension buyer comparison, provenance, automated package/browser evidence and fail-closed commercial contracts. It is not yet at competitive parity: 11 runnable packages is a material catalogue gap; product detail merchandising, model/case variants, MCP/CLI, buyer-facing source downloads and an activated rights/payment/account journey remain incomplete.

## Next execution order

1. **Homepage first impression and discovery:** sharpen the first-screen promise, entry points by buyer job, search and category routes; improve cards with outcome, audience, real preview, stack and direct demo action.
2. **11 product detail conversion pass:** review each page individually rather than applying one repeated layout. Make audience/outcome, exact live-demo scope, included files, stack/runtime, dependencies, setup, customization, data boundary, verification evidence, limitations, rights and next action immediately understandable. Use concise professional wording and task → action → expected result → troubleshooting tutorials.
3. **Catalogue supply:** convert the four concept briefs into genuine runnable packages or explicitly retire them; expand by distinct buyer jobs toward 15 → 25 → 40 runnable packages. Require original art direction, real demo, prompt, design spec, README, manifest, provenance, tests and desktop/mobile evidence for each new package.
4. **Same-prompt comparison and proof:** add model/case variants only where the exact prompt, inputs, viewport and outputs are reproducible; label real variation and provenance. Do not present changed content values as separate source implementations.
5. **Agent activation:** add MCP and CLI adapters over the canonical Package Schema after stable search/get/version/rights contracts are tested consistently across Skill, Registry, Markdown and ZIP.
6. **Commercial activation only after external gates:** complete publisher attestation and package-specific rights approval, seller/payout jurisdiction, tax, consumer/refund terms, privacy/retention and support readiness. Start with a clear single-package named-project licence; separate client handoff permission. Keep production account, payment and paid delivery disabled until these gates are evidenced.
## Engineering and CI rules

- One coherent feature batch/PR, not a workflow per tiny change.
- Keep the single sequential CI verify job, pinned Actions, caches and PR-branch concurrency cancellation. Do not add matrices or split jobs without measured runtime evidence.
- Keep Preview separate and scope-aware: runtime/build changes need exact-SHA Preview; docs/schema/migration/library-only changes may correctly skip it.
- One exact-head CI result is sufficient for a batch. Fix deterministic failures; rerun only the corrected head. Do not poll or manually dispatch duplicate runs.
- Tests may automatically verify behavior and capture screenshots; they do not certify subjective art direction, ownership or commercial readiness.
- Branch protection could not be read through the connected integration (403). Do not claim required checks are enforced or weaken protections until settings are independently verified.

## Authoritative documents

- [Commercial benchmark and execution plan](docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md)
- [Long-term commercial delivery roadmap](docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md)
- [Delivery efficiency and CI policy](docs/DELIVERY-EFFICIENCY.md)
- [Progress log](docs/PROGRESS.md)
- [README](README.md)

---
> **Current development checkpoint — 2026-12-06:** PR [#75](https://github.com/yqh-core/blueprint-atlas/pull/75), branch `feat/private-source-delivery-contract`, latest head pending final documentation sync. Adds a separate `sourceDownload` entitlement capability, versioned private source-artifact schema and fail-closed authorization helper. The helper verifies authenticated licensee identity, active server-issued grant, approved package rights, exact package/version/licence match and artifact availability; it returns only an opaque private object key plus SHA-256/size, never a public or signed URL. Automated tests cover unsafe/public URLs, path traversal, digest/key mismatch, unknown fields, schema boundary, licensee/version mismatches, missing permission and withdrawn/staged artifacts. Full CI is required; remote Preview should skip because no deployed runtime/build inputs change. No D1 binding, account/auth service, R2 bucket, signed URL, checkout, public source release or commercial grant is active.\n>\n\n> **Current development checkpoint — 2026-12-06:** PR [#75](https://github.com/yqh-core/blueprint-atlas/pull/75), branch `feat/private-source-delivery-contract`, latest head `3b14e1a0a781e5c8e5194e298f35c19a1239b98f`. Adds a separate `sourceDownload` entitlement capability, versioned private source-artifact schema and fail-closed authorization helper. The helper verifies authenticated licensee identity, active server-issued grant, approved package rights, exact package/version/licence match and artifact availability; it returns only an opaque private object key plus SHA-256/size, never a public or signed URL. Automated tests cover unsafe/public URLs, path traversal, digest/key mismatch, unknown fields, schema boundary, licensee/version mismatches, missing permission and withdrawn/staged artifacts. Exact-head CI has not yet been verified. No D1 binding, account/auth service, R2 bucket, signed URL, checkout, public source release or commercial grant is active.\n>\n\n> **Current development checkpoint — 2026-12-06:** Active batch `feat/private-source-delivery-contract` adds a separate `sourceDownload` entitlement capability, `schemas/source-artifact.schema.v1.json`, and a fail-closed `authorizeSourceDownload()` helper. The helper verifies authenticated licensee identity, package/version/licence, rights approval, grant status and artifact availability, then returns only an opaque private object key plus SHA-256/size; it never creates a URL or reads storage. Tests cover malformed metadata, path traversal, public URLs, digest mismatch, licensee/package/version mismatches, missing permission and unavailable/withdrawn artifacts. Exact-head CI has not yet run. No D1 binding, account/auth service, R2 bucket, signed URL, checkout, public source release or commercial grant is active.\n>\n\n> **Current verified checkpoint — 2026-12-06:** Production product source remains PR #69 merge `d203fad6bc8339661c4e669a7f6fb1cd8a60a921` (15 catalogue entries: 11 runnable + 4 concepts; production online acceptance Run #47547295700 passed 81 routes). Commercial hardening is merged: PR #71 `12d0db1f36572ae91a84c62fb13cfecf9353cdac` (inventory-driven signed rights gate, one public release workflow); PR #72 `b7f4d6e82776fd66f0396fed412fdd2179ae58f1` (licensee-bound entitlement grants and payment-event schema); PR #73 `2b63d6631292dab5af4387f63e36cc1b42fc1914` (unapplied D1 orders/events/grants migration). Exact-head CI passed for all three; PR #73 CI Run #47587895861 and Preview-scope Run #47587895867 passed. The D1 migration is not applied. All 11 packages remain All Rights Reserved; publisher attestation is pending; trust keyring and approval records are empty; no account, checkout, payment provider, paid grant or public stable source release is active.
>

> **Current verified checkpoint — 2026-12-06:** Production product source remains PR #69 merge `d203fad6bc8339661c4e669a7f6fb1cd8a60a921` (15 catalogue entries: 11 runnable + 4 concepts; production online acceptance Run #47547295700 passed 81 routes). PR #71 merged as `12d0db1f36572ae91a84c62fb13cfecf9353cdac`; PR #72 merged as `b7f4d6e82776fd66f0396fed412fdd2179ae58f1`. PR #71 hardened inventory-driven signed rights approval and consolidated the public release workflow. PR #72 added versioned licensee-bound entitlement grants and payment-event schemas, with fail-closed validation. PR #73 branch `feat/d1-commerce-ledger-migration` adds an unapplied D1 ledger migration and SQLite constraint tests. PR #73 is not merged until exact-head CI passes. All 11 packages remain All Rights Reserved; publisher attestation is pending; trust keyring and approval records are empty; no D1 binding, account, checkout, paid grant or public stable source release is active.
>

> **Current verified checkpoint — 2026-12-06:** Production product source remains PR #69 merge `d203fad6bc8339661c4e669a7f6fb1cd8a60a921` (15 catalogue entries: 11 runnable + 4 concepts; production online acceptance Run #47547295700 passed 81 routes). PR #71 merged as `12d0db1f36572ae91a84c62fb13cfecf9353cdac`; exact-head CI Run #47586653311 and exact-SHA Preview Run #47586653175 passed (81 routes). PR #71 made rights approval inventory-driven, fixed the licence-version schema pattern, removed the duplicate release publisher and documented private paid delivery. PR #72 branch `feat/entitlement-grant-contract` adds a versioned entitlement grant schema, payment-event ledger schema and fail-closed grant validation. PR #72 is not merged until its exact-head CI passes. All 11 packages remain All Rights Reserved; publisher attestation is pending; trust keyring and approval records are empty; no checkout, paid grant or public stable source release is active.
>

> **Current verified production checkpoint — 2026-12-06:** PR #69 merged as `d203fad6bc8339661c4e669a7f6fb1cd8a60a921`. Online deployment acceptance Run [47547295700](https://github.com/yqh-core/blueprint-atlas/actions/runs/47547295700) verified that exact deployed source SHA across 81 routes plus canonical URLs, sitemap, robots and frame policy. Production catalogue: 15 entries (11 runnable packages + 4 concepts). Commercial follow-up is being developed on branch `feat/dynamic-commercial-release-contract`: rights approval now derives the package set from `assets/package-source-manifest.json`; duplicate release publisher workflow is removed; private paid delivery is explicitly separated from public GitHub Release assets. The branch is not merged or released until exact-head CI passes. All 11 packages remain All Rights Reserved; publisher attestation is pending; rights keyring and approval records are empty; no checkout or paid delivery is active.
>

# Blueprint Atlas — continuity handoff

> **Latest exact-head checkpoint — 2026-12-06:** PR #69 head `7fac8af9c70d7f258517fba4a26598423d28787c`. CI Run [47546529928](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529928) passed 76 tests, package/build/registry gates and 11 package-specific Chromium suites, then failed in the new browser helper because CSS text-transform caused result text to be uppercase while the parser expected title case. The parser is being corrected to ignore case; one hard-coded industry filter count is also replaced by the filter's reported count. Preview Run [47546529929](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529929) confirmed exact-SHA Worker Build success but no exact-SHA PR-comment Preview URL appeared within 50 seconds; Cloudflare API token is not configured, and remote smoke did not execute. Do not call this remote acceptance. Production remains on PR #67; no commercial rights are granted.
>


> **Latest exact-head checkpoint — 2026-12-06:** PR #69 head `8a3e885ff077b883a409c1ab01cb35e796ed0f44`. Preview Run [47546167982](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167982) **passed**: Cloudflare resolved the exact-SHA Preview `https://092ed985-blueprint-atlas.yqhgry.workers.dev`; remote smoke passed 81 routes plus Preview canonical, sitemap, robots and frame policy. CI Run [47546167960](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167960) reached the final full-site Chromium check after the 76 Node tests, package/build/Registry checks and all 11 standalone package browser suites passed. It then exposed one stale assertion in `scripts/browser-check.py` (expected the old homepage runnable count `10` after the product count had correctly become `11`). This is a test-baseline defect, not a product browser failure. The follow-up source update reads total/runnable/concept counts from the rendered catalogue summary and uses category/tag facets' own result counts rather than hard-coded product totals. Re-run one exact-head CI and Preview cycle after the consolidated correction. Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; PR #69 remains unmerged/unpublished. All candidate package rights remain All Rights Reserved; no commercial or client-use entitlement is activated.
>

> **Latest verified checkpoint — 2026-12-06 (supersedes older head/run details below):** Active PR [#69](https://github.com/yqh-core/blueprint-atlas/pull/69), branch `feat/detail-structure-comparison-supply-chain`, latest inspected head `9bd228842bd9e3d5a6b0a4f2095935d914595aee`. Latest exact-head CI Run [47543747388](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747388) passed; its single verify job completed syntax/tests/build/HTTP smoke, schema/catalogue/provenance/workflow audits, Worker dry-run, 11 package Chromium suites, 11 desktop/mobile detail compositions, comparison browser acceptance, ZIP/SHA and clean Registry/Skill consumer checks. Exact-SHA Preview Run [47543747389](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747389) did **not** run remote HTTP smoke: Cloudflare Workers Build succeeded, but the workflow had no `CLOUDFLARE_API_TOKEN` and no matching exact-SHA PR bot comment/Preview URL. This is an environment/Preview-address blocker, not a product-test pass or a product defect. Do not reuse an older Preview URL or mark remote acceptance green. The next code batch fixes visible homepage inventory drift (15 total = 11 runnable + 4 concepts), makes CI assert homepage counts against the canonical catalogue, and bounds the comment fallback to 10 × 5 seconds instead of 18 × 5 seconds. Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1d4b38b2dc4e4f`; PR #69 is not deployed. All 11 candidate packages remain All Rights Reserved and external/commercial use is not granted.
>
> Cloudflare account/build settings and GitHub Actions secrets are not writable through the connected GitHub repository interface. To close Preview acceptance, the repository owner must add a user-scoped account token as Actions secret `CLOUDFLARE_API_TOKEN` (Workers Builds Configuration: Edit + Workers Scripts: Read), or correct Worker Preview configuration in Cloudflare Dashboard. Cloudflare's current guidance requires Preview Builds/host enabled and a valid Preview command such as `npx wrangler preview`; see [Preview deployments](https://developers.cloudflare.com/workers/configuration/previews/) and [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/build-configuration/).
>

## Current checkpoint — 2026-12-06

- Repository scope: `yqh-core/blueprint-atlas` only.
- Production URL: https://blueprint-atlas.yqhgry.workers.dev.
- Production source remains PR #67 merge/deployed product SHA `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`, verified by CI `47325297482` and production acceptance `47325603095`. Production catalogue: 14 entries (10 runnable + 4 concepts).
- Active PR: #69, branch `feat/detail-structure-comparison-supply-chain`. Exact candidate `1c3776c3d52bf0db64ca44379fb82d66f6579807` passed 37/37 CI steps. The comparison browser now derives its catalogue package IDs from build output and validates checkbox/demo parity for all 11 packages, preserving max-3 selection, 18 dimensions, matrix, delivery, filters, empty-state, mobile and CSP checks. Independent Preview failed closed: exact-SHA Workers Build passed, but Cloudflare did not publish a matching PR-comment URL. Resolver now prefers Cloudflare Get Build API using the Build UUID/account ID parsed from the exact Check Run details URL; require matching commit/UUID/success outcome and HTTPS `preview_url`; exact-SHA comment fallback remains. Workflow reads optional GitHub Actions secret `CLOUDFLARE_API_TOKEN` (user-scoped, Workers Builds Configuration: Edit and Workers Scripts: Read). Preview acceptance remains a merge gate; production remains on PR #67.
- Exact-head CI Run `47541787668` on `5902b9b7063d6bcd766cd6c5dda65e4e1e1302d5` passed 73 Node tests, source/build/99-route Smoke, Registry, package/schema, Worker config, ZIP/hash, release tooling, Registry/Skill consumer checks and all 11 package Chromium suites. Full site Chromium failed only because the `newest` sort test expected stale Tracepath priority; Fieldnote is newer (`added:21` vs `18`) and the test now checks the stable package ID/title.
- Fieldnote source snapshot remains commit `b66511c467ff57eb4126bdcaa5d3440f695600d6`, tree `9d4cbbec315aeddcd254edc4439ed482e625ba3d`; source inventory includes 139 tracked package files, 11 package summaries and 486,000 bytes.
- Comparison workspace: 18 grounded dimensions. Agent Skill and Package Manifest Schema v1.0.0 remain the shared distribution contract. MCP/CLI remain deferred until stable public source releases and a repeated integration need justify them.
- Rights: all 11 candidate packages remain All Rights Reserved; publisher attestation is pending. External use, commercial/client use, redistribution and paid downloads are not granted. No checkout or paid entitlement is active.
- Latest competitor snapshot (2026-12-06): VibeFather's directory displayed 423 templates with Type/Use case/Role/Style/Effect/Stack/Industry facets; homepage displayed 1,034 live websites, while pricing displayed 1,034 source projects and 161 Pro prompts. These are public marketing counters, not audited traffic or revenue. See `docs/COMPETITIVE-RESEARCH-ADDENDUM.md` and `docs/OPEN-SOURCE-TEMPLATE-REFERENCE-PLAYBOOK.md`.

## Operating rules

1. Read this handoff, README, ROADMAP, PROGRESS, decision log and current PR before changing code.
2. Work only in `yqh-core/blueprint-atlas`. Prepare a coherent vertical slice: buyer journey, UI/copy, actual functionality, mobile/responsive behaviour, package manifests/source, tests, provenance and docs.
3. Keep the canonical package schema and source inventory aligned. Never hard-code product counts in tests; derive package IDs from the source inventory and route coverage from the deployment smoke definitions.
4. Keep one full CI verify job. It already uses SHA-pinned Actions, Node 22, lockfile installs, cached CLI/Playwright tooling, PR-branch concurrency and all eleven package browser suites. Do not add a matrix or manually dispatch duplicates without measured evidence.
5. PR Preview is a separate exact-SHA Cloudflare acceptance layer; production online smoke runs only after deployed production inputs change. A green PR CI does not prove deployment.
6. Commit all related changes together, push once, and inspect one final exact-head result. If it fails, inspect the failed step, fix the root cause in one batch, then validate the new head.
7. Merge only when the latest exact-head CI and Preview gates pass. After merge, confirm the Cloudflare Worker BUILD-INFO source SHA and production smoke result.
8. Preserve history and evidence. Record exact SHA/run URL/status; do not label untested packages automated-verified or infer revenue, demand or customer adoption from catalogue counts.
9. Do not enable paid downloads, commercial use or client-delivery rights before an explicit rights-owner approval binds package versions and licence classes.

## Next product sequence

- Browser Game / Interactive Toy: original mechanics/art; keyboard and touch; pause/resume/restart; deterministic state tests; reduced motion; responsive performance.
- Slide Deck / Investor Presentation: complete slide narrative, editable/exportable output and usage instructions.
- Restaurant / Hospitality / Event: menus/programmes, availability/request boundaries, contact and mobile conversion.
- Directory / Marketplace / Community: only with real search/filter/detail/data ownership and clearly stated account/payment/moderation boundaries.

Long-term method: build a small portfolio of genuinely useful, visually differentiated, verifiable products first; then scale category coverage through a repeatable package intake and release pipeline. Do not chase a template-count headline with shallow duplicates.


## 2026-12-06 — Blueprint Atlas commerce and account delivery checkpoint (authoritative)

**Scope:** yqh-core/blueprint-atlas only. Current long-term program and stage gates: [Commercial Delivery Roadmap](docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md). Dated competitor evidence and buyer-journey analysis: [Commercial Benchmark](docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md).

### Current GitHub state at this checkpoint
- PR #78 [atomic D1 order/payment/grant settlement](https://github.com/yqh-core/blueprint-atlas/pull/78): head `bca487ddfea15f4a6146f006ed1b28f480bb5e13`; exact-head CI #438 and Preview #53 passed. The branch still needs rebase/freshness check against main `9d4486ff243f94470c8c551f8d2ce9ce03119fbb` and final merge. Do not merge on a stale base without a new exact-head run.
- PR #80 [account, lifecycle and private-delivery foundation](https://github.com/yqh-core/blueprint-atlas/pull/80): draft stacked on PR #78; latest source commit `64ff6131d64152d20dc37547ec74e3b25743fc9f`. CI #443 was started on the prior head `86d73db25231b60325bd8da06857a3cb11a33eef`; the latest entitlement schema/validator change is not yet validated by that run. A new latest-head CI is required before merge.
- Issue #79 remains open until PR #78/#80 engineering acceptance, latest-head checks and review are closed.

### Commerce and delivery capabilities now in the branch
- Successful payment event `payment.succeeded` must include verified captured amount/currency equal to the immutable server order; order paid, event processed and entitlement grant are written in one D1 batch.
- Processed-event legacy finalization is blocked; duplicate webhook delivery tolerates a changed delivery receive timestamp while immutable event identity/financial fields must match.
- Owner-scoped order/grant reads filter by an opaque licensee ID in SQL. Trusted server session claims derive `licensee_v1_<HMAC-SHA256>`; browser-supplied owner IDs are not trusted.
- Refund partial/full, dispute open/won/lost and chargeback transitions update order, payment-event, grant, append-only audit and outbox transactionally. Cumulative full refund, dispute loss and chargeback revoke; dispute open suspends with a reason; dispute win restores only that suspension.
- Download attempts are append-only/idempotent and scoped to trusted account/order/grant. Per-account quota is atomic. Outbox leases are fenced, retried and dead-lettered/reaped.
- Private R2 staging validates exact archive bytes and SHA-256, asks R2 to verify the checksum, uses create-only conditional write and validates object metadata. Read adapter requires the stored checksum. Staging never marks an artifact available and no URL is returned.
- Suspended entitlement schema/validator now requires a reason; non-suspended grants cannot retain one.

### Operational and legal boundary
No production D1 migration, R2 binding, account/login route, checkout, payment processor, download route or production secrets are enabled. All 11 runnable packages remain All Rights Reserved; authorship and signed rights approval remain pending. Seller legal entity, settlement country, taxes, consumer/refund terms, privacy and support are external evidence required. Do not choose a processor or enable commercial delivery until those gates are independently resolved.

### Process lessons
- Use one cohesive PR/feature branch for related D1 schema + repository + tests + docs.
- Stage all changed files with Git blobs/tree and advance branch once; do not commit every file individually through the Contents API. This batch's one-file commits created cancelled/superseded Actions runs #439–#442; the consolidated validation should be inspected only on the latest head.
- Keep one sequential verify job, current caches, action SHA pinning and concurrency cancellation. Do not create a matrix or manually dispatch duplicate runs without measured benefit.
- Keep Preview and production acceptance separate and exact-SHA.
- The new entitlement suspension-reason change specifically needs exact-head CI before PR #80 is accepted.

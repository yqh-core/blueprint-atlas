# Current authoritative handoff — 2026-12-13, all-free Search model

**Owner decision:** all Blueprint Atlas user-facing features and packages are free. Google organic Search is the acquisition channel; SEO itself is not publisher revenue. No Pro, subscription, paid package, checkout, account upgrade or paid entitlement roadmap.

**Main at policy branch creation:** `067abddbd2941c845c97f2fab9f2eae6f9c2270d` (docs-only checkpoint). **Deployed application source:** `90450ff81603f5d13cfebc2180850598600b7d56`. This documentation change does not update production.

**Current delivery boundary:**
- Catalogue: 15 entries (11 runnable + 4 concepts); Stage 1 and Stage 2 remain complete.
- Stage 3 comparison-workspace refinement remains the next free product-quality task.
- All 11 runnable packages remain All Rights Reserved. Issue #61 remains the external rights/provenance/free-licence gate before any source distribution.
- Paid account/refund/private-delivery Issue #79 is retired. Its merged code remains inactive; do not apply D1 migrations, enable R2/auth/payment routes, delete resources or mutate Cloudflare as part of this decision.
- P4 reproducible package distribution remains a potentially useful **free** capability, but cannot be activated until Issue #61 is satisfied.
- No GSC, GA4, Bing performance, rankings, ad-performance or revenue reports are used for this construction phase.

See [all-free product and Google Search model](docs/ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md).

---

# Current authoritative handoff — 2026-12-06, Stage 2 production accepted

- Repository/scope: `yqh-core/blueprint-atlas` only.
- Latest main: `90450ff81603f5d13cfebc2180850598600b7d56` (PR [#101](https://github.com/yqh-core/blueprint-atlas/pull/101) squash-merged).
- Production source: `90450ff81603f5d13cfebc2180850598600b7d56`. Online Deployment Acceptance [Run 47670748780](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670748780) confirmed exact `BUILD-INFO.txt` source SHA and passed **81 routes** on both [https://blueprint.digdevbox.com](https://blueprint.digdevbox.com) (canonical) and [https://blueprint-atlas.yqhgry.workers.dev](https://blueprint-atlas.yqhgry.workers.dev) (rollback/diagnostic alias). Canonical, sitemap, robots and frame policy passed on both.
- Stage 1 homepage buyer discovery is complete: [Issue #98](https://github.com/yqh-core/blueprint-atlas/issues/98) closed; [PR #99](https://github.com/yqh-core/blueprint-atlas/pull/99) merged as `dbee79cf449e321b067cd98c53380190ecc67471`. Six buyer-job entry paths, catalogue-derived result counts, clear-filter behavior, build-base labels and genuine demo/capture paths are live. Exact CI [47665602250](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665602250), Preview [47665602236](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665602236), production acceptance [47665952868](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665952868).
- Stage 2 11 product detail decision work is complete: [Issue #100](https://github.com/yqh-core/blueprint-atlas/issues/100) closed; [PR #101](https://github.com/yqh-core/blueprint-atlas/pull/101) merged. Final PR head `df0b3a2bae6c57808c978abf3b9409c958dbed67`; exact-head CI [47670342814](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342814) and exact-SHA Preview [47670342825](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342825) passed. Eleven unique buyer-decision models are sourced from catalogue data; product-level Chromium suites 11/11, all 11 detail routes desktop/mobile, whole-site Chromium, comparison interaction regression and screenshot evidence passed. See [detail decision record](docs/PROGRESS-2026-12-06-DETAIL-DECISIONS.md).
- Catalogue baseline stays 15 entries = 11 runnable packages + 4 concepts; no concept is counted as runnable.
- **Next Stage 3:** comparison workspace buyer readability and responsive design. Inspect current two/three-product comparison on desktop and mobile; improve scan order, differences-only usefulness, delivery/source/implementation differences, manifest-backed dependencies, integration prerequisites/cost drivers, operational ownership and ongoing maintenance responsibility. Use grounded existing package data; do not invent implementation hours, prices, customer outcomes or a universal winner. Track as a distinct GitHub issue/PR before implementation.
- Stage 4 afterwards: Package Schema remains canonical; maintain Agent Skill compatibility, then add MCP and CLI adapters over the same contract. Increase catalogue supply only through fully runnable packages that serve distinct buyer jobs.
- Issue [#79](https://github.com/yqh-core/blueprint-atlas/issues/79) remains OPEN. PR #97 private-delivery resolver remains a tested, route-unmounted boundary; it rechecks exact package/version/rights before private object reads. It does not activate production R2, login, payment or downloads.
- Issue [#61](https://github.com/yqh-core/blueprint-atlas/issues/61) remains an independent external/legal gate. All 11 runnable packages remain **All Rights Reserved**. Publisher authority, per-package approval, seller entity/jurisdiction, payout, tax, consumer/refund, privacy and support readiness are not established by code or CI.
- No production D1 migration/R2 binding, authentication provider, checkout, live payment webhook, entitlement grant or paid download is active.
- Efficiency and release discipline: one coherent development batch with code/tests/docs/GitHub state sync; one exact-head full CI and exact-SHA Preview; merge only when both are tied to the same PR head; then verify the deployed SHA on both hosts. Do not run redundant workflows or poll for their own sake.

## Next actions

1. Create the Stage 3 comparison-workspace issue after a fresh main/issue/PR and current comparison-route audit.
2. Plan one focused comparison batch around buyer scanability, responsive comparison and grounded delivery/integration/operations distinctions.
3. Implement, test and document the whole batch before its single PR and exact-SHA CI/Preview.
4. Keep Issue #79 and #61 separate from the comparison UI and keep commercial rights/fulfilment disabled.

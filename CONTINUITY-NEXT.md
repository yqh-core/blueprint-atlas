# Current authoritative handoff — 2026-12-06, Stage 2 detail decision batch

- Repository/scope: `yqh-core/blueprint-atlas` only.
- Main at the start of this batch: `dbee79cf449e321b067cd98c53380190ecc67471` (PR #99 merged).
- Production source currently deployed: `dbee79cf449e321b067cd98c53380190ecc67471`. [Online Deployment Acceptance Run 47665952868](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665952868) verified that exact source commit and passed 81 routes, canonical URL, sitemap, robots and frame policy on both [https://blueprint.digdevbox.com](https://blueprint.digdevbox.com) and [https://blueprint-atlas.yqhgry.workers.dev](https://blueprint-atlas.yqhgry.workers.dev). The custom hostname is canonical; workers.dev remains the rollback/diagnostic alias.
- Stage 1 homepage discovery is complete: [Issue #98](https://github.com/yqh-core/blueprint-atlas/issues/98) closed; [PR #99](https://github.com/yqh-core/blueprint-atlas/pull/99) merged as `dbee79cf449e321b067cd98c53380190ecc67471`. Six buyer-job entry paths use canonical tags and live result counts; search/facets remain available; cards distinguish runnable build bases from proposed concept stacks. CI [47665602250](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665602250) passed 34 verification steps, Preview [47665602236](https://github.com/yqh-core/blueprint-atlas/actions/runs/47665602236) passed, and dual-host production acceptance passed 81 routes each.
- Catalogue baseline: 15 entries = 11 runnable packages + 4 concepts. Do not inflate runnable count.
- Current Stage 2: [Issue #100](https://github.com/yqh-core/blueprint-atlas/issues/100), “all 11 product detail pages distinct buyer-decision journeys”. Working branch: `feat/individual-detail-decision-journeys-2026-12-06`. The batch adds 11 unique catalogue-backed decision models and corresponding generator/CSS/static/browser tests. See [Stage 2 progress record](docs/PROGRESS-2026-12-06-DETAIL-DECISIONS.md). Do not call this complete until exact-head CI, exact-SHA Preview, merge and deployed-SHA production acceptance pass.
- Stage 3 after #100: comparison workspace readability, narrow-screen comparisons, delivery differences, integration costs/prerequisites and operations ownership.
- Stage 4: Package Schema consistency, Agent Skill compatibility, then MCP/CLI as adapters over the same canonical contract. Expand supply only with genuinely different runnable buyer jobs.
- Issue [#79](https://github.com/yqh-core/blueprint-atlas/issues/79) remains OPEN. PR #97's private-delivery resolver is a tested, route-unmounted boundary; it performs a final exact rights/package/version/registry check before private object reads. It does not enable production R2, login, payment or downloads.
- Issue [#61](https://github.com/yqh-core/blueprint-atlas/issues/61) remains an external/legal gate. All 11 runnable packages are **All Rights Reserved**. Publisher authority, per-package scope approval, seller entity/jurisdiction, payout, tax, consumer/refund, privacy and support readiness are not established by code or CI.
- No production D1 migration/R2 binding, authentication provider, checkout, live payment webhook, entitlement grant or paid download is active.
- CI discipline: complete one coherent development batch with tests/docs/GitHub state sync; one exact-head full CI; exact-SHA Preview for runtime/static asset inputs; production deployment and online acceptance only after merge. Do not run duplicate workflows to poll for progress.

## Next actions

1. Verify the staged Stage 2 code and documents against the current branch; fix any generator/static/browser test defects before creating the PR.
2. Create PR #100 and wait for the exact PR head's single full CI plus exact-SHA Preview to pass.
3. Merge only when the CI and Preview are tied to the exact same final PR head; then verify exact deployed SHA and both production hosts.
4. Close Issue #100 only with all run IDs and exact SHA recorded. Leave Issue #79 open. Start Stage 3 comparison UX as the next product batch.

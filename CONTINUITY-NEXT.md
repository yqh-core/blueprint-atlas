# Current authoritative handoff — 2026-12-06 after PR #97

- Repository/scope: `yqh-core/blueprint-atlas` only.
- Latest merged main at start of Stage A buyer-discovery work: `82e1e59cb35fb3145158bd04964787856a4d311d` (PR #97 merge).
- Deployed production Worker source SHA: `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9`. PR #97 was libraries/tests/docs only; this remains the exact deployed runtime.
- Canonical hostname: https://blueprint.digdevbox.com. Rollback/diagnostic alias: https://blueprint-atlas.yqhgry.workers.dev. Both passed **81/81** routes, canonical, sitemap, robots, CSP and Fieldnote clean-URL checks against the same runtime SHA in [Online Deployment Acceptance Run 47659998913, Attempt 2](https://github.com/yqh-core/blueprint-atlas/actions/runs/47659998913).
- PRs #94–#96 restored and verified dual-host rollback, exact-SHA host checks, Preview trigger scoping, and documentation/handoff. PR #97 merged as `82e1e59c`; exact-head CI [47663743883](https://github.com/yqh-core/blueprint-atlas/actions/runs/47663743883) passed 37 verification steps. It adds the registry-backed private-delivery scope resolver and final pre-R2 registry recheck; the handler remains unmounted.
- Product baseline: 15 catalogue entries (11 genuinely runnable packages + 4 concepts). Every runnable package has its real browser capture or live interactive iframe, dedicated Chromium checks and buyer-facing detail documentation.
- **Current Stage A batch / Issue #98:** replace duplicated fixed workflow shortcuts with six curated buyer-job paths sourced from existing Use case tags; derive result counts from canonical package metadata; selecting a path resets conflicting filters and applies the exact tag; add a concise build-base line to each product card and refresh the outcome-led first-screen copy. The browser test verifies all six paths and counts, real desktop/mobile capture pairs, runnable demo actions, concept-only labels, existing filters and no mobile overflow. See [Stage A progress record](docs/PROGRESS-2026-12-06-BUYER-INTENT-DISCOVERY.md) and [Issue #98](https://github.com/yqh-core/blueprint-atlas/issues/98).
- **Next Stage A/B sequence:** after the homepage/intent slice, review all 11 detail pages individually for differentiated buying-decision compositions and clear audience, outcome, demo, stack, dependencies, delivery scope, integration prerequisites, operations ownership, evidence and rights. Follow with comparison-workspace scan hierarchy and mobile trade-offs. Do not force one repeated visual template across products.
- **Distribution stage:** preserve Package Schema v1.0.0 as canonical, keep Agent Skill compatible, then build MCP and CLI adapters with contract tests. Expand product supply only with distinct, fully runnable buyer jobs—not concept count inflation or recolours.
- **Commercial boundary:** all 11 runnable packages remain All Rights Reserved. Issue [#61](https://github.com/yqh-core/blueprint-atlas/issues/61) publisher attestation/exact-scope approval and seller readiness remain external evidence gates. No production D1/R2 migrations/bindings, identity provider, checkout, webhook/download route, public stable source release, commercial grant or paid fulfilment are active.
- CI discipline: one consolidated implementation/docs/test batch, one exact-head full CI. Run exact-SHA Preview when `index.html`, `src/`, styles or other deployed inputs change; run production deployment/online smoke only after runtime inputs merge. No duplicate workflow or manual rerun for progress watching.
- The domain migration and production dual-host Smoke are closed. Do not reopen unless a new runtime deployment fails exact-source acceptance.

---

## Historical continuity records







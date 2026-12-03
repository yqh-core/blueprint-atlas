# Continuity handoff — 2026-12-03 (authoritative)

## Repository and baseline

- Repository: https://github.com/yqh-core/blueprint-atlas
- Branch for this batch: `feat/atlas-taxonomy-efficiency-method`.
- Main baseline: `7c6092446315fe5d3652241099b7404bc6a6d2a9`.
- PR #17 merged; merge commit `991d44cb16066ad10108065efab89c3e2ddf3685`.
- Exact PR head `a603d5ce2359689383de69e3dc543716724dc7dd` passed full CI Run #135 (`47004989629`).
- Portfolio: eight concept specifications and four runnable packages — JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit and Service & Agency Lead Generation Kit.
- P2/P3 shipped: product-specific detail guidance, live demos, relevance search, contextual counts, clear filters and related recommendations.
- Root LICENSE remains All Rights Reserved; every package has `commercialLicense: not granted`.
- Cloudflare Pages Git Integration and production URL are not verified. No checkout, paid intent or revenue evidence is claimed.

## Current batch

- Group catalogue discovery into Type, Use case, Audience, Style and Interaction, grounded in actual catalogue metadata, with contextual counts and AND semantics.
- Refresh package manifest evidence to point to exact successful CI Run #135 and exact source commit.
- Add a reusable commercial website delivery method covering buyer research, competitor analysis, design, vertical slices, CI batching, layered evidence, rights and deployment.
- Correct stale README and continuity status. Older log entries remain historical.

## CI operating facts

- One Ubuntu 24.04 verify job; recent full runs took ~60–90 seconds.
- Runs #131–#135 followed rapid branch pushes; several superseded heads were cancelled.
- Run #135 passed the exact PR head; Run #136 repeated the full suite after squash merge.
- Main waste was frequent commits/pushes and duplicate post-merge validation, not proven runner queue saturation.
- Complete a full feature batch before one push. Keep the single job, pinned caches and concurrency cancellation; do not add a matrix or weaken package/browser tests.
- Manual dispatch is recovery-only. Inspect exact-head CI once after its expected duration; inspect failed steps only.
- Branch-protection read returned 403 from the integration. Keep main-push safety; do not assume main is protected.

## Remaining gates

1. **P4 licence/release:** ZIP + SHA and extracted-source checks exist. Release workflow blocks while any package has `commercialLicense: not granted`. Owner-approved rights and provenance/legal review are required before release assets or commercial download CTAs.
2. **P5 Pages:** connect Git Integration; production branch `main`; build `npm run build` → `dist`; Node 22; enable PR previews. Record generated URL, smoke preview, add custom domain only after checks, then run `npm run smoke:deployed -- https://...`. Verify canonical, robots and sitemap.
3. **P6 demand:** after rights and deployment, test one concrete one-off offer or paid pilot. No fake checkout; subscriptions only after repeat value is demonstrated.

## Working discipline

- Work only in Blueprint Atlas.
- Research current competitor behavior before material design/product decisions; record URL/date and translate observations into original decisions.
- Implement UI, copy, responsive states, tests, manifest and docs in one batch.
- One consolidated commit, one PR, one exact-head CI result. Inspect failures only; merge when green.
- Update ROADMAP, PROGRESS, CONTINUITY-NEXT, DECISIONS and the reusable method when facts change.

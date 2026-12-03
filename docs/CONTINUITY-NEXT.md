# Continuity handoff — 2026-12-03 (authoritative)

## Repository and release baseline

- Repository: https://github.com/yqh-core/blueprint-atlas
- Main baseline: PR #17 merge `991d44cb16066ad10108065efab89c3e2ddf3685`, followed by docs-only handoff commit `7c6092446315fe5d3652241099b7404bc6a6d2a9`.
- Active PR #18: https://github.com/yqh-core/blueprint-atlas/pull/18
- Branch: `feat/atlas-taxonomy-efficiency-method`
- PR head before the latest test-fixture correction: `82cc615ca23242e171d4caf13f962d18997acbc1`. Run #137 exposed the browser harness import mismatch; Run #138 passed the positive 16-route deploy smoke test and failed only because the negative manifest fixture lacked frame headers. That fixture is corrected in the current follow-up.
- P1–P3 already merged: four runnable kits, product-specific detail guidance, live demo embeds, relevance search, contextual facets, clear filters and related recommendations.
- Current portfolio: eight concepts and four automated-verified packages.
- Root LICENSE remains All Rights Reserved; package commercial licence remains `not granted`.
- Cloudflare Pages Git Integration and production URL are not connected/verified. No paid checkout, purchase intent or revenue is claimed.

## Current PR #18 batch

- Group discovery into Type, Use case, Audience, Style and Interaction; all facets are catalogue-grounded and use AND matching with contextual counts.
- Refresh all four package manifests with exact Run #135 evidence and source commit.
- Add reusable Commercial Website Delivery Method and correct stale README/roadmap/continuity.
- Fix CI harness import stripping for the renamed taxonomy import.
- Correct frame headers so same-origin demo iframes work.
- Generate homepage/methodology/detail canonical URLs, six-entry sitemap and preview noindex/robots.
- Expand deployment smoke to 16 routes plus SEO and frame-policy checks.
- Research VibeFather, SaaSFrame, Framer Marketplace and Cruip and record actionable design/product decisions.

## CI efficiency and exact-head rules

- One Ubuntu 24.04 verify job; typical full run ~60–90 seconds.
- Rapid pushes in earlier work caused redundant/cancelled runs; post-merge main also repeated the full suite.
- Keep the one-job CI, cache and concurrency cancellation. Finish all source, test, manifest and doc changes before one push. Do not use matrix/sharding or manually dispatch a duplicate run.
- Run #137 failed only in full-site browser acceptance because the test harness did not strip the updated taxonomy import. All earlier CI steps and four package Chromium suites passed.
- Merge only after the latest PR head passes full CI. Inspect the failed step only; do not repeatedly poll.

## P4–P6 gates

1. **P4 rights/release:** archive/SHA and extraction checks exist. Release workflow blocks while rights are `not granted`. Owner-approved rights and provenance/legal review required before public commercial downloads.
2. **P5 Pages:** configure Git Integration, production branch `main`, build `npm run build` → `dist`, Node 22, stable `SITE_URL` in Production and Preview, PR previews enabled. Preview branch gets noindex/Disallow; production sitemap/canonical use SITE_URL. Record URL, then run `npm run smoke:deployed -- https://...`.
3. **P6 demand:** after rights and deployment, validate one-off purchase intent/paid pilot. No fake checkout, subscriptions or user metrics.

## Working discipline

- Blueprint Atlas only.
- One coherent product batch per push; no intermediate commits for tiny fixes.
- Update README, ROADMAP, PROGRESS, CONTINUITY-NEXT, DELIVERY-EFFICIENCY and visual benchmark when the facts change.
- Automated tests are the release gate; keep human review, production deployment and real-user evidence as distinct labels.


## Latest exact-head note

- Run #138: https://github.com/yqh-core/blueprint-atlas/actions/runs/47010924824
- Failure scope: one test fixture in `test/deploy-smoke.test.js`; product code, positive deployment smoke, taxonomy checks and earlier core checks passed.
- Next: one complete CI run for the corrected head. Do not manually dispatch or poll; inspect the result once after the expected run time.


- Browser acceptance uses the actual JSON Workbench H1 (“Make JSON make sense.”) inside the iframe; do not assert the product title as the H1. This selector was corrected in the latest follow-up after source inspection.


- Run #141 passed all core, package, registry and standalone Chromium checks. Full-site browser failed only because an older filter test still targeted the retired visible labels `Lead capture` and `Booking`; updated to `Lead generation` (4) + `Book appointments` (1) and retained the AND-intersection assertion.


- CI refinement: `Cache Playwright Python and Chromium` now caches `~/.cache/pip` plus `~/.cache/ms-playwright` under the pinned 1.56.0 key. Chromium download runs only on cache miss; all browser tests still run on every PR.


- Run #143 passed core checks and all package Chromium suites. Full-site test failed only in the clipboard assertion after the detail page test moved from `set_content` to routed navigation. Latest fixture separates copy-button checks (original `set_content` context) from a dedicated routed iframe-load test; next run validates both independently.

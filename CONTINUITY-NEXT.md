# Blueprint Atlas — continuity handoff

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

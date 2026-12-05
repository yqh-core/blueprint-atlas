# Blueprint Atlas — continuity handoff

## Current checkpoint — 2026-12-06

- Repository scope: `yqh-core/blueprint-atlas` only.
- Production URL: https://blueprint-atlas.yqhgry.workers.dev.
- Production source remains PR #67 merge/deployed product SHA `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`, verified by CI `47325297482` and production acceptance `47325603095`. Production catalogue: 14 entries (10 runnable + 4 concepts).
- Active PR: #69, branch `feat/detail-structure-comparison-supply-chain`. Current exact candidate `a7a44343867e7c217b3fad0d89e770691ed8c4b1`: 73 Node tests, 99 local Smoke routes, Registry (11 packages / 139 files), package schema, Worker config, archive/hash, Registry consumer, Agent Skill, 11 package browsers have passed in the prior run; full site browser check was updated for Fieldnote being newest (`added:21` vs Tracepath `18`). Cloudflare Workers Build succeeded and exact-SHA Preview `https://8c4c759f-blueprint-atlas.yqhgry.workers.dev` was deployed, metadata SHA confirmed. Remote smoke passed 80/81 routes; sole failure was smoke asserting `caches.addAll` while the real worker uses `caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL_FILES))`. The smoke now validates cache installation, client claim, navigation handling, offline fallback and update messaging, with matching unit fixture. New exact-head CI/Preview results must be checked before merge.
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

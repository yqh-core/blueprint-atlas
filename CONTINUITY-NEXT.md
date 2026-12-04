# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-04
Repository: https://github.com/yqh-core/blueprint-atlas
Scope: Blueprint Atlas only.

## Current source and production deployment

- Latest product/acceptance-tooling baseline: PR #66 merge `5216abe9fe05a848ff89e44928a4e6220f3689a8` (subsequent commits only sync documentation).
- Latest product release and deployed source: PR #65 merge `03961259bc674dbba07d264f4f75d1ba9e18f890`.
- Production: https://blueprint-atlas.yqhgry.workers.dev.
- PR #65 exact-head CI Run #324 (`47302530064`) passed the complete Node, build, package, Chromium and comparison checks.
- Production online acceptance Run #34 (`47303800935`) passed 70 routes plus canonical URLs, sitemap, robots and frame policy. Its build metadata confirmed product source `03961259bc674dbba07d264f4f75d1ba9e18f890`.
- PR #64 repaired the online smoke workflow (merge `c584ad6ed8b161e50954d2f7717f098d466005a1`, CI Run #321). PR #66 aligned comparison smoke markers with the generated page and added deployed checks for `/src/app.js` and `/src/catalog.mjs` (merge `0a985c6f4f06840835826ba04e804822c7543ea6`, CI Run #327). PR #66 changed acceptance tooling only; it did not change product assets.
- Catalogue: 14 entries — 10 runnable packages, 4 concept briefs. All ten runnable packages have dedicated buyer-facing detail journeys, real demos, package manifests, ZIP/SHA-256 and Registry validation. Comparison workspace: 16 grounded dimensions across five groups. Package Schema v1.0.0 and Agent Skill are shipped.
- FORMA Modular Desk Configurator and Tracepath now use their actual package routes as live interactive previews in homepage cards, quick-detail modal and detail-page hero. Other screenshot-backed kits retain real browser captures.
- Rights: all ten packages remain All Rights Reserved; `commercialLicense: not granted`. No commercial reuse, client delivery, public paid downloads or checkout are authorised. Publisher authorship attestation remains a separate rights-owner gate.

## Product and competitive strategy

- Compete with VibeFather on the complete buyer path: discovery → real demo → prompt/design/source → reproducible verification → agent handoff → explicit rights.
- Differentiation: Build → Verify → Ship. Explain what works, what is illustrative, how to run, how to integrate, what remains and what rights are not granted.
- FORMA already covers Product Configurator; Tracepath already covers Interactive Explainer. Do not add near-duplicates or inflate catalogue count. Expand only where a distinct buyer task is not served by the current ten packages.
- Agent Skill is active. Defer MCP/CLI until repeated workflows demonstrate value beyond the website and Skill.
- External interviews are not an active development or release prerequisite. Automated tests are the engineering gate; they are not proof of user adoption, purchase intent or revenue.
- No traffic, user, conversion or revenue claims without measured evidence.

## Active second-pass batch\n\n- Branch: `feat/second-pass-product-art-direction`.\n- Scope: product-specific art direction on ten runnable detail pages; delivery profiles in comparison summaries; manifest-to-ledger provenance consistency checks.\n- Validation required: full `npm run check`, package ZIP/SHA and Registry validation, all ten product Chromium checks, homepage/detail browser checks, comparison browser checks and deployed online acceptance after merge.\n- Rights remain All Rights Reserved; publisher attestation remains pending; commercial entitlement and checkout remain disabled.\n\n## Next development batch

1. Buyer-first refinement across all ten product detail pages: first-screen hierarchy, clear outcomes, real demo visibility, concise task-led tutorials, technically precise terminology and explicit capability boundaries.
2. Comparison workspace visual refinement: preserve all 16 evidence-backed dimensions while improving scanability, selected-kit summaries, mobile table use and production handoff clarity.
3. Continue code/asset provenance and rights-chain audit. Do not unlock source rights or checkout before explicit rights-owner approval.
4. Research additional product gaps only after overlap analysis against the current ten runnable packages; no duplicate Configurator or Explainer.

## Delivery discipline

1. Read this handoff, `docs/ROADMAP.md`, `docs/PROGRESS.md`, the current open PR and the exact current workflow before editing.
2. Ship one coherent buyer-facing vertical slice with UI, responsive behaviour, copy, tests and docs together.
3. Before opening a PR, preflight changed JavaScript, Python, YAML and shell syntax plus local tests/build where the runtime is available.
4. Push the finished batch once; let PR synchronization trigger full CI. Do not manually dispatch a duplicate run for the same head.
5. Inspect one exact-head result. If it fails, inspect the failing step once, fix the root cause in one consolidated update, and validate the new exact head.
6. Merge only after green exact-head CI. Product changes require Cloudflare deployment and the self-triggered online smoke against the deployed source SHA. Acceptance-tool-only changes trigger smoke against the current deployed source.
7. Keep the single-job CI topology; avoid matrices, repeated polling and duplicate runs.
8. Update README, ROADMAP, PROGRESS, continuity and reusable playbooks with verified SHAs and run IDs.

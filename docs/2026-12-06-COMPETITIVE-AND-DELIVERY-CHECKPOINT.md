# Blueprint Atlas — competitive and delivery checkpoint

Updated: 2026-12-06  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only

## Current product and release state

- Production: https://blueprint-atlas.yqhgry.workers.dev
- Verified production source remains PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; production catalogue remains 14 entries (10 runnable + 4 concepts).
- Active candidate: [PR #69](https://github.com/yqh-core/blueprint-atlas/pull/69), branch `feat/detail-structure-comparison-supply-chain`; latest inspected head before this documentation/code batch is `9bd228842bd9e3d5a6b0a4f2095935d914595aee`.
- Candidate catalogue: 15 entries (11 runnable + 4 concepts). The 11th runnable product, Fieldnote, is an offline-first task worklog PWA using native HTML/CSS/JS, a Web App Manifest, Service Worker and IndexedDB. It supports local create/complete/delete/search/filter/export, but not account login, cross-device sync or cloud backup.
- The comparison workspace currently covers 18 buyer-facing dimensions and up to three packages at once. Package Manifest Schema v1.0.0 and the Blueprint Atlas Agent Skill remain compatible. MCP/CLI are deferred until stable public source delivery and repeated integration needs justify them.
- No payment checkout or external-use entitlement is active. All 11 candidate packages remain All Rights Reserved; authorship attestation and rights-owner approval remain pending.

## Exact verification state

- CI Run [47543747388](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747388), exact head `9bd228842bd9e3d5a6b0a4f2095935d914595aee`: passed the single verify job. The recorded job covered syntax, Node tests, build and local HTTP smoke, schema/catalogue/asset/rights/workflow audits, Worker dry-run, all 11 package Chromium suites, full-site browser checks, 11 desktop/mobile detail layouts, comparison interactions, ZIP/SHA generation and clean Registry/Skill consumer installation.
- Preview Run [47543747389](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747389): failed before remote HTTP smoke. Cloudflare Workers Build itself reported success for the exact PR SHA, but the Actions environment had no `CLOUDFLARE_API_TOKEN` and no exact-SHA Cloudflare bot comment exposed a Preview URL. The remote smoke step was skipped. This must be recorded as **Preview URL unavailable / remote acceptance not executed**, not as a product failure and not as a successful Preview.
- Production has not been changed by PR #69. A green PR CI, a successful Cloudflare Build check and a production deployment are three different states.

## VibeFather commercial benchmark — 2026-12-06

Official pages reviewed:
- https://vibefather.ai/
- https://vibefather.ai/templates
- https://vibefather.ai/pricing
- https://vibefather.ai/terms
- https://vibefather.ai/ai

The public Pricing page displayed 423 templates, 1,034 source projects, 15 AI models and 161 Pro prompts. Its current offer showed Free at $0, Pro at $9/month and Lifetime at $199 one-time. The homepage separately describes 1,034 as live websites. These are vendor-page counters and offers observed on the review date; they are not audited traffic, sales, active users or revenue.

The competitive journey connects:
1. Search and taxonomy by type, use case, role, style and interaction, with further filters such as industry/stack/model/tool.
2. Live demo and design inspection before selection.
3. Exact prompt, DESIGN.md, source files and reusable build guidance.
4. Free personal/non-commercial entry, Pro access to all prompts and source for live demos plus commercial/client-work permission, and a Lifetime option for future additions.
5. Agent distribution through Agent Skill, CLI and MCP, with a Pro API token for supported workflows.

Atlas should compete on original, runnable quality and buyer trust rather than mimic a headline count. Keep discovery, demo, package delivery, evidence, licence and agent integration as one coherent product chain. Do not reuse competitor code, artwork, prompt copy, branding or terms. Treat catalogue counters as inventory claims, not proof of demand.

## Blueprint Atlas business model — staged and rights-gated

1. **Free discovery:** keep search, category and audience filters, live demos, product boundaries, evidence labels and methodology public. Let visitors evaluate fit before creating an account or paying.
2. **Free starter materials:** provide a small, rights-cleared subset of prompts, brief templates or sample source only when ownership and redistribution permissions are documented. Public visibility alone is not a licence.
3. **Pro source library:** after a signed licence exists, sell versioned source packages, full implementation prompts, design systems, changelogs, reproducible test evidence and updates. Define personal, commercial, client-delivery, multi-client, redistribution and resale permissions separately.
4. **Studio / agency:** after the single-user offer is sound, add team seats, shared brand profiles, project handoff and multi-client rights with explicit seat/client limits and export controls.
5. **Lifetime:** make this a one-time entitlement to a clearly bounded library/version and future updates under explicit terms; do not promise unlimited support or a permanent service without funding its ongoing cost.
6. **Contributor marketplace and partners:** defer until contributor contracts, source/asset provenance, moderation, takedown, payout, tax and dispute operations are designed and supportable.

Pricing is not yet an Atlas offer. The existing $9 Builder / $24 Studio figures remain hypotheses, not published prices. Do not activate checkout or claim commercial rights while publisher attestation and third-party rights are unresolved.

## Open-source template reference strategy

Use the maintained reference set in [OPEN-SOURCE-TEMPLATE-REFERENCE-PLAYBOOK.md](OPEN-SOURCE-TEMPLATE-REFERENCE-PLAYBOOK.md): SaaS starters, SaaS landing pages, agency/business sites, PWA/Workbox and lightweight HTML/Tailwind patterns. References are for architecture and visual study only until exact commit, root/nested licence, assets, dependencies and modifications are audited. A repository's MIT licence does not automatically license every bundled font, image, icon or dataset.

Next distinct product categories:
1. Browser Game / Interactive Toy — original mechanics and art, keyboard/touch, pause/resume/restart, deterministic state tests, reduced motion and responsive performance.
2. Slide Deck / Investor Presentation — a complete narrative, editable slides and a real export workflow.
3. Restaurant / Hospitality / Event — menu/programme, service details, availability/request boundaries, contact and mobile conversion.
4. Directory / Marketplace / Community — only with real search, filtering, detail pages and data ownership; do not imply accounts, payments, inventory or moderation that are not implemented.

Do not add near-duplicate templates to inflate the catalogue. Every new runnable product must arrive as one complete package: buyer/use-case definition, original visual direction, real demo, source, README, PROMPT, DESIGN, manifest, licence, tests, troubleshooting, provenance, catalogue/Registry integration and dedicated browser evidence.

## CI, release and continuity method

- Keep one full CI verify job; latest full run on the reviewed head was about 2 minutes 25 seconds. Current duration does not justify a matrix.
- Keep SHA-pinned Actions, `npm ci`, cached tools and browsers, exact-head checks and PR-branch concurrency with `cancel-in-progress`.
- Prepare product code, visible copy, mobile states, tests, package inventory, provenance and docs before one consolidated push. Do not trigger CI for partial changes.
- Do not manually dispatch while the exact head already has an automatic run. Inspect one final exact-head CI/Preview pair.
- A remote Preview must resolve an exact-SHA non-production HTTPS URL and pass build metadata, route, CSP/framing and SEO-isolation smoke. Do not reuse a previous SHA URL.
- Once Preview is resolved and green, merge; then confirm production `BUILD-INFO.txt` matches the merge SHA and the online smoke passes.
- Record separate statuses for source CI, Worker Build, Preview remote acceptance, production deployment and production smoke.

## External references

- [Cloudflare Worker Previews](https://developers.cloudflare.com/workers/configuration/previews/)
- [Cloudflare Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/build-configuration/)
- [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
- [Playwright best practices](https://playwright.dev/docs/best-practices)
- [DORA small batches](https://dora.dev/capabilities/working-in-small-batches/)

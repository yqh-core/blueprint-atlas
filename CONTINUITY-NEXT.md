# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-04
Repository: https://github.com/yqh-core/blueprint-atlas
Scope: Blueprint Atlas only.

## Current source and deployment

- Main HEAD: `c584ad6ed8b161e50954d2f7717f098d466005a1` (PR #64 workflow-only repair).
- Latest product release and currently deployed source: PR #57 merge `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- Production: https://blueprint-atlas.yqhgry.workers.dev.
- PR #64 exact-head CI Run #321 (`47298038267`) passed; PR merged. It repaired manual 40-character SHA validation, Shell newline escaping and the production-input versus tooling-only decision. Workflow changes now trigger their own online acceptance.
- Last verified production acceptance: Run #24, 68 routes, exact deployed SHA. PR #64 changed no product assets, so do not claim a new product deployment from it.
- Catalogue: 14 entries — 10 runnable packages, 4 concept briefs. All ten runnable packages have product-specific detail journeys, demos, source package manifests, ZIP/SHA-256 and Registry validation. Comparison workspace: 16 grounded decision dimensions. Package Schema v1.0.0 and Agent Skill are shipped.
- Rights: all ten packages remain All Rights Reserved; `commercialLicense: not granted`. No commercial reuse, client delivery, public paid downloads or checkout are authorised. Publisher authorship attestation remains a separate rights-owner gate.

## Active development branch

- Branch: `feat/complete-interactive-kit-previews`.
- Objective: remove the last two CSS-style runnable preview treatments. FORMA Modular Desk Configurator and Tracepath use live embeds of their actual package routes in homepage cards, the quick-detail modal and the detail-page hero. Screenshot-backed kits keep their real browser captures.
- Engineering scope: canonical `previewMode` catalogue field; same-origin sandboxed iframes; lazy loading and desktop/mobile responsive presentation; browser tests that inspect actual package headings; Tracepath local HTTP smoke; catalogue quality gate requiring real screenshots or live interactive previews; update preview and delivery-method documentation.
- This branch is not yet merged or deployed. Require full exact-head CI, then merge, verify Cloudflare deployment and wait for the self-triggered production online acceptance run.

## Product map

- Discovery and homepage: search, sorting, Type / Use case / Audience / Style / Interaction filters, evidence cues and task-led entry cards.
- Product details: buyer fit/non-fit, live demo, stack/runtime, package contents, prompt, quick start, technical boundaries, troubleshooting, evidence and rights.
- Comparison: `/compare/`, five buyer groups and 16 dimensions, differences-only mode, no invented cost estimates or rankings.
- Runnable packages: JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking, Creative Portfolio, FORMA Modular Desk Configurator, Tracepath API Lifecycle Explorer.
- Concept briefs: four planning-only catalogue entries; they must never imply runnable source or demo.

## Commercial and product strategy

- Compete with VibeFather on the complete buyer path: discovery → real demo → prompt/design/source → reproducible verification → agent handoff → clear rights.
- Differentiation: Build → Verify → Ship; show what works, what is illustrative, how to run, how to integrate and what rights are not granted.
- FORMA already covers Product Configurator; Tracepath already covers Interactive Explainer. Do not add near-duplicates. Expand only where a distinct buyer task is not served.
- Agent Skill is active. Defer MCP/CLI until repeated workflows demonstrate value beyond the website and Skill.
- External interviews are not an active development or release prerequisite. Automated tests are the engineering gate; they are not proof of real-user demand or sales.
- No traffic, user, conversion or revenue claims without measured evidence.

## Delivery discipline

1. Read this handoff, `docs/ROADMAP.md`, `docs/PROGRESS.md`, the active PR and the exact current workflow before editing.
2. Ship one coherent buyer-facing vertical slice with UI, responsive behaviour, copy, tests and docs together.
3. Push the finished batch once; let PR synchronization trigger full CI.
4. Inspect one exact-head result; fix root causes in one consolidated follow-up.
5. Merge only after green exact-head CI. Product changes then require Cloudflare deployment and the self-triggered online smoke against the exact deployed SHA.
6. Keep the single-job CI topology; avoid matrices, duplicate dispatches and repeated polling.
7. Update README, ROADMAP, PROGRESS, continuity and reusable playbooks with verified SHAs and run IDs.

## Next steps

1. Finish and validate `feat/complete-interactive-kit-previews`.
2. Improve buyer-facing presentation and onboarding across the ten detail pages, prioritising the first screen, clear terminology, task-oriented instructions and real capability boundaries.
3. Review comparison workspace visual hierarchy and evidence clarity.
4. Continue package provenance/licence audit and formal rights decision; do not unlock source rights or checkout without explicit approval.
5. Research additional product gaps only after checking overlap with the existing ten runnable packages.

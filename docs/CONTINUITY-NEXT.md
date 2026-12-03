# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-03

## Repository and scope

- Scope: Blueprint Atlas only.
- Repository: https://github.com/yqh-core/blueprint-atlas
- Main branch: main
- Main baseline: 6c3847a37f4281f41ed4515dc04ebb3ec8ff9e0f
- Production Worker: https://blueprint-atlas.yqhgry.workers.dev
- Hosting: Cloudflare Worker serving generated dist assets through a root Worker entrypoint and ASSETS binding. Do not describe the current deployment as an unconnected Pages project.

## Product state

- 12 catalogue entries: 8 concept briefs and 4 runnable packages.
- Runnable packages: JSON Workbench, Developer Tool Launch Kit (Hookscope), Micro-SaaS Marketing Kit (SignalDesk), Service & Agency Lead Generation Kit (Northline Studio).
- Search, relevance sorting, Type / Use case / Audience / Style / Interaction facets, contextual counts, AND tag matching, evidence filtering, clear-all and related recommendations exist.
- Four runnable packages have dedicated Chromium acceptance. Full-site acceptance covers homepage, search/filters, detail dialog, share links, brief generation, embedded demos, generated SEO detail pages, mobile navigation and semantic accessibility checks.
- Machine-readable routes: /llms.txt, /llms-full.txt and /blueprint/<id>.md.
- Detail pages distinguish concepts from runnable packages and disclose runtime, quick start, limitations, evidence and rights.
- Root licence remains All Rights Reserved. No external commercial/client-delivery, redistribution or resale rights are granted.

## Deployment evidence

- PR #21 merged.
- Production source: 2f7a29aa1661dc7a17b50553d186a010b8361f4b; BUILD-INFO.txt confirmed that deployed revision on main.
- Production smoke Run #6: https://github.com/yqh-core/blueprint-atlas/actions/runs/47039441078 — success, 31/31 routes plus canonical, sitemap, robots and same-origin iframe checks.
- Full CI Run #163: https://github.com/yqh-core/blueprint-atlas/actions/runs/47039441126 — success on tested source 58fb59dc37b73f8090af249c05c88df4f7caf06c. Includes syntax/tests/build, Wrangler dry-run, package archives/checksums/extraction, clean Registry installation, four package Chromium suites and full-site Chromium suite.
- Later commits after deployed source adjusted acceptance workflow/docs, not website assets.

## Active work — PR #22

- URL: https://github.com/yqh-core/blueprint-atlas/pull/22
- Branch: feat/discovery-card-shortcuts
- Head: 0b092643475748f1a68dba2c4cc561dacc10f2ba
- Changes: clicking a non-control card surface opens its detail dialog; Ctrl+K / Cmd+K focus and select search; / remains supported.
- Existing full-site Playwright suite now checks card-surface activation and keyboard search.
- No new workflow/job/dependency/matrix. Exact-head CI is pending; merge only after it passes.

## Roadmap

- P1: foundational homepage/discovery shipped; PR #22 adds card and shortcut affordances. Continue mobile filter ergonomics only where browser evidence shows friction.
- P2: four runnable detail pages already have demos, quick starts, walkthroughs, technical boundaries and troubleshooting. Refine first-screen hierarchy and precise task-oriented instructions across all entries.
- P3: next add one complete runnable kit for a distinct buyer task. Candidates already in catalogue: commerce-store or analytics-dashboard. Select one vertical slice; include original design, demo, README, PROMPT, DESIGN, manifest, rights note, Chromium acceptance and source evidence.
- P4: one Agent Skill and generated text-first catalogue exist. MCP/CLI are not shipped. Define read-only MCP search/detail tools first. Source installation must enforce version, provenance and licence gates.
- P5: commercial source use, client delivery, redistribution and paid downloads remain blocked by All Rights Reserved and incomplete provenance/legal approval. Do not enable them before written rights approval.

## Competitor method

- VibeFather: task-led facets; live demos; exact prompt + DESIGN.md; Agent Skill, remote MCP and CLI; search_templates/get_template/get_prompt/get_design_md/list_tags/get_source; build_website/apply_design.
- Framer Marketplace: strong visual previews, familiar categories, sort and price clarity.
- Relume: connected Brief → Sitemap → Wireframe → Design → Publish.
- SaaSFrame: distinguish marketing pages from product screens and reusable interaction patterns.
- Cruip: stack variants and design/source handoff.
- Sources and analysis: docs/COMPETITOR-BENCHMARK-2026-12-03.md and docs/COMPETITOR-LED-DESIGN-PLAYBOOK.md.

## CI and delivery discipline

- One Ubuntu 24.04 full verification job; no matrix/sharding. Warm full CI typically takes about 60–90 seconds.
- Cache npm, pinned npx tools, pip wheels and pinned Playwright Chromium. Run browser suites every PR; download Chromium only on cache miss.
- Concurrency cancellation replaces superseded heads. Recent waste came from repeated partial pushes/cancelled runs, not demonstrated runner queue saturation.
- Finish one complete vertical slice (UI, copy, responsive states, tests, evidence, docs) before one push. PR synchronization triggers CI. No manual duplicate dispatch.
- Inspect one exact-head result after expected duration; inspect failure logs only when needed. No polling loop.
- Merge only exact green head. Use [skip ci] on a squash merge only when the exact tree already passed full CI; retain main-push safety for direct pushes.
- Keep production smoke separate and path-aware; do not wait for a new deployment for docs/test-only changes.
- Green automation does not prove human design review, WCAG conformance, real-user adoption, legal rights or revenue.

## Immediate next action

Complete PR #22's exact-head CI. Then implement P2 detail-page refinement and one P3 runnable product vertical slice. Update this handoff, ROADMAP, PROGRESS and DELIVERY-EFFICIENCY after each substantial batch.

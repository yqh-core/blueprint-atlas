# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-03  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.

## Current authority

- Default branch: `main`; current baseline `cae34a3b75e32211562cc7ec4ef5cd7fe5901d8e`.
- Latest completed product vertical slice: PR #26, Aster Studio Creative Portfolio, merged as `ada83cf708832070f88575599521d21679c5e711`.
- Initial homepage refresh: PR #27 merged at `8c8b3f0`; main CI Run `47062494943` passed.
- Production target: https://blueprint-atlas.yqhgry.workers.dev
- Hosting: Cloudflare Worker with root `worker.js`, `ASSETS` binding and generated `dist/` output; not a Pages project.
- Production online acceptance Run `47062495116` passed on main SHA `8c8b3f0`.
- PR #28 homepage first-screen v2 merged at `cae34a3`; exact-head CI `47065760994`, main CI `47066020309` and production online acceptance `47066020301` passed.
- Current development branch: `feat/detail-page-mobile-conversion-v2`; adds persistent mobile actions to runnable detail pages, with no action bar on concept pages. Not yet in a PR or deployed.

## Product state

- 12 catalogue entries: **8 runnable packages** and **4 concept briefs**.
- Runnable packages: JSON Workbench; Developer Tool Launch Kit (Hookscope); Micro-SaaS Marketing Kit (SignalDesk); Service & Agency Lead Generation Kit (Northline Studio); Commerce Storefront (FORMA Objects); Operations Dashboard (Northstar Ops); Appointment Booking (Stillpoint Studio); Creative Portfolio (Aster Studio).
- Homepage: searchable catalogue; relevance/featured/A–Z/newest sorting; Type, Use case, Audience, Style and Interaction facets; AND tag matching; evidence filters; local brief builder; Agent Skill onboarding.
- Eight runnable packages have dedicated Chromium acceptance. Full-site Chromium acceptance covers search, filters, card/detail activation, keyboard shortcuts, brief generation, mobile navigation and semantic naming.
- Generated detail pages, Markdown catalogue routes, `llms.txt`, `llms-full.txt`, manifests, ZIP packages and shadcn Registry output are built and validated by CI.
- Agent Skill is shipped and installed from the exact checkout into a clean consumer project. MCP and CLI are not shipped.
- Automated evidence does not establish human review, customer adoption or market validation.

## Deployment and rights

- Latest production acceptance: main SHA `cae34a3`; online acceptance Run `47066020301` passed with 43 routes plus canonical, sitemap, robots and frame-policy checks.
- Production target: https://blueprint-atlas.yqhgry.workers.dev
- Root licence remains All Rights Reserved. No external reuse, commercial/client delivery, redistribution or resale rights are granted. No paid source downloads or commercial-use claims.
- No real-user conversion, revenue, buyer demand or field-proven evidence is established.

## Competitor and design direction

- VibeFather: task-led discovery → live preview → prompt/design system → agent handoff → source package → explicit rights.
- Framer Marketplace: strong visual previews, familiar categories and clear sorting.
- Relume: connected brief → sitemap → wireframe → design sequence.
- Atlas differentiates through reproducible implementation, inspectable evidence, operational guidance and precise rights boundaries.
- Homepage first-screen direction: deep technical navy, blue/cyan accents, real demo previews and outcome-led copy. Keep readable light editorial surfaces for catalogue and long-form content; each blueprint may have its own art direction.
- Never copy competitor code, protected copy, prompts, assets or exact visual compositions.

## CI and delivery discipline

- Keep one full CI verify job. Recent full runs are typically 60–90 seconds; measured waste came from repeated pushes/cancelled runs, not runner queue saturation.
- The job combines syntax, tests, build, route smoke, package/checksum verification, clean Skill install, Registry install, Wrangler dry-run and Chromium acceptance to reuse one checkout/install/build.
- Concurrency uses cancel-in-progress: obsolete heads should be cancelled. Runs #199–#201 were cancelled because several tiny documentation commits landed within seconds; Run #202 passed on the final HEAD. This is expected cancellation behaviour, not a workflow defect.
- Finish one coherent slice (UI, copy, responsive states, tests, evidence and docs), then create one atomic commit/PR update. Do not push each document separately.
- Let PR synchronization trigger CI. Do not manually dispatch while an exact-head run exists. Inspect one completed exact-head run; inspect logs only for failed steps.
- Do not split into a matrix or add overlapping workflows without measured evidence. Do not weaken browser acceptance.
- Keep production smoke separate from PR CI and bind it to the deployed source SHA.

## Active homepage improvement batch

- Current main baseline: 8c8b3f067702f4a1833805f592c44e54126bc5d7 (homepage refresh commit, exact-head CI and online acceptance succeeded).
- Branch: feat/homepage-first-screen-v2, based on that exact main SHA.
- Scope: stronger first-screen promise, technical visual system, real-demo CTA, responsive treatment and automated design assertions.
- This branch is not accepted or deployed until exact-head CI, merge and production SHA/HTTP smoke all pass.

## Next roadmap

1. Complete the homepage first-screen refresh and make all evidence counts test-backed.
2. Audit all eight runnable detail pages for outcome, live demo, stack, prerequisites, included files, quick start, evidence, limitations and rights.
3. Improve visual proof only with real captures; keep concept artwork clearly labelled.
4. Stabilise the versioned Package Schema, then design read-only MCP search/detail. Delay CLI/source-writing until provenance and rights gates are enforceable.
5. Resolve asset/dependency provenance and licensing; validate a paid one-off use case before accounts or subscriptions.
6. After merge, verify exact Cloudflare deployment SHA and run production HTTP smoke across generated routes.

## Handoff rule

Update this file, root `CONTINUITY-NEXT.md`, `PROGRESS-2026-12-03.md`, `docs/ROADMAP.md` and `docs/DELIVERY-EFFICIENCY.md` after each substantial batch. Preserve historical evidence and exact SHAs/run URLs. Never mark a step complete without its evidence.

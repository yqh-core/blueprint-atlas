# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-03  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.

## Current authority

- Default branch: `main`; current baseline `92d00968ebc090939938361170a8d58b15bcfcef`.
- Latest completed product vertical slice: PR #26, Aster Studio Creative Portfolio, merged as `ada83cf708832070f88575599521d21679c5e711`.
- Initial homepage refresh: PR #27 merged at `8c8b3f0`; main CI Run `47062494943` passed.
- Production target: https://blueprint-atlas.yqhgry.workers.dev
- Hosting: Cloudflare Worker with root `worker.js`, `ASSETS` binding and generated `dist/` output; not a Pages project.
- Production online acceptance Run `47062495116` passed on main SHA `8c8b3f0`.
- PR #28 homepage first-screen v2 merged at `cae34a3`; exact-head CI `47065760994`, main CI `47066020309` and production online acceptance `47066020301` passed.
- PR #29 mobile detail-page actions merged at `92d00968`; exact-head CI `47066798527`, main CI `47067084744` and production online acceptance `47067085470` passed.
- Runnable detail pages now expose a fixed, safe-area-aware mobile Open demo + Quick start bar; concept pages do not show runnable actions.

## Product state

- 12 catalogue entries: **8 runnable packages** and **4 concept briefs**.
- Runnable packages: JSON Workbench; Developer Tool Launch Kit (Hookscope); Micro-SaaS Marketing Kit (SignalDesk); Service & Agency Lead Generation Kit (Northline Studio); Commerce Storefront (FORMA Objects); Operations Dashboard (Northstar Ops); Appointment Booking (Stillpoint Studio); Creative Portfolio (Aster Studio).
- Homepage: searchable catalogue; relevance/featured/A–Z/newest sorting; Type, Use case, Audience, Style and Interaction facets; AND tag matching; evidence filters; local brief builder; Agent Skill onboarding.
- Eight runnable packages have dedicated Chromium acceptance. Full-site Chromium acceptance covers search, filters, card/detail activation, keyboard shortcuts, brief generation, mobile navigation and semantic naming.
- Generated detail pages, Markdown catalogue routes, `llms.txt`, `llms-full.txt`, manifests, ZIP packages and shadcn Registry output are built and validated by CI.
- Agent Skill is shipped and installed from the exact checkout into a clean consumer project. MCP and CLI are not shipped.
- Automated evidence does not establish human review, customer adoption or market validation.

## Deployment and rights

- Latest production acceptance: main SHA `92d00968`; online acceptance Run `47067085470` passed with 43 routes plus canonical, sitemap, robots and frame-policy checks.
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

## Completed homepage and detail-page improvements

- PR #28: outcome-led homepage promise, technical navy/cyan visual system, direct live-demo CTA, responsive header/preview treatment and automated design assertions. Merged at cae34a3; production acceptance passed.
- PR #29: safe-area-aware mobile Open demo + Quick start action bar on runnable detail pages; concept pages remain without runnable actions. Merged at 92d00968; production acceptance passed.

## Next roadmap

1. Complete the asset/font/dependency authorship and provenance audit for all 8 runnable packages.
2. Obtain owner decisions and qualified legal review for the proposed Personal, Single Commercial Project, Client Delivery and Agency permissions. Keep All Rights Reserved until approved.
3. Publish a versioned licence and GitHub Release ZIP only after rights are explicit and the package/checksum/export tests pass. Do not add a download CTA before that gate.
4. Keep the Agent Skill as the first shipped agent interface; defer MCP until the package API and rights model are stable, and defer CLI/source-writing until overwrite and entitlement controls exist.
5. After the release gate, extend real browser-capture coverage and refine the detail-page copy against the intended buyer tasks.
6. Do not add accounts, subscriptions or payment complexity before a paid one-off package/license can be explained and fulfilled reliably.

## Handoff rule

Update this file, root `CONTINUITY-NEXT.md`, `PROGRESS-2026-12-03.md`, `docs/ROADMAP.md` and `docs/DELIVERY-EFFICIENCY.md` after each substantial batch. Preserve historical evidence and exact SHAs/run URLs. Never mark a step complete without its evidence.

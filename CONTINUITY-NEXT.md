# Blueprint Atlas — next-session entry point

Authoritative repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only. Read [docs/CONTINUITY-NEXT.md](docs/CONTINUITY-NEXT.md) before making changes.

## Current baseline — 2026-12-03

- PR #31 merged at `6a644a1775a9d60e39d761d1f95a2205322152a5` (CI Run #217: `47080565368`). PR #32 merged at `00ad221ddfeade2809a8bd25431c64fc303018d5` (CI Run #219: `47081092500`). PR #33 merged at `7ef4a32b1fe94c88eead5f1857e327875d5c7c2d` (CI Run #224: `47082829333`, exact tested head `4015b6c`).
- Main CI Run #216 (`47068343047`) passed on `e5caa313`; PR #31 exact-head CI Run #217 (`47080565368`) and PR #32 exact-head CI Run #219 (`47081092500`) both passed before merge.
- Latest previously verified deployed product code: `92d00968ebc090939938361170a8d58b15bcfcef`. PR #33 changes the homepage build-pack experience and must be confirmed on the Cloudflare Worker before claiming the feature is live.
- Production: https://blueprint-atlas.yqhgry.workers.dev. Latest recorded online acceptance for deployed code: Run `47067085470`, 43 routes plus canonical, sitemap, robots and frame-policy checks.
- Catalogue: 12 entries — 8 runnable packages and 4 concept briefs. Agent Skill is shipped. MCP and standalone CLI are not.
- Homepage first-screen v2 and mobile detail-page actions were previously deployed. PR #33 adds the five-artifact build-pack builder to the homepage; deployment/online acceptance for this new commit is still unverified.

## Current product and commercial boundaries

- Discovery: relevance search, sorting, Type / Use case / Audience / Style / Interaction facets, evidence filters and local brief builder.
- Product detail: live demo, audience/outcome, stack/runtime, package contents, prompt, quick start, automated evidence, limitations and rights.
- Source ZIP, SHA-256 and Registry install are CI-validated prototypes; no public Release asset or download CTA is live.
- Root LICENSE remains All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale rights are granted.
- No verified real-user adoption, conversion or revenue evidence exists. Do not invent these claims.

## Competitor-led product direction

Read [Competitive gap and execution plan](docs/COMPETITIVE-GAP-AND-EXECUTION-PLAN.md). VibeFather's strength is the end-to-end path: discovery taxonomy → compelling live preview → prompt/design/source → agent handoff → explicit commercial rights. Framer demonstrates strong template-detail merchandising and single-project licence clarity. Relume demonstrates a connected brief → sitemap → wireframe → style-guide workflow.

Atlas should compete on usable, tested and inspectable packages—not inflated catalogue counts. Preserve a strong technical navy/cyan first-screen identity while allowing individual kits to have distinct art direction. Never copy competitor code, assets, prompts, protected copy or exact compositions.

## Next development sequence

1. Audit authorship and provenance for all eight runnable packages: original code, fonts, icons, images, libraries, licences, notices and source attribution.
2. Improve the four newest package detail journeys and ensure all eight pages answer the same buyer questions with concise, technically precise instructions.
3. Expand homepage proof coverage so the full eight-kit portfolio is discoverable without weakening the first-screen hierarchy or using synthetic screenshots.
4. Evaluate the next genuinely useful runnable package from a buyer-task gap (not another thin concept). Prefer a distinctive interactive/visual experience only when the complete demo, source, docs and tests can ship together.
5. Obtain explicit owner decisions and qualified legal review before changing rights, publishing Release assets or enabling downloads.
6. Consider read-only MCP only after the versioned package API and rights model are stable. Defer CLI/source-writing, accounts, subscriptions and checkout until actual usage or paid-pilot evidence supports them.

## Delivery discipline

- One complete vertical slice per branch/PR: research, UI, copy, responsive states, automated tests, evidence and docs.
- Freeze the branch before opening the PR; push the finished batch once.
- Let PR synchronization start CI. Do not manually dispatch a duplicate run.
- Keep one verify job while full CI remains around 60–90 seconds. Do not add a matrix just to appear parallel; measure wall time and runner minutes first.
- Check one exact-head run after its expected duration; inspect logs only for failed steps.
- Merge only after exact-head green CI. For product changes, verify deployed SHA and online smoke before claiming production release.
- Update this file, docs continuity, roadmap, progress and decision records in the same coherent batch. Preserve exact SHAs and run IDs.

## Immediate entry point

Start with the competitive gap plan and the eight-package provenance audit. Do not restart homepage redesign or repeat completed mobile-action work. Do not broaden scope beyond Blueprint Atlas.

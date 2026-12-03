# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-03  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.

## Current authority

- Default branch: `main`; PR #31 merged at `6a644a1775a9d60e39d761d1f95a2205322152a5` (exact-head CI Run #217: `47080565368`). PR #32 merged at `00ad221ddfeade2809a8bd25431c64fc303018d5` (exact-head CI Run #219: `47081092500`). PR #33 merged at `7ef4a32b1fe94c88eead5f1857e327875d5c7c2d` (exact-head CI Run #224: `47082829333`, tested head `4015b6c`).
- Main CI Run #216 / ID `47068343047` passed on `e5caa313`. PR #31 Run #217 and PR #32 Run #219 both passed all required checks on their exact heads before merge.
- Latest previously verified deployed product code: `92d00968ebc090939938361170a8d58b15bcfcef`. PR #33 changes homepage assets and code; deployment and online acceptance for this commit are not yet verified.
- Production: https://blueprint-atlas.yqhgry.workers.dev (Cloudflare Worker, root `worker.js`, `ASSETS` binding and generated `dist/`; not Cloudflare Pages).
- Latest recorded production online acceptance for deployed code: Run `47067085470`, 43 routes plus canonical, sitemap, robots and frame-policy checks passed.
- Latest completed product slices: PR #28 homepage first-screen v2; PR #29 mobile detail-page actions. Both merged and deployed.
- Catalogue: 12 entries — 8 runnable packages and 4 concept briefs.

## Product state

- Eight runnable packages: JSON Workbench; Developer Tool Launch Kit (Hookscope); Micro-SaaS Marketing Kit (SignalDesk); Service & Agency Lead Generation Kit (Northline Studio); Commerce Storefront (FORMA Objects); Operations Dashboard (Northstar Ops); Appointment Booking (Stillpoint Studio); Creative Portfolio (Aster Studio).
- Homepage: outcome-led hero, technical navy/cyan visual system, four real browser-captured previews, live-demo CTA, relevance search, sorting, Type / Use case / Audience / Style / Interaction facets, evidence filters, local brief builder and Agent Skill onboarding.
- Product detail pages: crawlable routes, embedded runnable demo, audience/outcome, conversion path, features, page map, stack/runtime, package contents, prompt, quick start, evidence, limitations, rights and related recommendations.
- Runnable detail pages have a safe-area-aware mobile Open demo + Quick start bar; concept pages do not show runnable actions.\n- Homepage Build Pack Builder now generates five editable local Markdown artifacts: project brief, type-specific sitemap/page plan, style-specific design-system direction, agent build prompt and QA/release checklist. Users can switch sections, preserve edits, copy one/all and download a single Markdown pack. No account, backend, AI call or external API is involved.
- All eight runnable packages have dedicated Chromium acceptance suites. Full-site browser acceptance covers search, filters, keyboard shortcuts, cards/details, deep links, brief generation, mobile navigation and responsive overflow.
- Agent Skill is shipped and CI-validated from the exact checkout in a clean consumer project. MCP and standalone CLI are not shipped.
- Versioned ZIP, SHA-256 verification and Registry install are CI-validated prototypes; no public Release asset or download CTA is live.

## Competitive position

VibeFather's product loop is discovery taxonomy → live demo → prompt/DESIGN.md/source → agent handoff → explicit rights. Framer provides strong preview/detail merchandising, creator/support context and a clear one-project licence. Relume packages brief → sitemap → wireframe → style guide as a connected recurring workflow.

Atlas should differentiate with complete, runnable, inspectable packages; reproducible automated evidence; clear runtime/integration boundaries; and honest rights. Current site has eight runnable kits, not a catalogue at VibeFather scale. Do not claim scale, user demand or commercial outcomes that are not evidenced. Detailed benchmark and execution sequence: [COMPETITIVE-GAP-AND-EXECUTION-PLAN.md](COMPETITIVE-GAP-AND-EXECUTION-PLAN.md).

## Deployment and rights

- Latest recorded deployed product SHA: `92d00968`; online acceptance Run `47067085470` passed.
- PR #32 adds `scripts/validate-catalog-quality.mjs` to `npm run check` and syntax validation. It enforces required buyer, demo, package, tutorial, technical-boundary, evidence and rights fields for eight runnable catalogue entries, and prevents concept entries from advertising runnable demos/source packages.\n- PR #33 adds five Node tests for build-pack generation and extends real-site Chromium acceptance to cover all artifact tabs, edits persisting across tabs, copy-one/copy-all, Markdown download contents and mobile overflow. CI Run #224 passed the full suite. No new workflow/job/matrix was added.
- Root LICENSE remains All Rights Reserved. No external reuse, commercial deployment, client delivery, redistribution or resale rights are granted.
- No public release asset, download CTA, checkout, paid entitlement or verified real-user revenue exists.
- Do not change LICENSE or enable downloads until authorship/asset provenance is audited, the rights owner approves exact permissions and qualified legal review is complete.

## CI and delivery discipline

- Current CI is one Ubuntu 24.04 `verify` job combining syntax/tests/build/HTTP smoke, package ZIP/checksum, clean Skill install, Registry consumer install, Wrangler dry-run and Chromium acceptance for all eight packages plus the site.
- Current measured runtime is about 60–90 seconds. History shows waste came mainly from repeated pushes and duplicate runs, not runner queue saturation.
- Concurrency cancels obsolete heads. This is expected; avoid pushing partial documentation commits while a full run is active.
- Keep one job for now; a matrix would add runner startup and artifact coordination without demonstrated wall-clock benefit.
- Finish one coherent slice, freeze it, push once, open/update one PR and let the automatic synchronize run validate the final head.
- Never manually dispatch while an automatic run exists for the same head. Inspect one exact-head result; inspect logs only on failure.
- Keep production online smoke separate and tie it to the deployed source SHA. Green main CI does not prove deployment.
- Never weaken browser acceptance to shorten CI. If future timing data proves a bottleneck, split only after comparing total wall-clock time and runner minutes.

## Next roadmap

1. Verify/deploy PR #33 on the Cloudflare Worker and run online smoke against the exact deployed SHA. The repository workflow verified so far is CI only; do not claim production deployment from a green PR run.\n2. Eight-package provenance audit: authorship, font/icon/image origin, dependencies, licence notices, copied assets and third-party obligations.
3. Detail-page quality pass: buyer outcome, live demo, capabilities, prerequisites, setup, package files, technical boundaries, troubleshooting, evidence, rights and contextual next action across all eight kits.
4. Homepage proof/discovery refinement: expose all eight runnable kits and their different visual directions without overcrowding the hero or inventing proof.
5. Choose the next runnable package from a real buyer-task gap; ship its demo, source, docs, manifest, registry entry, catalogue integration and Chromium suite as one vertical slice.
6. Approve actual licence terms and provenance before public ZIP release or commercial claims.
7. Evaluate read-only MCP after the package API and rights contract are stable; defer source-writing CLI and payment infrastructure until justified.

## Current in-flight batch

- Branch: `feat/workflow-first-discovery-v2`.
- Scope: add four outcome-led direct-entry cards for Commerce, Operations, Booking and Portfolio before the full catalogue controls; preserve the four actual screenshot previews in the hero.
- Browser acceptance asserts the exact detail routes and task labels; existing responsive overflow and semantic checks remain active.
- Status: implementation and documentation prepared; PR/CI/deployment evidence pending. Do not report as shipped until exact-head CI and production acceptance are verified.

## Handoff rule

Update root `CONTINUITY-NEXT.md`, this file, `docs/ROADMAP.md`, `docs/PROGRESS.md` (or the dated progress log), and relevant decision/benchmark docs after each substantial batch. Preserve exact SHAs, run IDs and deployment evidence. Never mark work complete without evidence.

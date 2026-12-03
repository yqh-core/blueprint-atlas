# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-03  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.

## Current authority

- Default branch: `main`; latest verified product release is `a32d35e0c90cb94347e7ee7f560f48f31641d489` (PR #45). PR #46 added test-only coverage for the eight preview assets; it did not change product assets.
- PR #35 head `2120379f71e21a0a0d4796a2dee381a238cf9b96` passed exact-head CI Run `47089095418`; squash merge `4479699`. PR #36 head `85b27dd96f1d97e1c03e40b4ff7d79020403410b` passed exact-head CI Run `47102743691`; squash merge `b7eb906` (test/evidence only).
- Post-merge main CI Run `47101362567` passed on the merge SHA. Production online acceptance Run `47101362525` also passed against the same merge SHA.
- Production: https://blueprint-atlas.yqhgry.workers.dev (Cloudflare Worker, root `worker.js`, `ASSETS` binding and generated `dist/`; not Cloudflare Pages).
- Latest deployed product source verified by production online smoke: `a32d35e0c90cb94347e7ee7f560f48f31641d489`.
- The online acceptance workflow validates production routes, canonical URLs, sitemap, robots and same-origin demo framing.
- Catalogue: 12 entries — 8 runnable packages and 4 concept briefs.

## Product state

- Eight runnable packages: JSON Workbench; Developer Tool Launch Kit (Hookscope); Micro-SaaS Marketing Kit (SignalDesk); Service & Agency Lead Generation Kit (Northline Studio); Commerce Storefront (FORMA Objects); Operations Dashboard (Northstar Ops); Appointment Booking (Stillpoint Studio); Creative Portfolio (Aster Studio).
- Homepage: outcome-led technical navy/cyan hero, four real browser-captured hero previews, plus four outcome-led direct-entry cards for Commerce, Operations, Booking and Portfolio. All eight runnable kits now have an obvious homepage discovery path. PR #36 generated clean initial-state desktop/mobile screenshots for the four newer kits (artifact `15716516484`, Run `47102743691`); these are CI artifacts, not yet public preview assets. Search, sorting, grouped Type / Use case / Audience / Style / Interaction facets, evidence filters, local Build Pack Builder and Agent Skill onboarding remain available.
- Product detail pages: crawlable routes, embedded runnable demo, audience/outcome, conversion path, features, page map, stack/runtime, package contents, prompt, quick start, evidence, limitations, rights and related recommendations.
- Runnable detail pages have a safe-area-aware mobile Open demo + Quick start bar; concept pages do not show runnable actions.\n- Homepage Build Pack Builder now generates five editable local Markdown artifacts: project brief, type-specific sitemap/page plan, style-specific design-system direction, agent build prompt and QA/release checklist. Users can switch sections, preserve edits, copy one/all and download a single Markdown pack. No account, backend, AI call or external API is involved.
- All eight runnable packages have dedicated Chromium acceptance suites. Full-site browser acceptance covers search, filters, keyboard shortcuts, cards/details, deep links, brief generation, mobile navigation and responsive overflow.
- Agent Skill is shipped and CI-validated from the exact checkout in a clean consumer project. MCP and standalone CLI are not shipped.
- Versioned ZIP, SHA-256 verification and Registry install are CI-validated prototypes; no public Release asset or download CTA is live.

## Competitive position

VibeFather's product loop is discovery taxonomy → live demo → prompt/DESIGN.md/source → agent handoff → explicit rights. Framer provides strong preview/detail merchandising, creator/support context and a clear one-project licence. Relume packages brief → sitemap → wireframe → style guide as a connected recurring workflow.

Atlas should differentiate with complete, runnable, inspectable packages; reproducible automated evidence; clear runtime/integration boundaries; and honest rights. Current site has eight runnable kits, not a catalogue at VibeFather scale. Do not claim scale, user demand or commercial outcomes that are not evidenced. Detailed benchmark and execution sequence: [COMPETITIVE-GAP-AND-EXECUTION-PLAN.md](COMPETITIVE-GAP-AND-EXECUTION-PLAN.md).

## Deployment and rights

- Latest deployed product SHA: `a32d35e0c90cb94347e7ee7f560f48f31641d489`; PR #45 exact-head CI Run `47113659915` and production online acceptance Run `47114062885` passed. PR #46 exact-head CI Run `47115122616`, main CI Run `47115561477` and production online smoke Run `47115561431` passed.
- PR #45 integrates eight optimized WebP browser captures into homepage task cards, catalogue/dialog previews and all four generated product detail pages, selecting mobile captures on narrow viewports. PR #46 verifies all eight public image URLs return HTTP 200, `image/webp` and non-empty bytes. No fake ratings, popularity claims or inflated product count is introduced.
- Root LICENSE remains All Rights Reserved. No external reuse, commercial deployment, client delivery, redistribution or resale rights are granted.
- No public release asset, download CTA, checkout, paid entitlement or verified real-user revenue exists.
- Do not change LICENSE or enable downloads until authorship/asset provenance is audited, the rights owner approves exact permissions and qualified legal review is complete.

## CI and delivery discipline

- Current CI is one Ubuntu 24.04 `verify` job combining syntax/tests/build/HTTP smoke, package ZIP/checksum, clean Skill install, Registry consumer install, Wrangler dry-run and Chromium acceptance for all eight packages plus the site.
- PR #35 exact-head CI completed in 117 seconds (10:44:42–10:46:39 UTC); post-merge main CI completed in approximately 75 seconds. The online smoke completed in approximately 66 seconds. This is not evidence of a persistent runner queue bottleneck.
- Recent history on the structured Build Pack branch included three failed/superseded attempts and one cancelled attempt before the final green run. This confirms that repeated partial pushes create avoidable CI churn.
- Keep one job for now; a matrix would add runner startup and artifact coordination without demonstrated wall-clock benefit.
- Finish one coherent slice, freeze scope, run local/static checks where available, push one consolidated implementation commit, open/update one PR and let the automatic synchronize run validate the final head.
- Never manually dispatch while an automatic run exists for the same head. Inspect one exact-head result; inspect logs only on failure.
- Keep production online smoke separate and tie it to the deployed source SHA. Green main CI does not prove deployment.
- Never weaken browser acceptance to shorten CI. If future timing data proves a bottleneck, split only after comparing total wall-clock time and runner minutes.

## Next roadmap

1. Complete the buyer-oriented detail-page copy and onboarding pass across all eight runnable kits. Lead with buyer task and outcome; then live demo, deliverables, prerequisites, guided first run, precise technical boundaries, evidence and rights.
2. Audit provenance for every package source file, font, icon, image, dependency and embedded asset. Keep All Rights Reserved and public downloads disabled until owner-approved rights and qualified legal review.
3. Select the next runnable product from a documented buyer-task gap. Interactive explainer / product configurator is a candidate; validate a repeatable core interaction before adding dependencies or heavy 3D.
4. Improve cross-product comparison and decision support only where it helps buyers choose between runnable kits; do not add empty taxonomy or thin SEO pages.
5. Evaluate read-only MCP only after package API and rights contracts are stable; defer source-writing CLI and payment infrastructure until justified.

## Handoff rule

Update root `CONTINUITY-NEXT.md`, this file, `docs/ROADMAP.md`, `docs/PROGRESS.md` (or the dated progress log), and relevant decision/benchmark docs after each substantial batch. Preserve exact SHAs, run IDs and deployment evidence. Never mark work complete without evidence.


## Preview integration handoff — 2026-12-03 evening

- Current main HEAD at handoff: `6ab55366f1591bde983650410358ba32744888f4` (documentation-only; latest deployed product source remains `4479699`).
- The clean initial-state preview captures from CI Run `47102743691`, artifact `15716516484`, were recovered and visually inspected for Commerce, Operations, Booking and Portfolio. They show the actual runnable interfaces and preserve each kit's distinct art direction.
- The artifact is temporary and expires 2026-12-17. Preserve the four desktop captures as optimized, versioned static assets before expiry; do not hotlink the Actions artifact or use simulated CSS previews as a substitute.
- GitHub Issue #37 tracks the complete integration, responsive presentation, accessibility and browser acceptance: https://github.com/yqh-core/blueprint-atlas/issues/37.
- No product-code or production deployment change is claimed in this evidence-review step.


## Preview asset pipeline PR — 2026-12-03

- PR #38 adds a manual-only workflow to promote clean desktop/mobile captures from a successful CI artifact into optimized WebP assets; it does not deploy or bypass full PR CI.
- Source run is 47102743691; artifact 15716516484 expires 2026-12-17.
- The workflow verifies the selected run conclusion, downloads the named artifact, requires exactly one copy of each of eight expected captures, writes dimensions/byte sizes/source run ID into a manifest, and pushes a dedicated branch for normal PR review.
- After PR #38 merges, dispatch the promotion workflow with source_run_id=47102743691, open the generated asset PR, then complete Issue #37 by integrating previews and adding browser acceptance.
- No homepage or production code is changed in PR #38.

## Preview integration status — 2026-12-03

- Main commits: PR #38 pipeline `72993bd889caf4f1e051f122e7b7d1ae0e90b2b0`; PR #39 workflow transition `c304140ab1a561f7788d865a68cc2604959fe582`; PR #40 real screenshot assets `79da73c178c9024179b613c7c164704e000ab085`; PR #41 least-privilege workflow boundary `61ef50998f4c05b61c34f6350d93c8b2c99c5d28`.
- Eight optimized WebP assets and manifest are committed under `assets/previews/` (244,738 bytes total).
- PR #42 integrates the real screenshots into homepage task cards, catalogue/dialog previews and generated detail pages; it selects mobile captures on narrow viewports and tests all four detail previews.
- PR #42 passed exact-head CI Run `47112021122` on `250e0cab3634abf61b4dc898ef3f3d1725492576`; a final commit is adding the detail-page image checks and making the promotion utility manual-only, so its exact-head CI must pass again before merge.
- Asset-only main commit `79da73c` did not pass online deployed-SHA acceptance: the endpoint still reported `BUILD-INFO.txt` source `c304140`. Treat assets as committed but not yet production-verified.
- Next: merge PR #42 only after exact-head green CI; verify Cloudflare build SHA and all eight public asset URLs; close Issue #37 only after live homepage/detail acceptance. Then perform the buyer-oriented eight-kit detail copy pass and provenance/licence audit. No commercial-use promise or payment UI until rights are approved.

## Live preview asset route verification — 2026-12-03

- PR #45 merged as `a32d35e0c90cb94347e7ee7f560f48f31641d489`; exact-head CI Run `47113659915` passed and deployed online smoke Run `47114062885` confirmed that exact SHA, 43 existing routes and SEO/security policy.
- Follow-up Issue #37 remains open for one narrow acceptance gap: the current online smoke checked the deployed SHA and page routes but did not yet assert the eight WebP asset URLs themselves. PR #46 adds byte-level checks for desktop/mobile previews in both local HTTP smoke and production online smoke.
- Close Issue #37 only after PR #46 exact-head CI and deployed smoke verify all eight image routes return HTTP 200, `image/webp` and non-empty bytes.

## Preview integration completed — 2026-12-03

- Product release PR #45 merged at `a32d35e0c90cb94347e7ee7f560f48f31641d489`. Homepage task cards, catalogue/dialog and all four generated product detail pages now use actual responsive browser captures for Commerce, Operations, Booking and Portfolio.
- Exact-head PR CI Run `47113659915` passed; main CI Run `47114062956` passed; production deployment smoke Run `47114062885` confirmed deployed `BUILD-INFO.txt` source `a32d35e0c90cb94347e7ee7f560f48f31641d489` and the existing 43 route/SEO/security checks.
- PR #46 added byte-level checks for all eight WebP asset URLs. Its exact-head CI Run `47115122616` and main CI Run `47115561477` passed. Production online smoke Run `47115561431` passed **51 routes**, including all eight desktop/mobile WebP URLs returning HTTP 200, `image/webp` and non-empty bytes; production build source remains the verified product release SHA `a32d35e`.
- Issue #37 is closed. Eight optimized WebP assets and their provenance manifest remain versioned in `assets/previews/` (244,738 bytes total).
- Preview promotion workflow is manual-only; do not run it for routine code changes.
- Next planned slice: improve buyer-oriented information architecture and onboarding across the eight runnable detail pages, then audit package/source/font/icon/image/dependency provenance and rights. Keep All Rights Reserved until licensing rights are approved; no commercial-use promise, payment UI, account system or agent source-writing distribution before that gate.


## Authoritative baseline refresh — 2026-12-03 late session

- PR #45 (`a32d35e0c90cb94347e7ee7f560f48f31641d489`) is the latest verified product-code release. Exact-head CI Run `47113659915` passed; production acceptance Run `47114062885` verified the deployed source SHA, 43 routes and SEO/security checks.
- PR #46 is test/acceptance hardening: exact-head CI Run `47115122616`, main CI Run `47115561477` and production online smoke Run `47115561431` passed. The production smoke covered 51 routes and verified all eight desktop/mobile WebP preview URLs as non-empty `image/webp` responses.
- Issue #37 is closed. The eight real preview assets and provenance manifest are integrated; do not repeat the preview promotion task.
- Product baseline remains 12 catalogue entries: 8 runnable packages and 4 concept briefs. All eight runnable packages have dedicated Chromium acceptance suites; the homepage, catalogue/dialog and four newer product details use real responsive captures.
- The next product batch is the eight-kit buyer-oriented detail copy/onboarding pass, followed by a full source/asset/dependency provenance audit. Rights remain All Rights Reserved; no external-use licence, public download, paid entitlement, checkout or revenue claim is active.
- CI policy remains one verify job. Finish one complete user-facing vertical slice, make one consolidated branch update, let the exact-head PR run validate it once, and inspect logs only on failure. Do not add a matrix or duplicate manual run without measured evidence.

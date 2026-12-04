

## Authoritative current baseline — 2026-12-04

- Repository: `yqh-core/blueprint-atlas`; scope: Blueprint Atlas only.
- Latest merged product release: PR #52, merge commit `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Exact-head full CI: Run #272, `47150327668`, passed on `880677e44edda33064447e373e05202a4f117b16`.
- Production online acceptance: Run #21, `47150770441`, passed against the exact deployed source SHA `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Online smoke verified 54 routes plus canonical URLs, sitemap, robots policy, same-origin demo framing and the buyer-fit / production-handoff sections on all eight runnable detail pages.
- Catalogue remains 12 entries: eight runnable packages and four concept briefs. Comparison workspace is live and CSP-safe. All eight runnable detail pages now have product-specific buyer fit/non-fit, demo walkthrough, prerequisites, technical boundaries, and production integration handoff guidance.
- The existing third-party asset audit currently enforces zero undeclared runtime dependencies, no remote runtime asset/API calls and explicit All Rights Reserved notices. It is not yet a complete per-file authorship, font, icon, image, dependency licence and provenance ledger; that is the next work batch.
- Root and package rights remain All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale permission is granted. No sales, revenue or user adoption claims are made.
- Next: complete the full source and third-party asset provenance audit, then implement the FORMA Product Configurator as the ninth runnable package. Do not start Interactive Explainer until the Configurator passes its full release gate.
# Blueprint Atlas — next-session entry point

Authoritative repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only. Read [docs/CONTINUITY-NEXT.md](docs/CONTINUITY-NEXT.md) before making changes.

## Historical baseline — 2026-12-03 (superseded by the current release below)

- Latest product-code commit and deployed source: `4479699b63dc812c311dbe08add862adbc531009` (PR #35). PR #36 is a test/evidence-only merge at `b7eb906af01cdfc022837f7a5d72610386866c40`; production assets did not change.
- PR #35 exact-head CI Run `47089095418`, post-merge main CI Run `47101362567` and production online acceptance Run `47101362525` passed. PR #36 exact-head CI Run `47102743691` passed on `85b27dd96f1d97e1c03e40b4ff7d79020403410b`; it was merged with `[skip ci]` because the tested changes only affect browser screenshot capture.
- Production: https://blueprint-atlas.yqhgry.workers.dev. The deployed source revision is `4479699`; homepage routes, canonical URLs, sitemap, robots and same-origin demo framing passed online smoke.
- Catalogue: 12 entries — 8 runnable packages and 4 concept briefs. Agent Skill is shipped; MCP and standalone CLI are not.
- Homepage: four real browser-captured hero previews plus four task-oriented direct-entry cards. All eight runnable kits are discoverable. PR #36 generated clean initial-state desktop/mobile screenshot artifacts for Commerce, Operations, Booking and Portfolio; these are not yet persisted as public site assets.


## Current product and commercial boundaries

- Discovery: relevance search, sorting, Type / Use case / Audience / Style / Interaction facets, evidence filters, four outcome-led direct-entry cards and the five-artifact local Build Pack Builder.
- Product detail: live demo, audience/outcome, stack/runtime, package contents, prompt, quick start, automated evidence, limitations and rights.
- Source ZIP, SHA-256 and Registry install are CI-validated prototypes; no public Release asset or download CTA is live.
- Root LICENSE remains All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale rights are granted.
- No verified real-user adoption, conversion or revenue evidence exists. Do not invent these claims.

## Competitor-led product direction

Read [Competitive gap and execution plan](docs/COMPETITIVE-GAP-AND-EXECUTION-PLAN.md). VibeFather's strength is the end-to-end path: discovery taxonomy → compelling live preview → prompt/design/source → agent handoff → explicit commercial rights. Framer demonstrates strong template-detail merchandising and single-project licence clarity. Relume demonstrates a connected brief → sitemap → wireframe → style-guide workflow.

Atlas should compete on usable, tested and inspectable packages—not inflated catalogue counts. Preserve a strong technical navy/cyan first-screen identity while allowing individual kits to have distinct art direction. Never copy competitor code, assets, prompts, protected copy or exact compositions.

## Next development sequence

1. Audit authorship and provenance for all eight runnable packages: original code, fonts, icons, images, libraries, licences, notices and source attribution.
2. Integrate the four clean initial-state screenshots from PR #36 into the homepage task cards as optimized, versioned preview assets; add browser assertions for successful image loading and responsive crops.
3. Improve all eight detail journeys with concise buyer-outcome copy, prerequisites, guided first run, exact technical boundaries, troubleshooting and rights.
4. Evaluate the next genuinely useful runnable package from a buyer-task gap. Interactive explainer / product configurator is a candidate; ship only with original art direction, meaningful interaction, complete source, docs and tests.
5. Obtain explicit owner decisions and qualified legal review before changing rights, publishing Release assets or enabling downloads.
6. Consider read-only MCP only after the versioned package API and rights model are stable. Defer CLI/source-writing, accounts, subscriptions and checkout until actual usage or paid-pilot evidence supports them.

## Delivery discipline

- One complete vertical slice per branch/PR: research, UI, copy, responsive states, automated tests, evidence and docs.
- Freeze the branch before opening the PR; push the finished batch once.
- Let PR synchronization start CI. Do not manually dispatch a duplicate run.
- Keep one verify job. PR #35 exact-head CI took 117 seconds; PR #36 exact-head CI took 110 seconds; post-merge main CI took about 75 seconds. Recent repeated partial pushes caused avoidable failed/cancelled runs; do not add a matrix without measured bottleneck evidence.
- Check one exact-head run after its expected duration; inspect logs only for failed steps.
- Merge only after exact-head green CI. For product changes, verify deployed SHA and online smoke before claiming production release.
- Update this file, docs continuity, roadmap, progress and decision records in the same coherent batch. Preserve exact SHAs and run IDs.

## Immediate entry point

Start by integrating the four clean initial-state screenshot artifacts into homepage task cards, then complete the detail-page onboarding/copy pass. The homepage now exposes all eight runnable kits. Do not restart homepage redesign or repeat completed mobile-action work. Do not broaden scope beyond Blueprint Atlas.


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


## Current work override — 2026-12-03

Main baseline before the current feature branch: 7ea56f5e75ee6f18e65c2e421fe2f88e10fdbcc8. Real desktop/mobile previews for the four newer runnable packages are integrated; PR #46 production smoke verified all eight WebP assets. The deployed product source is a32d35e0c90cb94347e7ee7f560f48f31641d489.

Current branch feat/buyer-comparison-experience adds a canonical-data-backed /compare/ experience for the eight runnable packages. It compares buyer fit, stack, runtime, package contents, working capabilities, integration scope, boundaries, evidence and rights. The comparison is limited to two or three items and must not invent cost estimates or rankings.

After the comparison slice passes exact-head CI and is merged, continue with the eight detail-page buyer copy/onboarding pass, then provenance and third-party licence audit, then one differentiated Interactive Explainer or Product Configurator with real interaction and complete engineering delivery. Keep All Rights Reserved until explicit rights approval and qualified legal review.


## Source audit and next-product baseline — 2026-12-03

The eight runnable packages have been inspected for package dependencies, remote runtime assets, fonts, icons, images, sample endpoints and licence notices. Commerce Storefront's remote Google Fonts import was removed because the production CSP allows same-origin fonts only; it now uses local system fallbacks. Developer Tool Launch Kit's illustrative endpoint is now api.example.test. JSON Workbench explicitly declares an empty dependencies list. CI runs scripts/audit-third-party-assets.mjs.

All package and repository rights remain All Rights Reserved. No commercial-use, redistribution or client-delivery rights are granted.

Next high-value product recommendation: Product Configurator first, Interactive Explainer second. The configurator must have real option and compatibility logic, price and preview updates, configuration summary/export, mobile/keyboard support and complete source/docs/tests. Use CSS/SVG by default; introduce 3D only when it materially improves the task.


## Current state override — 2026-12-03

Main includes PR #49 at a4fd56a3ccb7601156d01374167dc96d457949e5. The buyer comparison workspace and source provenance audit are merged. The exact-head PR CI passed; main CI and online deployment acceptance are still running.

A post-merge CSP review found the initial comparison page's inline executable script would be blocked by the production script-src 'self' policy. Do not treat /compare/ as production-ready until PR fix/compare-csp-safe-script replaces it with a same-origin external script and Chromium verifies the page under CSP.

The next work remains: eight detail pages' buyer-first copy pass, then Product Configurator as the next high-value product. Keep All Rights Reserved and do not infer commercial rights from demo or source visibility.


## Active development handoff — Tracepath

Branch `feat/tracepath-interactive-explainer` adds the tenth runnable package and fourteenth catalogue entry. The package has five deterministic branches, SVG route highlighting, trace navigation, illustrative waterfall and versioned exports. Package docs, manifest, provenance, Node and Chromium tests are integrated. Complete CI validation and fix every failure before merge; then verify the exact deployed Worker SHA and new routes. All Rights Reserved remains active.


## Authoritative production baseline — 2026-12-04 (post-Tracepath)

- Repository: `yqh-core/blueprint-atlas`; scope remains Blueprint Atlas only.
- Latest production release: PR #57, merge/deploy SHA `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- Exact-head full CI Run `47234214805`: success. Production online acceptance Run `47234463346`: success, exact SHA verified across 68 routes, canonical URLs, sitemap, robots and same-origin frame policy.
- Catalogue: 14 entries — 10 runnable packages and 4 concept briefs. Tracepath is the tenth runnable package.
- Tracepath has five deterministic API request branches, scenario-driven SVG routing, inspectable trace navigation, illustrative waterfall and versioned JSON/text export. All scenario data is local and explicitly illustrative.
- Package source and asset inventory is recorded in `docs/ASSET-PROVENANCE.md` and `assets/provenance.json`. Publisher authorship attestation remains pending; this is not a legal opinion.
- Root and package rights remain All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale permission is granted.
- Next: finish buyer-first copy and tutorial refinement across the ten runnable product detail journeys; improve comparison decision evidence; then evaluate next high-value product category against real buyer evidence before implementation. Do not build payment or grant licences before rights and buyer demand are validated.


## 2026-12-04 — Package Schema and rights alignment

- Replaced the stale conceptual schema note with the actual canonical `schemas/package-manifest.schema.v1.json` v1.0.0 contract. Clarified catalogue projection versus portable package manifest, evidence vocabulary, provenance fields, rights semantics, ZIP/Registry/Agent Skill adapters and migration rules.
- Updated the rights matrix from eight to ten runnable packages, adding FORMA Modular Desk Configurator and Tracepath. All ten remain All Rights Reserved with `commercialLicense: not granted`.
- Updated Agent Skill and commercial strategy documentation: the Skill is shipped and CI-verified; MCP/CLI remain deferred until repeated real workflows justify them; payment remains blocked on approved rights and buyer evidence.
- Marked FORMA's ninth-package brief as released and production-verified.
- Next development focus: inspect and refine all ten buyer journeys and the comparison workspace against the now-complete package catalogue. Do not add another product or payment system until real buyer feedback and rights clearance justify it.

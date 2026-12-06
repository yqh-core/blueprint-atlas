# Domain decision — 2026-12-06

- Canonical production hostname selected: `https://blueprint.digdevbox.com`.
- Worker custom-domain binding is declared in `wrangler.jsonc` using Cloudflare Custom Domains; canonical URLs, sitemap, robots Sitemap directive and production/Preview smoke expectations are aligned to this hostname.
- The former `workers.dev` endpoint was intended to remain temporarily as a rollback/diagnostic endpoint, but the PR #92 production configuration omitted `workers_dev`; Cloudflare therefore disabled the alias, and the user observed error 1042 on 2026-12-06. The current repair batch explicitly sets `workers_dev: true`. Do not describe the rollback endpoint as restored until the merged production deployment serves the exact deployed SHA on both hostnames.
- DNS and certificate provisioning require the `digdevbox.com` zone to be active in the Cloudflare account and the hostname to have no conflicting CNAME. The user has confirmed both conditions and same-account Worker ownership on 2026-12-06.
- This document records the domain decision and release gates; the hostname is not considered live until DNS/TLS and exact-source production acceptance pass.

---

# Current authoritative handoff — 2026-12-06 commercial engineering batch

- Repository: `yqh-core/blueprint-atlas`; main baseline before this batch: `708443d97f1293946357b0e88f955be3ccb9f4e9`.
- Latest successful production online acceptance on that baseline: Run `47632732819`. There was no open PR when this batch began.
- PR #78 and PR #80 are merged. Main already contains D1 commerce persistence, account-scoped repository contracts, atomic refund/dispute/chargeback processing, immutable audit/download history/outbox/reconciliation, private R2 object-store adapters and safe source response primitives. Older Issue #79 text describing PR #80 as draft/stacked is stale.
- Current batch: provider-neutral payment webhook ingress and checkout identity binding. A pending order binds once to provider, account, test/live environment and checkout ID. Normalized events must match that identity. The ingress verifies exact raw-body signature proof, signed timestamp window, account and environment before normalization; maps by provider checkout rather than payload order ID; checks amount/currency against the immutable order; and persists SHA-256 plus normalized fields only.
- The ingress acknowledges verified metadata in `received` state. It does not settle or grant, call a provider API, or add a Worker route. The synthetic HMAC test adapter validates the contract only, not a real provider integration.
- The SQL migration is unapplied. No production D1/R2 binding, checkout endpoint, webhook route, account/login provider, payment processor, commercial licence or paid download is active.
- All 11 runnable packages remain All Rights Reserved. Issue #61 publisher attestation, exact-scope licence approval, seller identity/jurisdiction, payout/tax/consumer/privacy/support readiness remain external gates.

## Next sequence

1. Run one exact-head CI for this complete implementation/test/docs batch. Since no Worker runtime route or production binding changes, no remote Preview/production deployment is expected.
2. Link the PR to Issue #79 and refresh its stale checkpoint without closing the issue.
3. Select/implement a real provider adapter only after seller jurisdiction, account ownership and supported payment method decisions are documented.
4. Connect verified webhook events to existing atomic settlement after rights and seller gates pass.
5. Only then implement authenticated Worker streaming, customer order/licence/download pages and operational alerts.

Tests of a generic adapter boundary do not prove provider compatibility, production readiness, legal ownership, commercial permission, seller eligibility or customer demand.

---


> **Current branch handoff — 2026-12-04:** Main production baseline is 12 catalogue entries (8 runnable kits, 4 concept briefs). PR #53 asset/source audit is merged and production-verified: merge SHA 1dda0efd231b19e891f7e2a6f0915d3bd3c69825, exact-head CI Run 47152440336, online acceptance Run 47152991404 (54 routes). Current development branch feat/forma-modular-desk-configurator contains the ninth runnable package candidate, FORMA Modular Desk Configurator, and its catalogue, test, deployment-smoke and provenance integration. Candidate catalogue is 13 entries (9 runnable, 4 concepts). This branch is not yet merged or deployed; full CI, actual browser-capture previews and post-merge online smoke remain release gates. Rights remain All Rights Reserved; no external-use or commercial rights are granted.

# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-04  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.



## Current state override — 2026-12-04 (authoritative)

- Repository: `yqh-core/blueprint-atlas`; scope remains Blueprint Atlas only.
- PR #49 merged the buyer comparison workspace and the repeatable third-party asset audit. It compares the eight runnable packages from the canonical catalogue; it does not invent rankings, prices or integration-hour estimates.
- PR #50 merged as `a6ac96f97c0e564db8ffd3e508ae71e23e9437fb`; exact-head CI Run `47145212075` passed and production online acceptance Run `47146544533` passed for the comparison workspace and CSP-safe assets.
- PR #51 merged as `018d6d5294402c2aa467bd56a51425880271c850`; exact-head CI Run `47146881893` passed, recording the Product Configurator brief and current project baseline.
- PR #52 merged as `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`; exact-head CI Run `47150327668` passed. Production online acceptance Run `47150770441` confirmed the exact deployed SHA, 54 routes, buyer-fit and production-handoff sections, canonical URLs, sitemap, robots and same-origin demo framing.
- CI policy: full verification remains required on PRs; manual dispatch remains available. Duplicate full CI on main push remains removed.
- Catalogue baseline remains 12 entries: 8 runnable packages and 4 concept briefs. The eight packages are JSON Workbench, Hookscope, SignalDesk, Northline Studio, FORMA Objects Commerce Storefront, Northstar Operations Dashboard, Stillpoint Appointment Booking and Aster Creative Portfolio.
- All eight packages have dedicated browser acceptance. The comparison workspace, repeatable asset audit and buyer-first detail-page experience are merged and production-verified on the current SHA.
- Root licence remains All Rights Reserved. No commercial use, client delivery, redistribution, resale or external source reuse is granted. No public paid download, checkout or revenue evidence is claimed.
- Next work is the complete per-file source and third-party asset provenance audit. Product Configurator (ninth runnable package) follows; its acceptance baseline is `docs/PRODUCT-CONFIGURATOR-BRIEF.md`. Interactive Explainer follows only after the configurator is complete and quality-gated.
- The eight detail-page buyer-copy/onboarding pass is complete and online-verified; route existence alone was not treated as completion.

## Current authority

- Default branch: `main`; latest product-code commit and deployed source is `4479699b63dc812c311dbe08add862adbc531009` (PR #35). PR #36 test/evidence-only changes merged as `b7eb906af01cdfc022837f7a5d72610386866c40`; production assets did not change.
- PR #35 head `2120379f71e21a0a0d4796a2dee381a238cf9b96` passed exact-head CI Run `47089095418`; squash merge `4479699`. PR #36 head `85b27dd96f1d97e1c03e40b4ff7d79020403410b` passed exact-head CI Run `47102743691`; squash merge `b7eb906` (test/evidence only).
- Post-merge main CI Run `47101362567` passed on the merge SHA. Production online acceptance Run `47101362525` also passed against the same merge SHA.
- Production: https://blueprint-atlas.yqhgry.workers.dev (Cloudflare Worker, root `worker.js`, `ASSETS` binding and generated `dist/`; not Cloudflare Pages).
- Latest deployed product source verified by the online smoke workflow: `4479699b63dc812c311dbe08add862adbc531009`.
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

- Latest deployed product SHA: `4479699b63dc812c311dbe08add862adbc531009`; post-merge main CI Run `47101362567` and production online acceptance Run `47101362525` both passed.
- PR #35 adds four task-oriented homepage entry cards and exact-route Chromium assertions. It complements the four existing real browser-captured hero previews; no fake ratings, popularity claims or new product count is introduced.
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

1. Integrate the four clean initial-state screenshots from PR #36 as optimized, versioned homepage preview assets; assert image loading, responsive crops and meaningful alt text.
2. Run one detail-page copy/onboarding pass across all eight kits: lead with the buyer task, then demo, deliverables, prerequisites, guided first run, technical boundaries, evidence and rights.
3. Select the next runnable package from a documented buyer-task gap. Interactive explainer / product configurator is a candidate; validate scope and a repeatable interaction before adding dependencies or heavy 3D.
4. Complete package provenance and asset licence audit before any public ZIP release or commercial claim.
5. Evaluate read-only MCP only after the package API and rights contract are stable; defer source-writing CLI and payment infrastructure until justified.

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


## 2026-12-03 — Buyer comparison workspace in progress

- Current main before this batch: 7ea56f5e75ee6f18e65c2e421fe2f88e10fdbcc8; latest verified product deployment remains the a32d35e release with the eight preview assets.
- Feature branch: feat/buyer-comparison-experience.
- This batch adds a generated /compare/ route backed by the canonical catalogue. It compares only the eight runnable, source-linked, automated-verified kits; concepts cannot appear as runnable choices.
- Comparison dimensions: buyer fit, stack, runtime, deliverables, implemented capabilities, production integration work, functional boundaries, evidence and rights. Two or three packages may be selected.
- No unsupported integration-hour estimates, dollar costs, rankings, ratings or demand claims. Rights stay All Rights Reserved.
- One PR CI run should cover unit, build, HTTP and Chromium acceptance. After merge, verify deployed SHA, /compare/ and sitemap independently before calling it production-ready.
- Next sequence: eight-kit buyer-copy pass; package/source/font/icon/image/dependency provenance audit; then research and build one genuinely interactive high-value product (Interactive Explainer or Product Configurator). Do not add a static showcase page and call it a product.


## 2026-12-03 — Source audit and next-product research

- Eight runnable package manifests, licences and runtime HTML/CSS/JS were inspected. Root package-lock has no runtime dependencies; package demos are browser-native.
- Removed Commerce's remote Google Fonts import (blocked by production font-src 'self') and changed its font stack to local system fallbacks. Replaced the Developer Tool sample endpoint with reserved api.example.test. Added JSON Workbench's explicit empty dependencies array.
- New CI gate: scripts/audit-third-party-assets.mjs. It rejects undeclared dependencies, external runtime media/font/script requests, direct remote fetches and missing rights/evidence declarations.
- Preview provenance remains in assets/previews/browser-captures-manifest.json (source run 47110585272).
- Research recommends Product Configurator first, Interactive Explainer second. The first product must provide real option/compatibility logic, live price and preview updates, exportable configuration summary, local-only data boundary and complete engineering delivery.


## 2026-12-03 — Production CSP fix in progress

- PR #49 merged as a4fd56a3ccb7601156d01374167dc96d457949e5. Its exact-head PR CI passed (run 47137179735).
- A production CSP review identified that the initial comparison page embedded executable inline JavaScript, which would be blocked by the site's script-src 'self' policy. This is being corrected in fix/compare-csp-safe-script before considering the comparison experience complete.
- The correction emits a same-origin /compare/comparison.js file, moves demo links outside checkbox labels, and tests the page under an explicit same-origin CSP in Chromium.
- CI workflow is also being adjusted to avoid repeating the entire test suite on main after an already-green PR merge. PR checks remain mandatory; manual workflow dispatch is retained; production online smoke remains on relevant main pushes.


## 2026-12-04 — Buyer-first detail page vertical slice
- PR #51 merged at `018d6d5294402c2aa467bd56a51425880271c850`; exact-head CI Run `47146881893` passed.
- The first product-experience batch is now in progress on `feat/buyer-first-detail-pages`.
- All eight runnable detail pages receive explicit best-fit / non-fit guidance, prerequisites, first-run steps, functional demo walkthroughs, precise technical boundaries and product-specific production integration checklists.
- Generator labels distinguish demo functionality from future build scope; runtime dependency statements are grounded in manifests (zero declared third-party runtime dependencies).
- Browser acceptance now checks all eight generated detail pages for buyer decision sections, production handoff, navigation, prerequisites, accessibility semantics and mobile overflow. Existing real-preview checks remain for the four packages with dedicated screenshots.
- PR #52 is merged and deployed. Exact-head CI Run `47150327668` and production online acceptance Run `47150770441` both passed; the latter confirmed the deployed merge SHA and all 54 public routes.

## Immediate next step
Finish and merge the buyer-first eight-detail-page batch only after exact-head full CI passes. Then separately verify the deployed Worker SHA and all eight live detail routes, comparison JS/JSON under CSP, canonical tags and sitemap. Next batch is the complete source/third-party asset provenance and rights audit, followed by Product Configurator implementation. Do not start the ninth package before the detail-page batch is accepted.


## Authoritative current baseline — 2026-12-04

- Repository: `yqh-core/blueprint-atlas`; scope: Blueprint Atlas only.
- Latest merged product release: PR #52, merge commit `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Exact-head full CI: Run #272, `47150327668`, passed on `880677e44edda33064447e373e05202a4f117b16`.
- Production online acceptance: Run #21, `47150770441`, passed against the exact deployed source SHA `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Online smoke verified 54 routes plus canonical URLs, sitemap, robots policy, same-origin demo framing and the buyer-fit / production-handoff sections on all eight runnable detail pages.
- Catalogue remains 12 entries: eight runnable packages and four concept briefs. Comparison workspace is live and CSP-safe. All eight runnable detail pages now have product-specific buyer fit/non-fit, demo walkthrough, prerequisites, technical boundaries, and production integration handoff guidance.
- The existing third-party asset audit currently enforces zero undeclared runtime dependencies, no remote runtime asset/API calls and explicit All Rights Reserved notices. It is not yet a complete per-file authorship, font, icon, image, dependency licence and provenance ledger; that is the next work batch.
- Root and package rights remain All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale permission is granted. No sales, revenue or user adoption claims are made.
- Source and third-party asset provenance audit completed in PR #53; exact-head CI Run 47152440336 passed and production online acceptance Run 47152991404 passed for merge SHA 1dda0efd231b19e891f7e2a6f0915d3bd3c69825.
- FORMA Modular Desk Configurator is now under implementation on feat/forma-modular-desk-configurator as the ninth runnable package candidate. It is not yet merged or deployed. Interactive Explainer remains sequenced after the Configurator passes its full release gate.


## 2026-12-04 — Source and asset provenance audit
- Completed a repository-wide technical inventory for all nine runnable packages, shared SVG/WebP media, fonts, icons, runtime dependencies, root npm lockfile and CI-only tools.
- Added docs/ASSET-PROVENANCE.md and machine-readable assets/provenance.json; package manifests and shared schema now carry provenance declarations.
- Expanded npm run audit:assets to inspect all package HTML/CSS/JS, local asset references, remote runtime requests, bundled fonts, dependencies, licence notices, shared media files and browser-capture byte sizes.
- Screenshot provenance corrected: eight committed WebP previews came from CI Run #233, source commit c304140ab1a561f7788d865a68cc2604959fe582, artifact 15722985302. Older README wording incorrectly said they were not committed.
- Current inventory found no third-party runtime assets, no bundled fonts, no third-party icon packages and no runtime dependencies in the eight packages. Root and package rights remain All Rights Reserved.
- Publisher authorship attestation and final commercial licence approval remain pending. CI-only npx transitive dependency locking and immutable GitHub Action SHA pinning are recorded as future supply-chain hardening, not silently claimed as complete.
- This batch is on chore/complete-asset-provenance-audit; exact-head CI and production smoke are pending. No merge or deployment is claimed.

## Immediate next step
Complete exact-head CI for the provenance audit. If green, merge and independently verify the deployed Worker. Then begin Product Configurator implementation from docs/PRODUCT-CONFIGURATOR-BRIEF.md; Interactive Explainer remains sequenced after it.


## 2026-12-04 — Product Configurator implementation started
- Added the FORMA package candidate with a pure rule/price core, typed option catalogue, explicit compatibility feedback, integer-minor-unit pricing, versioned configuration snapshots, live SVG preview, local two-variant comparison and JSON/text export.
- Added seven Node unit tests for defaults, frame/width constraints, accessory dependencies, price arithmetic, deterministic snapshots, comparison and invalid options.
- Added product-specific README, PROMPT, DESIGN, TESTING, CHANGELOG, browser-check instructions and package manifest with provenance and All Rights Reserved rights boundary.
- Integrated the ninth package into the canonical catalogue and began updating browser acceptance, package ZIP/Registry checks, deployment smoke, homepage counts and continuity documents.
- The product batch is still in progress. Exact-head CI, real browser screenshots, ZIP/Registry verification and post-merge online smoke remain release gates. No claim of production deployment or commercial-use rights is made.


## Authoritative current baseline — 2026-12-04 (post-FORMA release)

- Repository: `yqh-core/blueprint-atlas`; scope remains Blueprint Atlas only.
- Latest production release: PR #54, merge/deploy SHA `8c7ad594770b0f304701c275b8d68d4f022b8ce6`.
- Exact-head full CI: Run `47158422903`, passed on PR head `55bd646dfc13a2fcf49ad201c9a08e3ba4378a18`.
- Production online acceptance: Run `47226486300`, passed against the exact deployed SHA `8c7ad594770b0f304701c275b8d68d4f022b8ce6`.
- Online smoke verified 61 routes, canonical URLs, sitemap, robots and same-origin demo framing at https://blueprint-atlas.yqhgry.workers.dev.
- Production catalogue: 13 entries — 9 runnable packages and 4 concept briefs. The ninth package, FORMA Modular Desk Configurator, is live and included in the catalogue, comparison workspace, Registry, ZIP/SHA-256 packaging, product detail pages and release smoke.
- Source/asset provenance inventory covers all nine runnable packages. No third-party runtime assets or dependencies were introduced. Publisher authorship attestation remains pending; this is a technical inventory, not a legal opinion.
- Root and package rights remain All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale permission is granted. FORMA's catalogue, prices and compatibility rules are illustrative; there is no supplier quote, inventory, order or payment backend.
- Next product: Tracepath — Interactive API Request Lifecycle Explainer, tracked in Issue #55. Build it as a real interactive package for technical B2B SaaS / DevTools / cloud-infrastructure product education, not as a static scrollytelling page or a clone of hosted demo-capture software.
- Issue #55 acceptance: scenario branches, live SVG architecture route, guided/free exploration, inspectable request trace, clearly illustrative latency waterfall, versioned JSON/text export, responsive and accessible behaviour, package documentation, provenance, Node tests, Chromium tests, Registry/ZIP and exact deployed-SHA acceptance.
- Keep batch-first development: complete the feature and docs, then one consolidated PR validation; do not poll superseded runs or weaken CI. Human visual review and real buyer validation remain separate evidence levels.

This section supersedes earlier immediate-next-step notes above where they still describe the provenance audit or FORMA as pending.


## 2026-12-06 — Commerce/account delivery handoff (supersedes older product-count snapshots)

The current portfolio baseline is 15 entries (11 runnable + 4 concepts); older notes in this file mentioning 9 runnable packages are historical only. The current stage-gated commercial roadmap is `docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md`.

- PR #78: `bca487ddfea15f4a6146f006ed1b28f480bb5e13`, CI #438 and Preview #53 pass; still needs rebase onto current main and new exact-head acceptance before merge.
- PR #80: stacked draft, latest source head `64ff6131d64152d20dc37547ec74e3b25743fc9f`; CI #443 is associated with the prior head `86d73db25231b60325bd8da06857a3cb11a33eef`, so the newest entitlement contract change must be validated before merge.
- Engineering foundation now covers account-scoped queries, HMAC opaque licensee IDs, refund/dispute/chargeback, append-only audit/download events, outbox retry/dead-letter, per-account download limits and private R2 checksum/no-overwrite adapters.
- No authentication provider, production keys, D1/R2 binding, account/checkout/download route, processor or real paid download is configured.
- All 11 runnable packages remain ARR; no external/commercial rights are approved. Publisher identity/authority and signed approval are external evidence required.
- Seller entity, payout jurisdiction, tax, consumer digital-goods/refund terms, privacy/retention and support are external evidence required; processor selection follows those reviews, not precedes them.

Batch discipline: do not create a commit per modified file. Prepare the whole cohesive source/schema/test/docs batch, commit once, then one exact-head CI/Preview. Cancelled superseded runs are not acceptance evidence.


## 2026-12-06 — PR #92 production closeout and rollback-alias repair

- PR #92 merged by squash as `1cff9484a7dc3deb9589611370fc45cec6258e34`; `main` is based on that exact commit before this follow-up batch.
- The user verified `https://blueprint.digdevbox.com` is Active with HTTPS and that production `BUILD-INFO.txt` reports the exact PR #92 merge SHA, branch `main`, build time `2026-12-06T12:30:53Z`.
- Production functional acceptance: 80/81 route checks passed; canonical metadata across 13 pages, 13 sitemap entries, robots allow/Sitemap directive, methodology 307, same-origin iframe/CSP and product/demo routes passed. The only discrepancy was `offline.html` returning the expected 307 to the extensionless `/blueprints/fieldnote-pwa/offline`, which returns 200. This is a Smoke assertion mismatch, not a Fieldnote page failure.
- The deployed Wrangler configuration had a Custom Domain route but omitted `workers_dev`. The user confirmed Cloudflare's inferred `workers_dev: false` behavior and observed `https://blueprint-atlas.yqhgry.workers.dev` returning error 1042. The legacy alias was therefore not an available rollback endpoint after PR #92.
- This repair batch explicitly sets `workers_dev: true` while retaining the `blueprint.digdevbox.com` Custom Domain. It also makes the extensionless Fieldnote URL the 200 route and separately asserts the `.html` URL returns a same-origin 307/308 to that path. It additionally sets `preview_urls: true`: the first PR #94 Cloudflare build reported no Preview URL, and restoring the production workers.dev route alone does not guarantee the separately disabled Preview URL host is re-enabled.
- Acceptance gates for this batch: exact-head CI (including Wrangler dry-run and the Smoke fixture), Preview canonical/noindex isolation, then after merge/deployment, verify exact `BUILD-INFO.txt` SHA and HTTPS/expected routes on both custom-domain and `workers.dev` endpoints. A successful config build alone is not proof the alias has been restored.
- No manual DNS change, Google Search Console submission or indexing claim is part of this batch. The new custom domain remains canonical; `workers.dev` is a recovery/diagnostic hostname only.


## 2026-12-06 — Preview host diagnosis

- PR #94 Head `d2f7b821a8d524d287092cbc649b20c277bdc124` produced a successful Cloudflare Workers Build, but its bot comment said `No Preview URL was reported` and `Preview URL unavailable`; remote Preview route checks were not run.
- Cloudflare's Preview URL host is distinct from the production `workers.dev` route. The repair now explicitly enables top-level `preview_urls: true` in addition to `workers_dev: true`. The Preview workflow must still resolve a Cloudflare-reported exact-SHA HTTPS URL and pass the remote smoke before merge.
- The Preview URL resolver now waits up to 150 seconds for a late exact-SHA bot comment when the Cloudflare API token is absent. A regression test delays the comment beyond the former 50-second window. This fixes URL-discovery timing but does not replace the Preview host configuration.

## 2026-12-06 — PR #94 deployed; dual-host acceptance follow-up

- PR #94 merged by squash as `20619980d59b309ffe6bbb880900bf9b000d0a7e`.
- Cloudflare Workers Build for the merge SHA completed successfully; build record: `2b655438-0ea1-4bc7-9308-d4ca16259262`.
- Production Online Deployment Acceptance Run `47658809560` passed against the merge SHA. The canonical host `https://blueprint.digdevbox.com` passed 81 routes plus canonical URLs, sitemap, robots, frame policy and the Fieldnote extensionless route / .html redirect.
- The merge deployed Wrangler settings `workers_dev: true` and `preview_urls: true`. This applies the requested production alias and Preview URL settings at the Worker configuration layer.
- This online workflow had previously tested only the canonical custom host. It did not independently prove `blueprint-atlas.yqhgry.workers.dev` returned the same deployed source. A follow-up adds a dedicated `alias` Smoke mode which checks the old hostname while requiring canonical tags and sitemap URLs to remain on `blueprint.digdevbox.com`.
- Do not mark the legacy alias restored until this second-host check passes with the same `BUILD-INFO.txt` source SHA. No DNS change or Search Console submission was performed.


- Preview-scope audit found `scripts/deploy-smoke.mjs` was incorrectly classified as a deployed runtime input. PR #95 removes it from `RUNTIME_PATHS` and adds a regression asserting acceptance-tool-only changes do not trigger remote Preview.
- Online deployment acceptance resolves one exact source SHA (the expected new runtime commit, or the current canonical host's BUILD-INFO for tooling-only pushes) and passes that same SHA to both canonical-host and workers.dev Smoke stages.


## 2026-12-06 — Authoritative final domain and dual-host closeout (supersedes earlier pending alias notes)

- PR #94 merged: `20619980d59b309ffe6bbb880900bf9b000d0a7e`; explicit Wrangler `workers_dev: true` and `preview_urls: true` were applied by Cloudflare Workers Build.
- PR #95 merged: `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9`; added alias-mode Smoke, production dual-host Online Acceptance, exact deployed SHA resolution for both hosts, and corrected Preview scope so acceptance-tool-only changes do not trigger remote Preview.
- Exact-head PR #95 full CI Run `47659682109`: 37/37 effective steps passed, including all product Chromium checks, 11 detail-page desktop/mobile layouts, comparison interactions and browser evidence upload.
- PR #95 Preview job Run `47659682061` succeeded by correctly skipping remote Preview because this batch changed only acceptance tooling/docs, not Worker runtime inputs. Remote Preview remains mandatory for any future runtime/build-affecting PR.
- Cloudflare Workers Build for main SHA `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9` succeeded (Build UUID `875ffc56-cd98-472e-8db3-e19f973de60c`).
- Post-build dual-host Online Deployment Acceptance Run `47659998913`, attempt 2, passed both endpoints after the Workers Build completed. Both hosts reported the same deployed `BUILD-INFO.txt` SHA `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9`.
- Canonical host `https://blueprint.digdevbox.com`: 81/81 routes and production canonical, sitemap, robots, CSP/frame and Fieldnote clean-URL checks passed.
- Legacy alias `https://blueprint-atlas.yqhgry.workers.dev`: 81/81 routes passed with canonical tags and sitemap URLs remaining on `https://blueprint.digdevbox.com`. The alias is now confirmed operational for rollback/diagnostics, never canonical.
- No DNS records were manually edited. No Google Search Console sitemap submission or indexing claim is included.
- Continue Blueprint Atlas only. Maintain batch-first development and rerun full exact-head CI for source changes; run remote Preview only when deployed runtime/build paths change; after every production build, verify both exact-source hosts through Online Deployment Acceptance.

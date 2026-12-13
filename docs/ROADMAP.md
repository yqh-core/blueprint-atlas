> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

> **2026-12-06 private delivery contract:** The versioned source-artifact schema and fail-closed `sourceDownload` authorization helper are implemented and tested. The helper returns private object metadata only; no account authentication, D1 binding, R2 object or signed URL is active. Next: add an isolated storage adapter contract and integration tests, then wait for rights-owner and seller-operation gates before live provisioning.
>
> **2026-12-06 commercial readiness:** PRs #71–#73 are merged and exact-head CI verified. The technical foundation now includes inventory-bound rights approval, versioned entitlement/payment-event contracts, and a tested but unapplied D1 ledger migration. Next, do not connect live payment or private downloads until the rights-owner attestation and seller operations decisions are resolved. After those gates, implement authenticated account/order APIs and private R2 delivery; checkout remains disabled until webhook verification, refunds, disputes and revocation are complete.
>
> **2026-12-06 commercial engineering sequence:** PR #71 and PR #72 are merged. PR #73 prepares an unapplied D1 ledger for immutable orders, idempotent provider events and paid-order-bound grants. After CI, the next decision is whether to connect D1 and authenticated private R2 delivery; do not wire checkout until seller jurisdiction, provider, refund policy and rights-owner approval are resolved. No recurring or lifetime offer at the current 11-package scale.
>
> **2026-12-06 commercial sequence:** PR #71 merged and verified. The next implementation batch is PR #72: versioned entitlement grant validation and provider-neutral payment-event ledger contracts. After that, proceed to a server-side order/grant persistence design and private R2 delivery adapter, but keep checkout disabled until the rights-owner gate and seller/payment-provider requirements are resolved. No subscription or lifetime offer should be launched at the current 11-package scale.
>

> **2026-12-06 — commercial release hardening:** PR #69 is merged and production verified at source SHA `d203fad6bc8339661c4e669a7f6fb1cd8a60a921` (online acceptance Run #47547295700, 81 routes). Catalogue: 15 entries (11 runnable + 4 concepts). The commercial release validator and rights schema now derive package scope from the canonical package-source manifest rather than a fixed ten-package list. The duplicate release publisher workflow has been removed; `release-packages.yml` is the sole manual, main-only, signed-rights-gated public release path. See [commercial entitlement architecture](COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md). Paid source delivery must use private authenticated storage, not public GitHub Release URLs. No rights grant, public package release, checkout or paid entitlement is active.
>
> **Latest exact-head checkpoint — 2026-12-06:** PR #69 head `7fac8af9c70d7f258517fba4a26598423d28787c`. CI Run [47546529928](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529928) passed 76 tests, package/build/registry gates and 11 package-specific Chromium suites, then failed in the new browser helper because CSS text-transform caused result text to be uppercase while the parser expected title case. The parser is being corrected to ignore case; one hard-coded industry filter count is also replaced by the filter's reported count. Preview Run [47546529929](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529929) confirmed exact-SHA Worker Build success but no exact-SHA PR-comment Preview URL appeared within 50 seconds; Cloudflare API token is not configured, and remote smoke did not execute. Do not call this remote acceptance. Production remains on PR #67; no commercial rights are granted.
>

> **Latest candidate verification — 2026-12-06:** PR #69 head `8a3e885ff077b883a409c1ab01cb35e796ed0f44`. Exact Preview Run [47546167982](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167982) passed 81 remote routes and Preview SEO/frame policy. Exact CI Run [47546167960](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167960) passed the 76 Node tests, package and build/Registry gates and all 11 package Chromium checks, then failed at the full-site browser test because the test still expected the old value of 10 runnable packages. The UI correctly reported 11. The follow-up replaces fixed catalogue/filter counts with rendered-inventory and facet-derived assertions; validate the corrected exact SHA before merge. Production is unchanged on PR #67. Preserve All Rights Reserved until rights approval.
>
> **Latest execution state — 2026-12-06:** PR #69 remains the only open product candidate. Latest inspected head `9bd228842bd9e3d5a6b0a4f2095935d914595aee` passed full CI Run [47543747388](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747388), including all 11 runnable package browser suites, 11 responsive detail layouts, comparison UX, package archives/checksums and Registry/Skill consumer checks. Exact-SHA Preview Run [47543747389](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747389) failed before remote smoke because Cloudflare produced no retrievable Preview URL; the Workers Build itself succeeded, but `CLOUDFLARE_API_TOKEN` is not configured and no exact-SHA PR comment was found. Treat remote Preview as **not verified**, not as a product failure or a pass. The next consolidated update fixes homepage kit counts (15 catalogue entries = 11 runnable + 4 concepts), adds a regression gate tying visible counts to the canonical catalogue, and shortens the no-token comment fallback from 90 to 50 seconds while keeping exact-SHA matching and fail-closed behaviour. Production is still on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; do not describe PR #69 as live. The 11 candidate packages have no granted external/commercial licence; checkout remains disabled.
>
> **Current development checkpoint — 2026-12-06:** Repository `yqh-core/blueprint-atlas`. Production remains on the PR #67 release and source SHA `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; production baseline is 14 catalogue entries (10 runnable kits, 4 concepts). PR #69 is an open, unmerged candidate with 15 entries (11 runnable, 4 concepts), 18 comparison dimensions and the Fieldnote offline-first PWA. Its candidate includes the ten product-detail compositions, industry/stack filters, comparison decision UX, package ZIP/Registry delivery, source inventory and rights checks. No PR #69 production deployment or commercial permission is implied.

> **Latest engineering correction — 2026-12-06:** Full CI is green 37/37, including all 11 products, 11 desktop/mobile detail pages and inventory-driven buyer comparison. The independent exact-SHA Cloudflare Preview still blocks because the Workers Build check succeeds but the PR comment does not publish the Preview URL. Prefer Cloudflare's documented Get Build API by extracting Build UUID/account ID from the exact `Workers Builds` Check Run details URL; require matching commit/UUID, successful outcome and non-production HTTPS `preview_url`. Keep exact-SHA PR-comment fallback and fail closed. The workflow reads optional `CLOUDFLARE_API_TOKEN` with Workers Builds Configuration: Edit and Workers Scripts: Read permissions; never reuse stale URLs or bypass remote HTTP smoke.

> **Next portfolio priorities:** (1) Browser Game / Interactive Toy with original mechanics and visual assets; (2) Slide Deck / investor presentation; (3) Restaurant / Hospitality / Event; (4) Directory / Marketplace / Community. Each new category must deliver a usable interaction and complete package, not a count-only mock-up. Preserve the 11 existing package records as the quality baseline and do not introduce near-duplicates.

> **Commercial and rights boundary:** Keep discovery, prompt/design material, source delivery and licence entitlement as distinct layers. A free-to-browse / paid-source-and-commercial-rights / lifetime option is a useful competitor model, but Atlas must not activate it until an explicit rights-owner approval binds the exact package versions and entitlements. All current packages remain All Rights Reserved; publisher attestation is pending; external and commercial rights are not granted.

> **Authoritative current state — 2026-12-04, after PR #66:** Latest product/acceptance-tooling baseline is PR #66 merge `5216abe9fe05a848ff89e44928a4e6220f3689a8` (subsequent commits only sync documentation). Latest product release and deployed source: PR #65 merge `03961259bc674dbba07d264f4f75d1ba9e18f890`. PR #65 exact-head CI Run #324 passed; production online acceptance Run #34 passed 70 routes plus canonical, sitemap, robots and frame policy, with BUILD-INFO confirming the deployed product SHA. PR #64 and PR #66 are workflow/acceptance-tooling improvements, not product releases. Catalogue remains 14 entries (10 runnable, 4 concepts); all ten buyer detail journeys and the 16-dimension comparison are shipped; Package Schema v1.0.0 and Agent Skill are shipped. All package rights remain All Rights Reserved and `commercialLicense: not granted`.
>
> **Completed product slice:** FORMA and Tracepath now use their actual package routes as live interactive previews in homepage cards, the quick-detail modal and the detail-page hero. The other screenshot-backed runnable products retain real browser captures. Catalogue quality gates and Chromium tests prevent runnable products from falling back to simulated CSS previews.
>
> **Next development slice:** buyer-first refinement across all ten detail pages, followed by comparison-workspace visual hierarchy and decision clarity. Keep the 16 grounded dimensions; improve first-screen value communication, task-led instructions, professional terminology, mobile scanability and explicit functional boundaries. Then continue source/asset provenance and rights-chain review. Do not add near-duplicate Configurator/Explainer products, open commercial rights or build checkout without explicit rights-owner approval.
>
> Historical planning blocks below are retained as project history and are superseded by this current-state block.

> **Authoritative current state — 2026-12-04, after PR #64:** Repository `yqh-core/blueprint-atlas`; main HEAD `c584ad6ed8b161e50954d2f7717f098d466005a1`. PR #64 repaired the online deployment acceptance workflow and merged after exact-head CI Run #321 (`47298038267`) passed. This was workflow-only; the latest product release and deployed source remain PR #57 merge `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`, production acceptance Run #24, 68 routes. Catalogue: 14 entries (10 runnable packages, 4 concepts); all ten runnable detail journeys and the 16-dimension buyer comparison are shipped; Package Schema v1.0.0 and Agent Skill are shipped. All package rights remain All Rights Reserved and `commercialLicense: not granted`.
>
> **Current development slice:** `feat/complete-interactive-kit-previews`. Replace the last two CSS-style runnable preview treatments with live embeds of the actual FORMA and Tracepath package routes; keep screenshot-backed kits image-led. Add browser assertions that embedded headings come from the real package, keep package routes same-origin and sandboxed, and ensure responsive card behaviour. Strengthen the catalogue quality gate so every runnable entry must use a real capture or a live interactive preview. Add Tracepath to local HTTP smoke and make workflow-file changes self-trigger production acceptance. This branch is not yet merged or deployed.
>
> **Priority after this slice:** continue buyer-first visual and onboarding refinement across all ten product journeys, then deepen product research only where an actual user task is not served by the current ten packages. FORMA and Tracepath already cover Product Configurator and Interactive Explainer. Do not add near-duplicate products or inflate catalogue counts. MCP/CLI remain deferred until repeated usage justifies them. External interviews are not a current prerequisite. No paid download, commercial-use promise or checkout before explicit rights-owner approval.
>
> Historical planning blocks below are retained as project history and are superseded by this current-state block.

> **Execution strategy override — 2026-12-04:** Product direction is full capability and business-model parity with VibeFather (https://vibefather.ai/), not a gallery-only strategy. Current production baseline remains 14 catalogue entries (10 runnable packages, 4 concepts), deployed from PR #57 merge `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`; production acceptance Run #24 checked 68 routes and the deployed SHA. PR #60 is the active ten-product detail/comparison/Agent Skill batch and must pass exact-head CI before merge. Prioritise five-facet discovery, real captures and complete product dossiers, exact prompt-to-demo reproducibility, model comparisons only when backed by same-task builds, Agent Skill, LLM-readable catalogue exports, stable source releases and a disabled-until-approved Free/Pro/Lifetime entitlement architecture. Defer MCP/CLI until a repeated workflow justifies their maintenance and security cost. External interviews are not a prerequisite and are removed from the current execution plan. Rights approval remains a hard legal gate: all ten packages are All Rights Reserved and `commercialLicense: not granted`; no commercial-use promise, paid download or checkout may be activated until the rights owner approves the exact versioned licence. Do not invent popularity, customer, conversion or revenue evidence. Capability parity does not guarantee equal traffic or revenue.

> **Authoritative current-state override — 2026-12-04:** Main documentation baseline is commit \`8063b6eed49879b4acd4830aa2ed0831bc88dc6e\`; latest deployed product source remains PR #57 merge \`850c656ad6b04b0ca2c6c25d4431d3f2ee50a310\`. Exact-head CI Run #297 and production online acceptance Run #24 passed; production acceptance checked 68 routes and the exact deployed SHA. Catalogue: 14 entries (10 runnable packages, 4 concept briefs). The next buyer-experience batch upgrades manifest-backed detail facts, a 16-dimension comparison workspace with differences-only mode, and the Agent Skill selection/rights workflow. Buyer interview protocol is prepared, not executed. All ten package rights remain All Rights Reserved; publisher authorship attestation is pending. Historical baselines below are retained as project history and are superseded by this override.
> **Current-state override (2026-12-04):** PR #54 merged as `8c7ad594770b0f304701c275b8d68d4f022b8ce6`. Exact-head full CI Run `47158422903` passed; production online acceptance Run `47226486300` verified the exact deployed Worker SHA across 61 routes, canonical URLs, sitemap, robots and same-origin demo framing. The catalogue now has 13 entries (9 runnable kits, 4 concepts). FORMA Modular Desk Configurator is live. Source/asset provenance audit is complete; rights remain All Rights Reserved. Next product: Tracepath Interactive API Request Lifecycle Explainer, tracked in Issue #55.
# Roadmap — Blueprint Atlas

Updated: 2026-12-06. Rolling 12-month horizon; reprioritised by buyer evidence and shipped value.

## Product direction
Blueprint Atlas is a build-to-ship system: original blueprint discovery, live demos, complete source kits, agent workflow exports, transparent verification and clear commercial rights. It is not a prompt dump or generic AI website generator.

## Current baseline

- Public repository: yqh-core/blueprint-atlas.
- Current main and verified deployed product source: `4479699b63dc812c311dbe08add862adbc531009` (PR #35 merge). Main CI Run `47101362567` and production online acceptance Run `47101362525` passed.
- Production: https://blueprint-atlas.yqhgry.workers.dev; latest main CI Run `47101362567` and online acceptance Run `47101362525` passed on `4479699`.
- Main production baseline: 13 entries (9 runnable packages, 4 concept briefs), including the FORMA Modular Desk Configurator released in PR #54.
- All 9 runnable packages have dedicated Chromium acceptance suites and generated detail/demo/source/manifest routes.
- Homepage: technical navy/cyan hero with four real browser-captured previews plus four outcome-led direct-entry cards for the other runnable kits; all nine candidate runnable kits are discoverable from the homepage. PR #36 now produces clean initial-state screenshots for the four newer kits; public preview-asset integration is the next visual task. Search, sorting, grouped filters, evidence cues, five-artifact local Build Pack Builder and Agent Skill onboarding remain.
- Detail pages: crawlable product pages with live demos, source, prompt, quick start, evidence, limitations and rights; runnable pages now keep Open demo and Quick start available in a mobile bottom action bar.
- Agent Skill is shipped and validated from the exact checkout in a clean consumer project. MCP and standalone CLI are not shipped.
- Versioned ZIP, SHA-256 verification and Registry install are CI-validated prototypes. No public GitHub Release asset or production download CTA is live.
- Root LICENSE remains All Rights Reserved. No external reuse or commercial/client-delivery rights are granted.
- No real-user adoption, conversion or revenue evidence is established.

## Phase 1 — first runnable package (completed)
- Created a standalone, dependency-free JSON utility.
- Added README, prompt, design system, manifest, license note, browser test and verification instructions.
- Automated format, minify, syntax validation, sample, copy, clear, invalid/empty state, keyboard and 390px viewport checks.
- Pinned CI browser runner to Ubuntu 24.04 for reproducible Playwright support.
- Recorded automated verification in the manifest.

Exit: one runnable package and its Chromium acceptance suite exist. Human visual review and real-user evidence remain separate.

## Phase 2 — turn the catalogue into a working product (implementation merged; Cloudflare connection pending)
- Integrate JSON Workbench as a real catalogue entry with evidence label.
- Publish its standalone demo under /blueprints/json-workbench/.
- Add live demo and source package actions to the detail view.
- Include package files in static build output and assert routes/manifest in HTTP smoke checks.
- Keep the eight concept entries clearly labelled.
- Improve card evidence cues and mobile detail actions.
- Full-site CI passed in Run #22; human visual review and Cloudflare deployment verification remain.

Exit: catalogue integration is merged and the static build contains the first real kit. Production publication remains pending until the Cloudflare target is verified.

## Phase 3 — first commercial-quality blueprint portfolio
Four runnable packages are merged: JSON Workbench, Developer Tool Launch Kit (Hookscope), Micro-SaaS Marketing Kit (SignalDesk) and Service & Agency Lead Generation Kit (Northline Studio). Prioritise four complete packages, not dozens of thin concepts:
1. Developer tool launch kit: completed and merged as PR #6 (`071735a`), a four-page Hookscope package with local event inspector, quickstart, sample pricing and changelog.
2. Micro-SaaS marketing kit: merged as PR #7; exact-head CI Run 46901394560 passed.
3. Service/agency lead-generation kit: merged as PR #8; exact-head CI Run 46902760666 passed.

Each package needs buyer research, original design, complete source, README, prompt, design system, manifest, licence note, tests, responsive evidence and changelog. Add commerce and creator packages after the first four prove the format.

## Phase 4 — repeatable quality and publishing pipeline
- Manifest JSON Schema validation.
- Playwright Chromium E2E and screenshots at 390×844, 768×1024 and 1440×900.
- Accessibility automation plus manual keyboard review.
- Console/network capture, link checking and responsive overflow detection.
- Dependency, secret and license inventory.
- Lighthouse/performance checks on representative routes.
- Reproducible package ZIP and checksum.
- Preview deployment and post-deploy HTTP smoke tests.
- Evidence bundle tied to source commit, browser version and timestamp.

Exit: every package release produces a reproducible report; green CI never substitutes for human review.

## Phase 5 — agent distribution
Order: stable Markdown/ZIP export; GitHub repository export with explicit user authorisation; read-only package API; CLI; MCP; agent Skill. All interfaces consume one versioned package schema and enforce the same rights.

## Phase 6 — monetisation
- Keep free discovery useful and ship one useful free kit.
- Test a one-off paid kit or paid pilot before building subscriptions.
- Verify seller jurisdiction, payouts, taxes and payment provider.
- Publish privacy, terms, refund, cancellation, support and commercial license.
- Use hosted checkout, signed webhooks, idempotent entitlements and download controls.
- Add Pro only when recurring update/library value is demonstrated.
- Add Studio only when team workflows exist.
- Delay lifetime access and marketplace until retention, support and legal economics are understood.

Earlier ideas (about US$9/month individual and US$24/month studio) remain internal hypotheses, not live prices.

## Phase 7 — sustainable scale
- Maintained package updates and compatibility notices.
- Private studio workspaces and team seats.
- Vetted creator submissions and revenue share.
- Controlled model/tool benchmarks using matched prompts and repeated runs.
- Build guides grounded in shipped package work.
- Search-led landing pages only where each route has unique user value.

## Operating cadence
- Update PROGRESS after meaningful shipped work.
- Update CONTINUITY after each substantial session.
- Update DECISIONS when product, architecture or commercial boundaries change.
- Maintain one next-best-slice and measurable acceptance criteria.
- Automate repetitive QA; spend human review on design, usefulness, originality, rights and customer experience.


## P2 — commercial-grade catalogue and detail experience (active)
- Replace CSS-only pseudo previews on runnable kits with screenshots captured by the same Playwright browser acceptance suite that verifies the demos.
- Keep concept cards explicitly labelled as layout studies; never imply a concept is a built demo.
- Keep homepage counts, evidence labels and hero proof copy data-accurate.
- Detail view must answer: who it serves, primary outcome, conversion path, page map, capabilities, runtime requirements, included source files, automated evidence, known limitations, rights boundary and next action.
- Mobile acceptance covers navigation, 390px overflow and legibility; desktop captures are used for visual regression.
- Exit: four real demo screenshots load in the library; detail links open exact package docs; all package routes and search/filter/detail/brief workflows pass Chromium and Node/HTTP checks.

## P3 — product detail and onboarding
- Extend each runnable package detail with exact README, PROMPT, DESIGN, manifest, licence, testing and changelog links.
- Use task-oriented instructions and accurate technical terms; distinguish local simulation, API/backend integration, schema validation, real checkout and production operations.
- Concepts show the brief and limitations only; do not show source/demo claims where no runnable package exists.

## P4 — agent distribution
- Complete Markdown/ZIP source delivery and immutable GitHub Release assets first.
- Then one thin Agent Skill using the shared versioned package manifest.
- MCP and CLI only after install telemetry/support demand justifies maintaining networked interfaces.
- All interfaces must consume the same package schema and licence/evidence fields.

## P5 — commercial validation
- Publish an explicit rights matrix before accepting payment.
- Validate one-off kit demand with a concrete package and small paid pilot.
- Only then implement accounts, hosted checkout, signed webhooks, entitlements, refunds and download controls.


## Delivery status update — 2026-12-02

### P2 — commercial-grade catalogue and detail experience
**Status: Complete**
- Four runnable package cards use real Playwright 1.56.0 desktop captures; concept-only cards remain labelled as layout studies.
- Homepage metrics, proof copy and evidence labels corrected.
- Desktop/mobile browser acceptance passed on final PR #12 head.

### P3 — product detail and onboarding
**Status: Foundation complete**
- Runtime, source contents, direct docs links, automated evidence, limitations and rights are visible.
- All four package rights notices are explicit and self-contained.
- Further onboarding copy can evolve as real users reveal questions.

### P1 — source release
**Status: Engineering complete; publication gated**
- ZIP, SHA-256, extraction and registry installation checks pass.
- GitHub Release/tag assets are not yet published. Root licence is All Rights Reserved; no external-use grant exists. Do not enable download or purchase CTAs until both release write access and approved rights are in place.

### P4 — Agent distribution
**Status: Deferred**
- Next: one versioned Agent Skill using the shared package manifest after the release/licence gate.
- MCP, CLI and GitHub export remain later options, not MVP dependencies.

### P5 — commercial readiness
**Status: Research foundation complete**
- Commercial model and rights matrix documented.
- No pricing, paid checkout, entitlement, refund or payment flow is live. Validate legal rights and willingness to pay before implementation.


## 2026-12-02 — Agent Skill and package contract batch

- First lightweight Agent Skill implemented at `skills/blueprint-atlas/SKILL.md` using the Agent Skills folder/frontmatter convention.
- Shared interchange contract added at `schemas/package-manifest.schema.v1.json` (schema version 1.0.0); the catalogue, ZIP, Registry and Skill are directed to the same manifest and rights fields.
- Added a dependency-free Node validator and included it in the existing single CI verification job. No new workflow or matrix was added.
- Release workflow now uses current Node 24-compatible first-party Action majors and blocks release while any package manifest says `commercialLicense: not granted`.
- Added proposed Personal, Commercial Single-Project, Client Delivery, Agency and Extended/OEM licence tiers. These are a draft, not a rights grant; the current All Rights Reserved terms remain in force pending owner decisions and legal review.

### Updated sequence
1. Complete this Agent Skill + shared contract batch and pass one exact-head CI.
2. Finalise and approve actual licence text and package authorship/third-party audit.
3. Trigger the existing tag/manual release workflow from main after the rights gate passes; verify all four ZIPs and SHA-256 assets before adding download CTAs.
4. Collect real install/use/support demand. Only then decide whether MCP or CLI is justified.
5. Validate one-off purchase intent before accounts, hosted checkout, entitlements or payment infrastructure.

**Current status:** Agent Skill implementation is ready for CI; public Release remains gated by the unapproved external-use licence. MCP/CLI and payment remain intentionally out of scope.


### Delivery update — PR #13 merged

**Status: First Agent Skill and package contract complete.**
- PR #13 merged as `dacc2275c6f61fa72b91d033b35a74cfa09eaedd`.
- Exact-head CI Run #108 (`46917776352`) passed, including syntax, unit tests, build, HTTP smoke, ZIP/SHA extraction, shadcn clean-project install, four package Chromium suites, full-site Chromium regression and evidence upload.
- Shared schema v1.0.0 and the first portable Agent Skill are in main.
- The licence tier proposal is documented but not operative. Release workflow now blocks until external-use rights are actually granted.

**Next:** resolve owner licence decisions and legal/provenance review; then create and verify immutable Release assets. MCP/CLI follow only if real use demonstrates a need. One-off purchase validation precedes payment/account engineering.


## 2026-12-02 — Commercial experience batch in progress

The earlier phase notes above are historical. Current authoritative state:
- P2 catalogue/homepage visual work is complete; current work is conversion and agent onboarding, not another visual redesign.
- P3 detail foundation is complete; the modal now gains shareable deep links through `?blueprint=<id>` and a copy-link action.
- First Agent Skill and Package Schema v1.0.0 are merged. The homepage now explains installation and the end-to-end agent workflow.
- PR in progress: `feat/agent-onboarding-shareable-blueprints`; it adds homepage Skill onboarding, shareable blueprint URLs and browser regression coverage.
- P1 source packaging is technically verified, but public Release assets remain gated by actual external-use rights and release-write capability.
- P5 pricing/payment remain validation-first; no checkout or account system should be built before a one-off paid pilot.

Next product slices: (1) merge this agent/share-link batch; (2) generate dedicated crawlable blueprint detail routes with unique metadata and canonical URLs; (3) validate Skill install from a clean project; (4) resolve owner-approved licence and provenance; (5) publish immutable release assets; (6) test one-off purchase demand.


## 2026-12-02 — Dedicated product detail pages

- Implemented static route generation at `/blueprint/<id>/` from the canonical catalogue; each page includes unique metadata, JSON-LD, outcome, audience, conversion path, capabilities, page map, runtime, prompt, source docs, evidence, rights, limitations, FAQ and related blueprints.
- Runnable kits are `index,follow`; eight concept briefs are `noindex,follow` until they become real products.
- Homepage detail dialogs link to the full page; modal remains a quick preview.
- Build supports optional `SITE_URL` to emit canonical URLs, sitemap.xml and a sitemap reference in robots.txt. The real production origin must be set after Cloudflare Pages is connected.
- Added HTTP smoke coverage for every generated detail route and Playwright desktop/mobile checks for prompt/share interactions and indexability.

**Next:** exact-head CI, merge the page batch, verify Agent Skill install in a clean project, then configure Cloudflare Pages and `SITE_URL`. Formal release and commerce remain gated by owner-approved licence and provenance.


## 2026-12-03 — Delivery efficiency and next product slice

- Adopt docs/DELIVERY-EFFICIENCY.md as the project-wide batch-first operating standard.
- PR #17 remains open pending one exact-head green CI. Its latest previously confirmed head is cc185dd761b7c935fdb1cb5b55331b7980439649; the clipboard test fix is committed but not yet validated by a newer full run.
- CI remains a single verify job; the observed run duration (~1m24s) does not justify matrix/sharding. Improve actual waste via coherent commits, one automatic PR run per completed batch, branch-shared concurrency cancellation, pinned npx caching and testing the Skill from the checked-out PR source.
- After PR #17 merges, next product slice is a VibeFather-informed detail-page conversion pass for the four runnable kits: above-the-fold live demo, outcome and buyer, visible deliverables, precise stack/runtime, concise quick start, known limitations, proof and contextual next action. Keep concepts honestly labelled and noindex.


## Detail-page UX refinement — 2026-12-03
- Improve long-page scanability with responsive in-page navigation and stable section anchors.
- Make agent onboarding actionable at the point of product evaluation with a one-click copy command.
- Keep this as part of the standard detail-page contract and Chromium acceptance suite.


## Homepage proof and discovery refinement — 2026-12-03
- The first viewport now surfaces four real runnable-kit captures, each linked to its detail route, rather than a decorative pseudo-product mockup.
- Keep first-screen proof grounded in shipped artifacts and automated evidence; do not use unverified traffic, revenue or user counts.


## Evidence and competitive-copy refinement — 2026-12-03
- Use "CI verified" for automated browser/build evidence; reserve "human reviewed", "production deployed" and "real-user validated" for their own evidence.
- Agent distribution copy must name the Blueprint Atlas Agent Skill and never imply open-source rights from public availability.
- VibeFather counts and prices are recorded only as dated competitor observations; do not copy its price or catalogue scale as Atlas targets.

## 2026-12-03 — PR #17 validation and four-product guidance batch

- PR #17 remains the active release candidate; exact latest validation must be checked against the current head SHA.
- Run #123 failed only in the full-site Playwright suite because the Python Playwright `page.wait_for_function` second argument was passed positionally. The Agent Skill install, syntax/tests/build/HTTP smoke, archive checks, registry clean-project install, internal-doc boundary, and all four individual product Chromium suites passed.
- Fixed the Playwright call to pass `arg=` by keyword. Added task-specific demo walkthroughs, quick-start steps, technical boundaries and troubleshooting guidance to the four runnable product records; detail pages render them from the canonical catalogue.
- Expanded HTTP smoke assertions to ensure each runnable detail route contains its own product-specific guidance. No new workflow or matrix is introduced.
- Next: one exact-head CI run; merge PR #17 only after it is fully green. Then continue directory discovery, rights/release gate, Cloudflare Pages and one-off purchase validation in that order.


## 2026-12-03 — P3 discovery and detail conversion implementation

- Best-match search now scores title, category, tags, audience, goal, description and features; Featured/Name/Recently added remain available.
- Category and need-tag counts are live against the current query, evidence selection and other facets. Impossible filters are disabled; active filters can be cleared without first reaching an empty state.
- Runnable detail pages now include an embedded live demo, open-in-new-tab fallback, grounded taxonomy chips and cross-category related recommendations based on shared tags.
- Agent Skill copy now binds directly to the actual copy button rather than relying on a parent element with a duplicate class name.
- Added unit, HTTP smoke and Chromium assertions for these journeys.
- CI topology remains one job; no workflow expansion or matrix was introduced.


## 2026-12-03 — merged baseline and remaining gates

- P1: complete — PR #17 merged to main at `991d44cb16066ad10108065efab89c3e2ddf3685`; exact PR head passed CI Run #135.
- P2: complete — product-specific detail content for all four runnable kits, with clear walkthrough, quick start, boundaries and troubleshooting.
- P3: complete — relevance search, contextual facets, clear controls, embedded demos and tag-based related recommendations.
- P4: awaiting explicit licence-owner decisions and provenance/legal review. Keep All Rights Reserved until approved.
- P5: awaiting one-time Cloudflare Pages Git integration and verified production smoke.
- P6: awaiting real buyer/purchase-intent evidence after licence and deployment gates; no premature checkout.


## Authoritative status — 2026-12-03

This section supersedes older phase status above.

- **P1:** complete — PR #17 merged. Exact PR head passed CI Run #135.
- **P2:** complete — all four runnable product details include task-specific demos, quick start, technical boundaries, troubleshooting and FAQ guidance.
- **P3:** complete — relevance search, contextual filters, clear-all, live demo embeds, tags and related recommendations. Current batch expands discovery into five grouped facets.
- **P4:** ZIP/SHA and extracted-source checks are implemented; public release remains blocked by All Rights Reserved and unapproved external-use rights.
- **P5:** build configuration is ready (`npm run build` → `dist`); Cloudflare Pages Git integration, production URL, custom domain, canonical/sitemap and deployed smoke are unverified.
- **P6:** no real paid-intent evidence. Validate one-off demand only after rights and deployment; no accounts or checkout before then.

### Efficiency correction

Actions history shows full CI around 60–90 seconds. Rapid pushes created repeated/cancelled PR runs, followed by a duplicate full run after merge. There is no demonstrated queue saturation. Keep one verify job, caches and concurrency cancellation; complete whole vertical slices before one push. Do not weaken test coverage.


## 2026-12-03 — P5 SEO and live-demo deployment hardening

- Build now emits canonical URLs for the homepage, methodology and verified detail pages when `SITE_URL` is configured.
- Sitemap includes the homepage, methodology and four automated-verified detail pages; concept briefs remain noindex and are excluded.
- Cloudflare Preview builds use `CF_PAGES_BRANCH` to noindex pages and disallow preview crawling while preserving production canonical URLs.
- Fixed the global frame policy to allow same-origin embedded demos only (`SAMEORIGIN` + CSP `frame-ancestors 'self'`). A global deny policy would have blocked the detail-page demo iframe.
- Expanded deployed smoke to verify all four demos/manifests/detail pages, canonical URLs, sitemap, robots and frame headers.
- P5 is still not deployed: Cloudflare Git Integration, Pages URL and canonical origin must be connected/configured before live smoke can run.


## Authoritative merged status — 2026-12-03

- **P1:** complete — PR #17 merged at `991d44cb16066ad10108065efab89c3e2ddf3685`; exact PR head passed Run #135.
- **P2:** complete — all four runnable product details have product-specific demos, quick start, walkthroughs, technical boundaries and troubleshooting.
- **P3:** complete — relevance search, grouped Type / Use case / Audience / Style / Interaction facets, contextual counts, AND filters, clear-all, embedded runnable demos and related recommendations. PR #18 merged at `7bb2f1924b23def809affc722b066f9b65923342`; exact head `bf14d2c688144a3601f8345d0d2adccf44d352a0` passed Run #144.
- **P4:** ZIP/SHA, extracted-source and release-gate automation exist. Public commercial release remains blocked by All Rights Reserved and unapproved external-use rights.
- **P5:** canonical/sitemap/robots, preview noindex, same-origin iframe policy and 30-route deployed smoke are implemented. Cloudflare Pages Git Integration and production URL remain unverified.
- **P6:** no genuine paid-intent evidence. Validate a one-off offer only after rights and deployment; no checkout or subscriptions built prematurely.


## 2026-12-03 — Agent-readable catalogue

- Agent Skill clean-consumer installation is now part of the single existing CI job.
- Added generated `/llms.txt`, `/llms-full.txt` and `/blueprint/<id>.md` endpoints for all catalogue records.
- Every Markdown record is generated from the canonical catalogue and build prompt. Runnable packages and concept briefs are separated; rights/evidence boundaries are explicit.
- Local and deployed smoke coverage includes the machine-readable endpoints.
- Next agent distribution decision remains demand-led: do not add MCP or a CLI until repeated user workflows require remote search or local package management.


## 2026-12-03 — Accessibility quality gate

- Added dependency-free Playwright semantic smoke assertions for visible controls, links, form labels, image alt attributes, named navigation landmarks, one main landmark and one visible H1.
- Run against homepage, open detail dialog, runnable detail page, concept detail page and methodology page.
- This is a regression guard, not a WCAG conformance claim. Manual keyboard/screen-reader review and contrast testing remain separate.


## 2026-12-03 — Agent distribution and accessibility baseline merged

- PR #19: generated text-first agent interface, exact head CI Run #146 passed; merged to main.
- PR #20: dependency-free semantic accessibility smoke across homepage, dialog, runnable/concept detail and methodology, exact head CI Run #147 passed; merged to main.
- This completes the current engineering scope for the Agent Skill/text discovery and semantic regression foundation. It does not constitute full WCAG 2.2 AA conformance or human accessibility review.


## Verified production baseline and next slice — 2026-12-03

- PR #21 merged. Cloudflare Worker static assets are served from generated dist through the explicit root Worker entrypoint and ASSETS binding.
- Production URL: https://blueprint-atlas.yqhgry.workers.dev
- Production smoke Run #6 (47039441078) passed 31/31 routes plus canonical, sitemap, robots and same-origin iframe checks.
- Full CI Run #163 (47039441126) passed syntax, unit tests, build, Wrangler dry-run, package ZIP/SHA/extraction, clean Registry install, all four package Chromium suites and full-site Chromium acceptance.
- Tested source revision: 58fb59dc37b73f8090af249c05c88df4f7caf06c. Deployed website assets remain from 2f7a29aa1661dc7a17b50553d186a010b8361f4b; later commits adjusted acceptance tooling/docs only.
- Main documentation head before the current P1 batch: 6c3847a37f4281f41ed4515dc04ebb3ec8ff9e0f.

### P1 refinement — in PR #22

- Whole-card click opens the blueprint detail dialog when the target is not a nested control.
- Ctrl+K / Cmd+K focus and select search; / remains supported.
- Existing full-site Playwright acceptance verifies card activation and keyboard search.
- No new workflow, job, dependency or matrix.

### Next product sequence

1. Finish PR #22 after exact-head full CI passes.
2. P2: refine first-viewport scanability and task-oriented setup guidance on every blueprint detail.
3. P3: build one new runnable vertical slice. Start with the existing commerce-store concept or operations analytics dashboard concept; do not build both in parallel.
4. P4: define read-only MCP tools over the canonical catalogue; only add CLI install after version, provenance and licence enforcement is testable.
5. P5: keep commercial source delivery and client-use rights disabled until written rights and provenance review is complete.

Successful automation and production smoke do not establish human design review, real-user adoption, buyer demand or revenue.


## 2026-12-03 — Commerce storefront vertical slice

- Promoted the commerce concept into the fifth runnable package, FORMA Objects Commerce Storefront.
- Added original editorial retail UI, six sample products, collection filters, price sorting, finish variants, cart drawer, quantity updates and subtotal.
- Checkout remains an explicit hosted-provider integration boundary; no payment data, order creation, inventory, tax or fulfilment is claimed.
- Added package README, build prompt, design system, manifest, repository licence bundle, testing guide and changelog.
- Added dedicated Playwright Chromium acceptance to the existing single CI job; ZIP/SHA and extracted-source validation remain in the same pipeline.
- Added catalogue detail walkthrough, technical boundaries, troubleshooting, registry entry and local/deployed smoke routes.
- Automated evidence is provisional until exact-head CI passes; human visual review and real-user evidence remain separate.


## 2026-12-03 — Commerce storefront production verification

- PR #23 merged as `d5c3bbb44ab61a61749f953d5a2db6c7c201e6c2`.
- Exact PR head `756861dd3269dc140404b7206ce10bf5345937e5` passed CI Run #175.
- Main CI Run #176 passed and online deployment acceptance Run #8 passed against the merged revision.
- The fifth runnable package is now part of the production build: `/blueprints/commerce-storefront/`; catalogue detail ID remains `commerce-store`.
- This is automated verification of a static demo, not evidence of live inventory, payment, fulfilment, human usability or demand.


## 2026-12-03 — Operations Dashboard vertical slice in progress

- Promoted `analytics-dashboard` into the sixth runnable package, `operations-dashboard`, titled Northstar Operations Dashboard.
- This is an in-product admin console, not a marketing landing page: service health, KPI trends, incident triage, record detail, local acknowledgement, activity, report views and CSV export.
- Includes deterministic sample data, explicit no-auth/no-backend boundaries, local-only actions, dark theme, command palette and responsive off-canvas navigation.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- Next P3 work after this package: booking system, then portfolio. Improve the Atlas shell's own technical visual identity in a separate, measured visual-system batch.


## 2026-12-03 — SaaS dashboard and commerce UX references

### Operations dashboard references

- Kiranism / next-shadcn-dashboard-starter: https://github.com/Kiranism/next-shadcn-dashboard-starter
- shadcn admin dashboard examples: https://shadcnexamples.com/admin-dashboards
- ShadcnStore dashboard kit: https://github.com/shadcnstore/shadcn-dashboard-landing-template

Adopted patterns: a real app shell with workspace identity; metric cards paired with definitions; interactive trend views; searchable/filterable tables; detail drawers; explicit loading/empty/error boundaries; responsive sidebar; and a single data adapter boundary. Authentication, tenant isolation, billing and RBAC must be real server-enforced integrations, never decorative UI.

### Commerce UX reference

- Baymard product-page UX: https://baymard.com/research-articles/current-state-ecommerce-product-page-ux
- Baymard product-list/filtering UX: https://baymard.com/blog/ecommerce-ux-best-practices

Applied: clear collection categories, product count, price sorting, visible policy context and a predictable cart handoff. Follow-up improvement: replace generic finish dropdowns with visible variant buttons/swatches when the product type benefits from at-a-glance availability and comparison.

### Product principle

A dashboard is an operator tool, not a hero page with KPI-shaped decoration. A commerce page is a purchase journey, not a product grid alone. Every sample data point and non-production boundary must be explicit. Do not borrow code, assets, brand identity or protected expression from reference projects; learn interaction and information architecture patterns only.


## 2026-12-03 — Operations dashboard production verification

- PR #24 merged as `41eb5ec9b9711b826fb884ff6bf3ec754d623585`.
- Exact PR head `859d4083697610b86eb8b8966dafeb9b766c7b87` passed CI Run #183.
- Main CI Run #184 and online deployment acceptance Run #9 are the post-merge verification gates.
- Sixth runnable package: `/blueprints/operations-dashboard/`; catalogue detail ID `analytics-dashboard`.
- The demo is an operations console with deterministic fictional data; no auth, RBAC, telemetry, alerting, audit backend or persistence is claimed.


## 2026-12-03 — Appointment Booking vertical slice in progress

- Promoted `local-booking` into the seventh runnable package, Stillpoint Studio Appointment Booking.
- Guest flow: service choice → date → sample available time → guest details/consent → local request preview.
- Added service duration/fee, disabled sample slots, local time-zone label, validation, summary, reset and keyboard-dismissible confirmation dialog.
- The local confirmation explicitly does not create a real appointment, send an email, check a calendar or process payment.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- Next P3 product: Portfolio. The Atlas shell's own technical visual identity remains a separate design-system batch.


## 2026-12-03 — Scheduling product research

- Cal.com v6.6 design system and scheduling-link redesign: https://site.cal.com/blog/calcom-v6-6
- Cal.com product scope (booking links, calendar integrations, workflows, API and embeds): https://cal.com/about
- Cal.com availability and booking changelog: https://site.cal.com/changelog
- SaaS calendar and scheduling UX patterns: https://www.saasui.design/blog/saas-calendar-scheduling-ux-patterns

Adopted patterns: make service duration and fee explicit before date selection; show only selectable slots; make the time zone visible; keep a concise session summary; make the confirmation state unambiguous. Production correctness must additionally address UTC storage, IANA time zones, daylight-saving changes, server-side availability revalidation, atomic slot holds, concurrent booking conflicts, reminders, cancellation and rescheduling.

This starter intentionally stops at a local request preview. It does not mimic Cal.com's brand, assets or source code. The reference informs product architecture and interaction expectations only.


## 2026-12-03 — Appointment Booking production verification

- PR #25 merged as `e521493d711c031bd92e803a4ae9cc854526ac65`.
- Exact PR head `99f8e6b30e2d8902ac62ab667083d074e4e3a768` passed CI Run #189.
- Main CI Run #190 and online deployment acceptance Run #10 passed against the merge SHA.
- Seventh runnable package is live at `/blueprints/appointment-booking/`; catalogue detail ID `local-booking`.
- The demo ends at a local request preview. No calendar, email, payment or persistent booking is connected.


## 2026-12-03 — Creative Portfolio vertical slice in progress

- Promoted `creator-portfolio` into the eighth runnable package, Aster Studio Creative Portfolio.
- Includes six structured fictional case studies, Digital/Identity/Editorial filters, keyboard-operable detail drawer, services, about, theme toggle, mobile nav and validated local enquiry preview.
- Fictional projects are explicitly labelled concept work. No client logos, testimonials, awards, revenue or performance results are fabricated.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- After this slice, all four requested P3 product types will have runnable packages. Next priority is the Atlas platform's own visual-system upgrade, followed by read-only MCP/CLI design and the licensing gate.


## 2026-12-03 — Portfolio design and accessibility references

- Astro Portfolio theme: https://astro.build/themes/details/portfolio/
- SWP Freelancer Portfolio (multi-page case studies, services, journal and contact): https://astro.build/themes/details/swp-freelancer-portfolio/
- Accessible Astro Starter: https://astro.build/themes/details/accessible-astro-starter/
- Nebullii modern portfolio template: https://github.com/nebullii/Portfolio
- Vaibosnikov accessibility-first portfolio: https://github.com/Vaibosnikov/Portfolio

Adopted patterns: a strong first-screen point of view, filterable work grid, structured case studies, services/process, a concise profile, contact CTA, reduced-motion support, semantic landmarks and automated keyboard checks. The sample project data is explicitly fictional; only verified client work and outcomes may be published in a real portfolio.

Do not copy reference code, brand identity, imagery or protected layouts. Use the references for information architecture, content hierarchy and accessibility practices.


## 2026-12-03 — P3 vertical-slice milestone complete

- PR #24 Operations Dashboard merged: `41eb5ec9b9711b826fb884ff6bf3ec754d623585`.
- PR #25 Appointment Booking merged: `e521493d711c031bd92e803a4ae9cc854526ac65`.
- PR #26 Creative Portfolio merged: `ada83cf708832070f88575599521d21679c5e711`.
- Creative Portfolio exact PR head `df9864227fbbc990cc52e771d3ae669dd1da0ab9` passed PR CI Run #197.
- Merge SHA `ada83cf708832070f88575599521d21679c5e711` passed main CI Run #198 and online deployment acceptance Run #11.
- Eight runnable packages are now represented in the generated shadcn registry: JSON Workbench, Hookscope, Micro-SaaS Marketing Kit, Service/Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking and Creative Portfolio.
- P3's four target product types (SaaS Dashboard, Ecommerce Storefront, Booking System and Portfolio) now have runnable demos, package documentation and dedicated Chromium acceptance in the existing CI job.
- Evidence boundary: these are automated checks of deterministic local/static demos. They do not prove production authentication, real integrations, human usability, customer demand, revenue or third-party redistribution rights.
- Next: improve Blueprint Atlas' own homepage/catalogue visual system and detail-page conversion experience; then specify read-only MCP/CLI contracts. Licensing/paid distribution remains gated on provenance and rights review.


## 2026-12-03 — Workflow-first homepage discovery shipped

- PR #35 merged as `4479699b63dc812c311dbe08add862adbc531009`.
- Four outcome-led entry cards now expose Commerce Storefront, Operations Dashboard, Appointment Booking and Creative Portfolio directly from the homepage.
- Each card links to an existing crawlable detail route and describes only implemented demo behaviour; local cart, sample operations data and appointment request preview remain explicit.
- Exact-head PR CI Run `47089095418`, post-merge main CI Run `47101362567` and production online acceptance Run `47101362525` passed.
- The homepage now gives all eight runnable kits a discovery path without inflating catalogue counts or claiming popularity.
- Next: improve clean initial-state screenshot coverage for the four newly surfaced kits, then complete a buyer-oriented detail-page onboarding pass.


## 2026-12-03 — Clean package preview evidence

- PR #36 merged as `b7eb906af01cdfc022837f7a5d72610386866c40` (test/evidence only; no deployed asset changed).
- Exact-head CI Run `47102743691` passed in 110 seconds.
- New desktop and mobile screenshots are captured immediately after initial page load and before interactions for Commerce Storefront, Operations Dashboard, Appointment Booking and Creative Portfolio.
- Artifact `15716516484` contains eight clean preview captures plus the existing full-page interaction evidence.
- Next: optimize the four desktop captures into versioned site preview assets, add them to the homepage task cards and assert successful image loading in Chromium.


## 2026-12-03 — Real browser preview integration in progress

- Eight real desktop/mobile screenshots are now versioned under `assets/previews/` with a manifest; total payload 244,738 bytes.
- PR #42 integrates the screenshots into the four homepage task cards and generated detail pages. Chromium checks cover actual image loading, alt text, mobile layout and demo destinations.
- The previous exact-head CI passed before the final detail-page test additions; rerun the single final PR head before merge.
- Production online verification remains pending because the asset-only deployment smoke observed stale `BUILD-INFO.txt`. The product-code release must confirm the exact deployed SHA and public image routes.


## 2026-12-03 — Production preview route verification

- Real desktop/mobile preview assets are integrated and deployed at main SHA `a32d35e0c90cb94347e7ee7f560f48f31641d489`; exact-head CI and online smoke passed.
- A final acceptance enhancement adds explicit production HTTP/content-type/byte checks for all eight WebP URLs before closing Issue #37.


## 2026-12-03 — Preview integration completed

- PR #45 integrated real desktop/mobile browser captures into homepage task cards and generated detail pages; PR #46 added explicit binary asset route checks.
- PR CI, main CI and production online smoke are green. Final online smoke verified 51 routes, including all eight WebP assets (HTTP 200, `image/webp`, non-empty bytes) against deployed build source `a32d35e`.
- Issue #37 closed. Next: buyer-oriented detail-page onboarding, then package provenance and rights audit.


## 2026-12-03 — Buyer comparison experience (active PR)

- Added a generated /compare/ workspace for the eight runnable kits; package facts are read from the canonical catalogue through a shared comparison matrix.
- Buyers can compare two or three packages across audience/outcome, technology stack, runtime, delivered files, implemented capabilities, customisation and integration scope, functional boundaries, automated evidence and rights.
- No fabricated scores, popularity, integration-hour estimates or prices are introduced. The page explicitly explains that integration cost depends on the buyer's existing environment and scope.
- Concepts are excluded from runnable comparison. All Rights Reserved remains visible in every package comparison.
- Release gates: Node tests for matrix completeness and selection limits; HTTP route/content checks; Chromium selection, table and responsive acceptance; sitemap and production route verification.
- Next after this slice: complete buyer-oriented copy/onboarding across all eight individual detail pages, then finish source/font/icon/image/dependency provenance audit. Only after that choose and build the next high-value interactive product.


## 2026-12-03 — Source and third-party asset audit

- Inspected all eight runnable package manifests, package-specific licences, runtime HTML/CSS/JavaScript and preview provenance.
- Removed the Commerce Storefront's external Google Fonts import because the production CSP intentionally allows fonts only from the same origin; system sans-serif and Georgia fallbacks preserve the art direction without a third-party request.
- Changed the Developer Tool Launch Kit's illustrative webhook URL to the reserved example.test domain. The demo remains local-only and does not call an endpoint.
- Added an explicit empty dependencies array to JSON Workbench's manifest so every runnable package declares the same package contract.
- Added a CI asset-audit script for undeclared dependencies, remote fonts/images/scripts, direct remote fetches, package rights and evidence status.
- All package licences remain All Rights Reserved; no external-use or commercial-use permission is created by the audit.
- Research baseline recommends Product Configurator as the next product, followed by Interactive Explainer. Both must ship as genuinely interactive packages with source, docs, manifest, limits and Chromium acceptance.


## 2026-12-03 — CSP-safe comparison and CI efficiency

- Hardened /compare/ for the production CSP: executable logic is now a same-origin external script at /compare/comparison.js; no inline executable JavaScript is required.
- Reworked kit selection markup so demo links are outside checkbox labels, and clarified the matrix row as customisation and integration scope.
- Extended unit/build/HTTP/deployed-smoke and Chromium acceptance to include the external script route and CSP behaviour.
- Removed the duplicate full CI run on push to main. Pull requests remain the required full verification gate; workflow_dispatch remains available for deliberate manual main-branch verification. Online deployment smoke continues on relevant main-branch asset changes.


## Next vertical slice — buyer-first detail pages

For every runnable package, the detail route must answer five buyer questions without requiring a repository checkout: (1) Is this for my use case? (2) What actually works in the demo today? (3) What do I need to run or adapt it? (4) What is explicitly not included? (5) What must be integrated and verified before production? Each page therefore includes a best-fit / non-fit decision, real demo and walkthrough, runtime prerequisites, declared runtime dependency status, package inventory, automated evidence, limitations, rights and a package-specific production handoff checklist. All eight pages must pass responsive browser checks before merge.


## 2026-12-04 — Buyer-first detail pages released

- PR #52 merged as `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Exact-head CI Run `47150327668` passed on `880677e44edda33064447e373e05202a4f117b16`.
- Production online acceptance Run `47150770441` verified the deployed merge SHA and 54 routes, including the comparison workspace, all eight detail pages, their buyer-fit and production-handoff sections, canonical URLs, sitemap, robots and same-origin demo framing.
- Next: expand the existing runtime-asset gate into a complete source/provenance/licence ledger for code, fonts, icons, images, dependencies and package assets. Then implement Product Configurator.


## Source and third-party asset provenance

The next quality gate inventories code origin, fonts, icon systems, images, runtime dependencies, shared browser-capture evidence and licences. The central ledger is assets/provenance.json; the human-readable record is docs/ASSET-PROVENANCE.md. A green audit means the repository inventory and declared policy agree; it is not legal advice, an authorship certificate or a commercial-use grant. Publisher attestation remains pending and All Rights Reserved remains active.


## 2026-12-04 — Product Configurator implementation

The source/asset provenance audit is complete and production-verified on the PR #53 merge SHA. The FORMA Modular Desk Configurator is now the active ninth-package implementation. The acceptance baseline remains docs/PRODUCT-CONFIGURATOR-BRIEF.md. Implementation must deliver real option dependencies, deterministic compatibility rules, integer-minor-unit price calculation, a live SVG product preview, local two-variant comparison and versioned exports. Interactive Explainer must not start until this package passes the full release gate.


## 2026-12-04 — FORMA Modular Desk Configurator released

- PR #54 merged as `8c7ad594770b0f304701c275b8d68d4f022b8ce6`.
- Exact-head full CI Run `47158422903` passed all nine package browser suites, site Chromium regression, comparison CSP acceptance, Node tests, build/HTTP smoke, package ZIP/SHA-256, Registry clean-consumer install and Worker dry-run.
- Production online acceptance Run `47226486300` verified the exact deployed source SHA and 61 routes, plus canonical URLs, sitemap, robots and frame policy.
- Production catalogue: 13 entries — 9 runnable packages and 4 concept briefs. FORMA's live demo and buyer detail page are deployed.
- Next: Issue #55, Tracepath Interactive API Request Lifecycle Explainer. Implement it as a complete vertical slice with deterministic scenario branches, live SVG route, inspectable trace, illustrative latency waterfall, export, documentation and Chromium acceptance.


## 2026-12-04 — Tracepath Interactive Explainer

- Added the tenth runnable package and fourteenth catalogue entry: Tracepath — API Request Lifecycle Explorer.
- The product is a complete static vertical slice: five scenario branches, shared deterministic state, SVG route highlighting, guided/direct trace inspection, illustrative latency waterfall, versioned JSON/text export and explicit engineering boundaries.
- Added package docs, manifest, rights notice, provenance, Node tests and a dedicated Chromium acceptance suite; integrated the detail route, Registry, ZIP/SHA-256, build, smoke and CI checks.
- All Rights Reserved remains active. Human visual review, buyer validation and production deployment acceptance are still separate gates.


## 2026-12-04 — Tracepath released and production-verified

- PR #57 merged as `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- Exact-head full CI Run `47234214805` passed, including all ten package Chromium suites, full-site browser regression, comparison CSP acceptance, Node tests, Registry clean-consumer install, ZIP/SHA-256 and Worker dry-run.
- Production online acceptance Run `47234463346` passed against the exact deployed SHA and verified 68 routes, canonical URLs, sitemap, robots and same-origin frame policy.
- Catalogue baseline is 14 entries: 10 runnable packages and 4 concept briefs. Tracepath is the tenth runnable package.
- Next development should continue with buyer-first detail-page refinement and comparison evidence quality, then validate the next product demand before expanding the package count.


## 2026-12-04 — Package Schema and rights alignment

- Replaced the stale conceptual schema note with the actual canonical `schemas/package-manifest.schema.v1.json` v1.0.0 contract. Clarified catalogue projection versus portable package manifest, evidence vocabulary, provenance fields, rights semantics, ZIP/Registry/Agent Skill adapters and migration rules.
- Updated the rights matrix from eight to ten runnable packages, adding FORMA Modular Desk Configurator and Tracepath. All ten remain All Rights Reserved with `commercialLicense: not granted`.
- Updated Agent Skill and commercial strategy documentation: the Skill is shipped and CI-verified; MCP/CLI remain deferred until repeated real workflows justify them; payment remains blocked on approved rights and buyer evidence.
- Marked FORMA's ninth-package brief as released and production-verified.
- Next development focus: inspect and refine all ten buyer journeys and the comparison workspace against the now-complete package catalogue. Do not add another product or payment system until real buyer feedback and rights clearance justify it.


## Second-pass product experience — 2026-12-04 (completed in PR #67)

- Give each runnable detail page a product-specific art direction derived from its catalogue visual brief; preserve the actual runnable demo, product facts and rights disclosures.
- Elevate runtime, declared dependencies, production handoff task count and manifest data handling into the selected-product comparison summaries, before the long engineering matrix.
- Extend the asset audit so package-manifest provenance and the central ledger cannot silently drift; continue to fail closed on unreviewed assets, dependencies and rights.
- Keep Package Schema v1.0.0 and Agent Skill stable. MCP/CLI remain deferred; no checkout, commercial licence or paid distribution is enabled.


- PR #67 merge: `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; exact-head CI Run `47325297482` passed.
- Production online acceptance Run `47325603095` passed 70 routes and confirmed the deployed source SHA.


## Current execution checkpoint — 2026-12-04

PR #69 is the active consolidated batch after PR #67. Its exact head passed full CI Run #350, including all ten package browser suites, ten desktop/mobile detail-page checks, buyer-comparison Chromium acceptance, ZIP/SHA-256 packaging, clean Registry consumer installation and evidence upload. The comparison decision summary is being tightened to expose package-declared dependencies, buyer prerequisites and production integration work as three separate decisions. Do not infer production deployment from CI. A prior Cloudflare preview build failed on an intermediate commit; require a successful preview for the final PR head and verify the deployed source SHA and public routes after merge.

**Release boundary:** Package Schema v1.0.0 and Agent Skill remain unchanged. MCP/CLI distribution stays deferred. All ten package rights remain All Rights Reserved; no commercial/external-use/client-delivery permission, checkout or paid download is enabled. Do not dispatch source-release workflows without verified signed publisher/rightsholder approval.


## 2026-12-04 — PR #69 buyer decision batch: exact-head CI passed, Cloudflare build blocked

- Active PR: https://github.com/yqh-core/blueprint-atlas/pull/69; branch `feat/detail-structure-comparison-supply-chain`; exact head `743b200c66d2cff5395e0506cac1b02720b45e0b`.
- GitHub Actions CI Run #352 (`47346701068`) completed successfully. Its single `verify` job passed syntax/tests/build/HTTP smoke, schema/catalogue/provenance/workflow audits, Worker dry-run, all ten package Chromium suites, the full-site browser suite, ten product detail desktop/mobile layout checks, buyer-comparison CSP/interaction checks, ZIP/SHA-256 packaging, clean Registry consumer installation and evidence upload (78 files).
- Detail layout audit: ten distinct product identities, eight computed desktop grid compositions and 20 responsive screenshots. The full-site Chromium suite reported ten buyer-fit/production-handoff detail journeys and no horizontal overflow or page errors. The comparison browser suite asserts 10 selectable kits, 16 comparison dimensions, 3 selected-product summaries and separate package dependencies, buyer prerequisites and production integration fields; differences-only, selection limits, empty state and 390px layout are exercised.
- **Cloudflare gate is not green:** Cloudflare Workers Builds check run `145088523403` for this exact head failed (build ID `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`). The check has no annotations or diagnostic text and produced no preview/deployment URL. The earlier Cloudflare PR comment refers to an older commit and is not evidence for this head. Do not merge or claim online acceptance.
- The CI Wrangler dry-run succeeded but does not test Cloudflare's remote Workers Builds configuration, credentials, Preview command or actual deployment. The current production baseline remains PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; production online acceptance Run `47325603095` verified that exact deployed SHA across 70 routes. It does not validate PR #69.
- Next gate: inspect Cloudflare Workers > blueprint-atlas > Deployments > View Build History for build `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`; resolve the actual remote build/preview failure, rerun against the unchanged exact PR head where possible, verify a preview URL and run the deployed smoke against its exact source SHA. If the Cloudflare project is configured for production-branch-only builds, enable and configure Worker Previews / `npx wrangler preview` before treating the PR preview gate as satisfied. This account-level setting cannot be inspected or changed through the connected GitHub repository tools.
- No production deploy, merge, public release or commercial authorization was performed. Package Schema v1.0.0 and Agent Skill remain unchanged; all ten packages remain All Rights Reserved and `commercialLicense: not granted`.


## 2026-12-05 — Ongoing ownership in the buyer path

- The ten runnable product records now distinguish initial production handoff from the ongoing business, product, engineering and operations ownership required after launch.
- Generated detail pages and Markdown briefs show the same responsibilities; the compare workspace contains 17 grounded dimensions across five groups.
- Browser acceptance was extended to assert the new navigation anchor and ownership section. A stale 13-link count was corrected to 14 after Run #366 identified it; next exact-head CI must verify the fix.
- Do not present this responsibility guidance as staffed maintenance, on-call support, service-level commitment or a price estimate.
- Next: continue provenance/asset integrity traceability and buyer-facing implementation clarity. Keep PR #69 open, no production changes and all commercial rights closed until explicit approval.


## 2026-12-05 — Shared media integrity records

- Pinned Git blob SHA-1 identifiers for all 11 shared media files in the central provenance ledger.
- The CI asset audit now recomputes object identifiers from raw bytes and verifies optional byte-length metadata; unexplained content drift fails the gate.
- This is file identity/change detection only. It does not establish ownership, third-party licence coverage or permission to distribute assets. Publisher attestation remains a separate closed gate.


## 2026-12-05 — Licence-text traceability

- Pin the exact root and package-specific licence text in the provenance ledger and verify those bytes in CI.
- Preserve existing per-package warnings and root All Rights Reserved status. The proposed licence tier matrix remains an internal draft and not a customer-facing entitlement.
- A hash validates which text was reviewed; it is not legal advice, proof of authority or a grant of permission.


## 2026-12-05 — Package source inventory

- Maintain a file-level Git object inventory for all 123 tracked files under the ten runnable package directories.
- CI rejects missing, extra, duplicate, unsafe or content-modified package files unless the inventory is intentionally updated with the implementation batch.
- The file manifest is a repository integrity/provenance aid, not proof of copyright ownership. Publisher attestation and third-party rights review remain separate release gates.


## 2026-12-05 — Source manifest and release gate regression tests

- Corrected the recorded Git Tree SHA for the 123-file source snapshot; keep commit and tree identifiers as distinct fields.
- Added Node regression tests that validate the source manifest's exact ten-package inventory and the release authorisation script's denial cases using disposable fixtures.
- The authorisation test's positive fixture does not change live rights; production manifests remain not granted. Keep all actual release and payment paths blocked until publisher attestation and owner-approved licence text are present.


## 2026-12-05 — Source-to-archive verification

- Verify the exact source inventory before creating each ZIP and again after extracting it; fail on extra/missing files or byte/Git blob drift.
- Bind release manifest package entries to the exact source inventory with per-package SHA-256 digests and keep the ZIP SHA-256 as a separate archive identity.
- Keep source access, archive generation, checksums and rights authorization as separate gates. No release rights are implied by integrity metadata.


## 2026-12-05 — Evidence-backed release approval

- Release tooling now requires an existing JSON record under `rights/approvals/`, not arbitrary text.
- CI binds the approval to source inventory commit/tree/files digest, root/package licence files, shared assets, package IDs and per-package rights.
- No actual approval record exists. The template is pending and cannot unlock release. Human/legal review of underlying evidence remains required; no cryptographic signature verification is claimed.


## 2026-12-05 — Approval-to-release-manifest binding

- Preserve the distinction between ordinary CI artifacts and authorized distribution. Routine CI must carry no approval claim; formal workflows must pass the validated rights-owner record into the release manifest.
- Store the approval record's ID, path, timestamp, licence version, SHA-256/Git blob identities and exact source inventory binding in the release manifest.
- Keep manual releases gated on the evidence-backed validator; do not dispatch the workflow until a genuine approval record and owner attestation exist.


## 2026-12-05 — Release manifest fixture correction

Run #378 found and localized a declaration-order bug in the approved-rights manifest branch. The source-inventory package ID list is now initialized before either the approval or archive-count logic uses it. No release gate has been relaxed; verify on the next exact head.


## 2026-12-06 — Stage-gated commercial and private delivery program

The current authoritative long-term plan is `docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md`. It supersedes older high-level sequencing where it conflicts with the latest commerce implementation.

Current sequence:
1. Rebase and finalize PR #78 atomic D1 payment/order/grant settlement against current main, then exact-head CI/Preview and merge.
2. Complete PR #80 account-owned reads, trusted session-to-licensee contract, refund/dispute/chargeback recovery, audit/outbox, download-history and R2 integrity adapters. Require a new exact-head run after the suspended-grant schema/validator alignment.
3. Rebase PR #80 onto merged PR #78/main; resolve comments and only then merge.
4. Keep all production routes/bindings/checkout/download closed until publisher rights, seller entity, settlement country, tax, consumer/refund terms, privacy and support are independently verified.
5. Then implement provider-specific session/webhook adapter and authenticated private R2 Worker delivery; keep payment-provider selection after seller/payout/tax review.
6. Continue package buyer-decision refinement and provenance/asset clearance from existing package roadmap; do not redo already-completed work.

Evidence distinction remains mandatory: CI validates code, not legal ownership or commercial permission. The absence of legal facts is an explicit external gate, not a reason to stop independent engineering.

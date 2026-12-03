# Continuity Handoff — read first

Updated: 2026-12-02

## Project identity
- Product: Blueprint Atlas
- Repository: https://github.com/yqh-core/blueprint-atlas
- Default branch: main
- Product thesis: evidence-led build-to-ship blueprint library for AI-assisted websites.
- Competitor reference: https://vibefather.ai/
- Hosting direction: Cloudflare-first; no production deployment is confirmed.

## Verified remote state
- Public repository exists; GitHub connection has admin/push permission.
- Main source import commit: 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- PR #2 (operating system, commercial strategy, competitor research and corrected continuity docs) merged; merge commit 2f9b5b719570fdda5a26a019e241239f815e0623. Its GitHub Actions CI passed.
- PR #1 (JSON Workbench source kit) merged; merge commit e9b1d930bd4439285a0bdd350429672caeef4de5.
- Dedicated JSON Workbench Chromium acceptance test passed in GitHub Actions Run #11 on Ubuntu 24.04: https://github.com/yqh-core/blueprint-atlas/actions/runs/46872910113.
- Package automated evidence is recorded in blueprints/json-workbench/manifest.json. Human review and real-user evidence remain pending.
- PR #3 (first live package catalogue integration) merged as b6c56ac7b1d3aeff8d68ba7bcf5389b2085385b8. GitHub Actions Run #22 passed on its final head revision.
- PR #4 (multi-tag AND and evidence filters) merged as 12af2267bfa68ff5583b6c1dd799c398909fe606. GitHub Actions Run #32 passed 9 unit tests, 10 HTTP smoke routes and both Chromium suites.
- PR #5 (Cloudflare Pages release readiness and deployed smoke tests) merged as 4080916b3b196c2f2e181ae2034f0e0e117fdd98. GitHub Actions Run #40 passed 12 Node tests, 10 HTTP routes, both Chromium suites and uploaded desktop/mobile screenshot evidence.
- PR #7 (Micro-SaaS Marketing Kit) merged by squash as `b217e33ed5f390ff4ef20ef4b8983cedef600b90`; exact PR head `b621399bfb4443c5045e49fc2944faed2221046b` passed Actions Run `46901394560`.
- PR #8 (Service & Agency Lead Generation Kit) merged by squash as `f52e3b52c72e25242cc3900b102c4df7364fa64e`; exact PR head `b0736eeb7e4341bec2c0c936257684f4aba74fd6` passed Actions Run `46902760666`.
- PR #6 (Developer Tool Launch Kit) merged by squash as `071735ac98f533385839c5eabca0e7f023ebcac0`. Exact PR head `e35023c3086bd18b91f48e237776ab9a7d1200e2` passed GitHub Actions CI Run `46883116409` (single verify job, 64 seconds). The preceding Run #55 also recorded 13 Node tests, 15 HTTP smoke routes, JSON Workbench Chromium acceptance, four-page Hookscope Chromium acceptance and full-site Chromium regression.
- Developer Tool Launch Kit manifest and catalogue both record automated-verified; human visual review and real-user evidence remain pending. The webhook inspector is a local simulation, not a production webhook service.

## Current product state
- Eight catalogue entries remain concept-level starter specifications.
- JSON Workbench and Developer Tool Launch Kit are merged runnable packages with prior automated-verified evidence.
- Micro-SaaS Marketing Kit (SignalDesk) is merged and automated-verified by PR #7 / Run 46901394560.
- Service & Agency Lead Generation Kit (Northline Studio) is merged and automated-verified by PR #8 / Run 46902760666.
- Main now includes the catalogue card, evidence label, detail-page live demo/source links, a static demo route at /blueprints/json-workbench/, build inclusion and HTTP smoke checks.
- Search, category filters, 12 multi-select AND quick tags, evidence filtering, sorting, prompt copy and local Markdown brief generation are implemented.
- No account, database, AI inference, checkout, paid download entitlement, CLI, MCP or production deployment exists.
- Cloudflare Pages Git-integration setup instructions and a tested post-deployment smoke command are in the repo. The Pages project itself is not connected yet.
- No real-user usage, conversion or revenue evidence is available.
- Commercial use rights are not granted by the current JSON Workbench license note.

## Current release tooling
- Cloudflare Pages Git integration is the selected hosting path; do not use Wrangler Direct Upload.
- Cloudflare Pages build settings: root /, Node 22, build command npm run check, output dist, production branch main.
- Post-deploy verification: npm run smoke:deployed -- https://YOUR-PAGES-URL.
- The one-time Cloudflare GitHub App authorization/project connection remains outstanding.

## Current branch implementation
- The latest merged release is PR #7; current feature work is on `feat/service-agency-leadgen-kit`.
- Changes include src/catalog.mjs, src/app.js, index.html, styles.css, scripts/build.mjs, scripts/smoke.mjs, scripts/structure.mjs, scripts/browser-check.py, test/catalog.test.js, README and project docs.
- Package and full-site automated checks pass. Run #22 passed 7 Node tests, 10 HTTP smoke routes, the package Chromium suite and the full-site Chromium regression.

## Next best task
1. Complete the Service & Agency Lead Generation Kit PR using one exact-head CI result; do not poll superseded runs.
2. Next product priority: prompt-to-demo reproducibility and package ZIP/source export; avoid expanding catalogue volume until these differentiate the product.
3. Keep Cloudflare Pages Git integration as the release-enablement task; no production URL is verified yet.
4. After Pages authorization, verify preview/production URLs and run the deployed smoke test.
5. Keep human visual review, rights review and real-user evidence distinct from automated checks.

## Product and engineering rules
- Keep main releasable; use short-lived branches and coherent commits.
- Do not copy competitor code, text, brand, screenshots, images or distinctive layouts.
- Distinguish concept, built, automated-verified, human-reviewed and user-observed evidence.
- Do not claim revenue, users, rankings, performance or compatibility without traceable evidence.
- Automate routine checks; human review remains necessary for design, originality, rights and buyer fit.
- No paid offer until license, seller jurisdiction, payment provider, refund/support and entitlement flow are ready.
- A green GitHub Action is not a production deployment. Verify the target URL after release.

## Research and operating documents
- docs/COMPETITIVE-RESEARCH.md
- docs/COMPETITIVE-RESEARCH-ADDENDUM.md
- docs/VISUAL-BENCHMARK.md
- docs/PRODUCT-STRATEGY.md
- docs/COMMERCIAL-STRATEGY.md
- docs/OPERATING-SYSTEM.md
- docs/ROADMAP.md
- docs/PROGRESS.md

## Start a new session
Read README.md, this file, docs/ROADMAP.md and docs/PROGRESS.md. Then inspect open PRs and current GitHub Actions before changing code. Treat GitHub as the source of truth.


## 2026-12-02 — Micro-SaaS Marketing Kit feature batch

- Branch: `feat/micro-saas-kit-batch`, based on main `f25cd4c0f006da78f68bda9a393a825de2a115cc`.
- Added five-page SignalDesk package and integrated it into catalogue, static build, HTTP smoke and Chromium acceptance.
- Product count: 11 catalogue entries, 8 concepts and 3 runnable packages; third package evidence depends on exact-head CI.
- Next package after merge: Service/agency lead-generation kit.
- Working cadence: one coherent batch, one consolidated commit, one PR and one exact-head CI result. Do not poll cancelled or superseded runs.


## 2026-12-02 — Micro-SaaS merged; Service/Agency next slice

- PR #7 merged as `b217e33ed5f390ff4ef20ef4b8983cedef600b90`.
- Exact PR head `b621399bfb4443c5045e49fc2944faed2221046b` passed Actions Run `46901394560`; all Node/build/smoke and four browser suites including Micro-SaaS passed.
- Main now has 12 catalogue entries: 8 concepts and 4 runnable packages.
- Next strategic task: GitHub Issue #9 — reproducible source distribution (versioned ZIP + SHA-256 + registry prototype). Issue #10 tracks branch protection and removal of duplicate post-merge CI after required checks are verified.


## 2026-12-02 — Current handoff after PR #8

- Main commit: `f52e3b52c72e25242cc3900b102c4df7364fa64e`.
- Four runnable blueprint packages are merged and automated-verified; eight remaining catalogue entries are concept specifications.
- PR #7 exact-head CI Run `46901394560` passed. PR #8 exact-head CI Run `46902760666` passed. The current main-push CI after merge was not polled; the PR head is the validated release gate.
- Next priority: Issue #9 (versioned source distribution, ZIP + checksum, shadcn GitHub registry prototype, then Agent Skill). Next CI governance task: Issue #10 (verify main branch protection before removing duplicate push-to-main full CI).
- Workflow discipline: one complete product slice per PR, one final exact-head CI result, no repeated polling of stale runs. Keep human visual review and real-user evidence distinct from automation.


## 2026-12-02 — P4 source distribution prototype in progress

- Active branch: `feat/blueprint-source-distribution`, based on main `cb182520b7a337b4921716a0550abc314682b066`.
- Root `registry.json` contains one shadcn `registry:item` for each runnable package; `scripts/generate-registry.mjs` keeps it in sync with manifests and package files, while `scripts/validate-registry.mjs` checks schema shape, safe targets and complete file coverage.
- `scripts/package-blueprints.mjs` creates versioned ZIPs and SHA-256 sidecars, verifies archive integrity, extracts each kit and validates its manifest/entrypoint. CI runs the existing browser suites against the extracted ZIPs.
- CI pins shadcn CLI 4.23.1 to build the registry and dry-run/install the Service/Agency item in a clean temporary project.
- `.github/workflows/release-blueprints.yml` publishes all package ZIPs/checksums from an immutable `blueprints-v<version>` tag. No tag/assets/download CTA exist yet.
- Next: exact-head PR CI; if green, merge; create shared `blueprints-v0.1.0` release; then add download links only after verifying release assets/checksums. Agent Skill follows; remote MCP remains deferred.


## 2026-12-02 — P1 merged; P2 visual/product batch active

- Main after P1: `c76293bdb69ee30774dab8ae846d5622c03187d9` (PR #11 merged).
- PR #11 exact-head CI Run #76 (`46907020253`) passed all steps, including package ZIP/SHA-256, clean extraction, shadcn registry dry-run/install, four package browser suites and full-site browser regression.
- P2 active branch: `feat/blueprint-visual-product-experience`.
- P2 code batch updates homepage proof/metrics, labels concept mockups honestly, prepares actual Playwright demo screenshots for four runnable packages, and expands package details with runtime requirements and direct README/PROMPT/DESIGN/manifest/licence/test/changelog links.
- Next: run one full CI on the completed P2 batch; download its browser-evidence artifact; commit the four desktop screenshot assets under `assets/previews/`; add image-load assertions; then run the final exact-head CI once and merge if green.
- P1 caveat: Release workflow is committed, but no immutable GitHub Release/tag/assets have been published yet. Do not add download CTAs until release assets and SHA-256 are verified. The current GitHub tool integration does not expose tag/release creation.
- Do not poll intermediate heads. Run CI only after all P2 code/docs changes and screenshot capture are ready.


## PR #12 — P2 visual/product experience

- PR: https://github.com/yqh-core/blueprint-atlas/pull/12
- Branch: `feat/blueprint-visual-product-experience`
- Head before this continuity update: `7366e79ddc31100b7f766486fffb73ed253891bb`
- Batch scope: homepage proof and metrics; concept-vs-runnable preview labels; real Playwright screenshot capture for four runnable packages; package runtime and file-level documentation links; visual detail layout; competitive research and reusable quality playbook.
- CI has not yet been confirmed for the PR head. Do not infer success from PR creation. The next meaningful code action is one final screenshot capture/asset materialisation batch, then one exact-head CI.


### PR #12 screenshot asset and verification update
- Added `assets/previews/runnable-kits.svg`: a compact 2×2 sprite of four real browser captures (JSON Workbench, Hookscope, SignalDesk, Northline Studio). Provenance and viewport details are in `assets/previews/README.md`.
- Catalogue now crops the correct sprite quadrant for each runnable package. The build requires the asset; the full-site browser check verifies all four preview backgrounds and all seven direct package-document links.
- The first two captures were made locally with Playwright 1.57.0 from the exact v0.1.0 package archives; Hookscope and Northline captures came from CI Run #76 with Playwright 1.56.0. PR #12 CI is configured to regenerate all four captures with pinned Playwright 1.56.0 for a consistent final evidence set.


### PR #12 run #87 diagnosis and final batch
- Run #87 failed only at the full-site browser assertion for evidence summary text: the UI correctly emitted `8 CONCEPTS · 4 CI-VERIFIED KITS`, while the test still expected the retired `automated-verified` label.
- All earlier stages passed: syntax/tests/build/HTTP smoke, all four package ZIP + SHA-256 checks, clean shadcn registry dry-run/install, and all four package browser acceptance suites.
- Corrected the test expectation; full-site browser check now decodes the embedded SVG screenshot asset and verifies 480×342 dimensions; detail checks verify seven direct source-file links.
- Replaced mixed-version preview images with four desktop captures from Run #87, pinned Playwright 1.56.0 / Chromium 141.0.7390.37. Updated asset provenance.
- Screenshot layout now fills card preview surfaces without inner padding distortion.
- Final PR #12 head after these changes must receive one complete green CI before merge. Avoid further code edits unless that run demonstrates a concrete defect.


### PR #12 Run #90 — stale summary expectation
- Run #90 again passed every stage through the four package Chromium suites.
- The full-site test had one remaining stale expectation: it required the word "built" even when there are zero built-only entries. The product correctly displays `8 concepts · 4 CI-verified kits`.
- Updated the assertion to require the meaningful concept and CI-verified categories only. The screenshot asset decode and direct package-file link checks remain in the same browser suite.
- No further changes planned before final exact-head validation.


### PR #12 final quality and rights batch
- Run #91 failure was a Playwright strict-mode test issue: the generic GitHub-link locator matched eight valid links after adding direct package-file links. The assertion now checks the first package link, and a dedicated rights note/root licence link is tested.
- Each runnable package detail now states the All Rights Reserved / no external-use boundary explicitly. Root and package-specific licence documents remain linked.
- New `docs/LICENSING-MATRIX.md` records the current restriction and future licence decisions. No paid or commercial rights are implied.
- CI action majors upgraded to Node 24-compatible versions (checkout@v7, setup-node@v7, setup-python@v7, cache@v6, upload-artifact@v6). Node 22 remains the project runtime.
- Run one final exact-head CI; merge only if all stages pass.


### Standalone package licence correction
- Each of the four package LICENSE.md files now embeds the exact root All Rights Reserved licence text. This fixes the prior reference-to-root-only gap for standalone ZIP/registry consumers.
- `scripts/package-blueprints.mjs` now asserts that every package LICENSE.md includes the root licence text before creating a ZIP. A future root licence change therefore fails packaging until all package copies are updated.


### PR #12 Run #101 — case-sensitive assertion correction
- Run #101 passed all stages through the four package Chromium suites, including package archive licence self-containment and registry installation.
- Full-site browser test failed only because the assertion lowercased the displayed rights note but searched for a capitalised phrase. The disclosure is present; the test compared mismatched casing.
- Corrected to compare lowercase on both sides and emit the actual text on failure. No product-code change.
- Do not edit further unless the final exact-head CI demonstrates a real defect.


## Current handoff — 2026-12-02 (main)

**Main commit:** `bf00cc12a171d154948c79eb383440b1b3f8a758`  
**Latest merged delivery:** PR #12 — P2 visual/product experience + P3 detail foundation  
**Final CI:** Run #102 (`46915136819`) green  
**Evidence artifact:** `15624392521` (desktop/mobile site + methodology screenshots, four package screenshots, four ZIPs and SHA-256 sidecars)

### Completed
- P1 engineering: four versioned source ZIPs, extraction checks, SHA-256 sidecars and clean-project shadcn Registry installation pass. Each package LICENSE.md now includes the exact root All Rights Reserved text; packaging fails if it drifts.
- P2: home metrics/proof copy accurate; four runnable kits show actual browser screenshots; concept cards labelled as concept/layout studies; desktop/mobile layouts checked.
- P3 foundation: package details include audience/outcome, runtime, source package contents, direct README/PROMPT/DESIGN/manifest/LICENSE/TESTING/CHANGELOG links, evidence, limitations and explicit rights boundary.
- Competitive and reusable method: VibeFather/SaaSFrame/Framer/Cruip research; Product Quality & Presentation Playbook; licensing matrix; updated operating method and commercial strategy.
- CI: Node24-compatible first-party Actions majors; Playwright 1.56.0 Chromium cache hit (~267 MB, ~3 sec restore); full exact-head CI passed.

### Open gates — do not misrepresent as complete
1. **P1 public release:** immutable GitHub Release/tag and downloadable ZIP/checksum assets are not published. The connected GitHub integration only exposes GET for release/tag refs, not creation. No download CTA is enabled.
2. **External-use licence:** root repository is All Rights Reserved. No personal, commercial, client-work, redistribution or resale rights are granted. The licensing matrix records decisions required; legal approval is still needed.
3. **P4 Agent Skill/MCP/CLI:** defer until release and licence boundaries are approved. Start with one thin Skill consuming the versioned package manifest; no MCP/CLI until demand justifies maintenance.
4. **P5 commercial:** no paid offer, checkout, account or entitlement system. Validate licence and one-off kit demand before implementation.
5. **Issue #10 CI governance:** keep `push main` safety trigger. Branch-protection read returned 403 from the integration; do not remove the main-push trigger until required checks and direct-push restrictions are independently verified.

### Next action
Resolve the P1 release-write and licence gates. Once approved, publish the immutable v0.1.0 package assets, then implement the first Agent Skill. Do not start payment/marketplace work before rights and demand are validated.


## 2026-12-02 — Current handoff: first Agent Skill implementation

- Main baseline: `f235d5f0f4907d12ad05edda27c27979432d8223`.
- Active branch: `feat/agent-skill-package-schema`.
- Added `skills/blueprint-atlas/SKILL.md` as the first lightweight Agent Skill. It covers discovery, manifest compatibility, rights checks, implementation briefing, verification and traceable handoff.
- Added shared JSON Schema contract `schemas/package-manifest.schema.v1.json`, version 1.0.0.
- Added `scripts/validate-package-manifests.mjs` and `npm run package:schema:check`; the command is included in `npm run check` so the existing single CI job validates the package contract and Skill frontmatter.
- Added `docs/AGENT-SKILL.md` and `docs/LICENCE-TIERS-PROPOSAL.md`.
- Release workflow now uses Node 24-compatible Actions majors and explicitly refuses release while any package still declares `commercialLicense: not granted`.
- The current root licence remains All Rights Reserved. Proposed Personal, Commercial Single-Project, Client Delivery, Agency and Extended/OEM tiers are design proposals only; no rights have been granted. Do not enable downloads/purchases or create a release until licence text and package provenance are approved.
- Existing CI cadence remains unchanged: one PR, one exact-head CI run, no polling superseded runs. Main push safety trigger remains.

### Next best action
Complete the Skill/schema CI batch, merge if green, then resolve the actual rights-owner decisions and legal review. Once approved, use the existing release workflow from main to create immutable v0.1.0 assets and verify each ZIP/checksum. Do not start MCP/CLI until repeated user demand is evidenced; do not start payment systems before a one-off purchase test.


## 2026-12-02 — PR #13 merged; first Agent Skill complete

- Current main merge commit: `dacc2275c6f61fa72b91d033b35a74cfa09eaedd`.
- PR #13: https://github.com/yqh-core/blueprint-atlas/pull/13 — merged.
- Exact-head CI Run #108: https://github.com/yqh-core/blueprint-atlas/actions/runs/46917776352 — passed. The single verify job completed syntax/tests/build/HTTP smoke, all four ZIP/SHA and clean extraction checks, shadcn clean-project installation, all four package Chromium suites, full-site Chromium regression and evidence upload.
- First Agent Skill: `skills/blueprint-atlas/SKILL.md`.
- Shared package schema: `schemas/package-manifest.schema.v1.json`, v1.0.0; dependency-free contract checks are part of `npm run check`.
- Release workflow is hardened and intentionally blocks while any package declares `commercialLicense: not granted`.
- Licence tier proposal exists, but root `LICENSE` remains All Rights Reserved. No personal, commercial, client delivery, agency, redistribution or resale rights are currently granted.

### Next best action
1. Complete owner decisions and qualified legal/provenance review for the Personal, Commercial Single-Project, Client Delivery, Agency and Extended/OEM tiers.
2. After approved licence text is included in package archives/manifests, trigger the existing release workflow from main and verify all four immutable ZIP/SHA-256 assets.
3. Only after release, measure real install/use/support demand; build MCP or CLI only if the Skill/ZIP path proves insufficient.
4. Validate a one-off paid pilot before implementing accounts, hosted checkout, webhook entitlements or download controls.

Do not describe the draft licence as permission, the CI artifact as a permanent release, or a green CI run as a production deployment.


## 2026-12-02 — Commercial experience and Agent onboarding batch

- Latest main before this batch: `36a2990bd8469c3f5cb9d676a3829681a16acd80`.
- Active PR branch: `feat/agent-onboarding-shareable-blueprints`.
- Competitive research refreshed against the live VibeFather site, its `/ai` integration guide and public integration repository; compared with SaaSFrame, Framer Marketplace, Cruip and the open-source Vercel Skills CLI.
- Added `docs/COMMERCIAL-SITE-BENCHMARK.md` with the competitor journey, Atlas gap analysis, staged product backlog and reusable design/delivery rules.
- Homepage now includes an Agent Skill onboarding section with the tested Skills CLI command and a copy action; main and mobile navigation plus footer link to it.
- Blueprint detail dialogs now have a share action that copies a stable `?blueprint=<id>` URL; loading the URL opens the matching detail dialog.
- Browser acceptance suite extended for share-link copy, direct deep-link loading and Agent Skill onboarding.
- CI remains one verify job, Ubuntu 24.04, Node 22 project runtime, Node 24-compatible Actions, 15-minute timeout, PR concurrency cancellation and cached Playwright Chromium. No extra matrix or workflow was added.
- Public Release and all external-use rights remain blocked. Licence tier proposal is not operative; owner approval and qualified legal/provenance review are required.

### Next
1. Finish exact-head automated CI for this coherent PR and merge only if all checks pass.
2. Next product slice: generate dedicated crawlable detail pages with unique title/description/canonical metadata and preserve the modal as a fast in-page preview.
3. Verify the Agent Skill installer from a clean consumer project; document supported agent setup and version pinning.
4. Resolve owner licence decisions, then publish versioned ZIP/SHA-256 Release assets.
5. Validate one-off purchase demand before building checkout, accounts or entitlements.


## 2026-12-02 — Dedicated crawlable blueprint pages (active branch)

- Branch: `feat/crawlable-blueprint-detail-pages`, based on PR #14's Agent onboarding/share-link changes.
- Added generator `scripts/generate-blueprint-pages.mjs`; build creates `/blueprint/<id>/` static routes from `src/catalog.mjs` and the canonical prompt builder.
- All 12 entries receive detailed pages. Four runnable packages are indexable; eight concept briefs are `noindex,follow` and visibly marked as not runnable.
- Pages contain unique metadata, Open Graph fields, JSON-LD CreativeWork, outcome, audience, conversion path, features, page map, stack/runtime, quick-start steps, full prompt, package file links, evidence, rights, risks, variables, FAQ and related blueprints.
- Homepage detail modal links to the full static page; prompt and share actions work without requiring a server API.
- Build emits canonical URLs, sitemap.xml and a sitemap line in robots.txt only when `SITE_URL` is supplied. Production URL is not yet verified; do not invent one.
- Smoke tests cover all 12 routes, unique titles, metadata, JSON-LD, prompt/share elements and index/noindex status. Playwright covers runnable and concept page behaviour, prompt/share copy, desktop/mobile overflow and screenshots.
- Added reusable standard `docs/DETAIL-PAGE-SYSTEM.md` and refreshed the VibeFather benchmark, including a live detail-page and pricing review.

### Next
1. Finish this branch's exact-head CI; merge only if all package, site, SEO route and browser tests pass.
2. Run the Skills CLI installer in a clean temporary consumer project and verify the Skill is discovered and installed.
3. Connect Cloudflare Pages Git integration, then set `SITE_URL` to the verified production origin and validate sitemap/canonical URLs.
4. Resolve owner licence decisions and provenance review; only then publish immutable ZIP/SHA-256 Release assets and paid offer.


### PR #15 validation note — 2026-12-02

- PR #14 closed as superseded; PR #15 consolidates Agent onboarding, share links and generated detail pages in one PR against main.
- The initial full-site browser failure was a strict locator ambiguity (`.agent-copy` matched both a container and its button); fixed by selecting `[data-copy-command]`.
- Intermediate workflow YAML was malformed during an automated edit; it has been reconstructed from the known-good main workflow, with the clean-project Skills CLI install and test-only `SITE_URL` steps restored.
- Do not merge until PR #15's latest exact-head CI has one complete green verify job, including clean Skill installation, generated sitemap/canonical checks and desktop/mobile detail-page browser tests.


### PR #16 final trigger note

- PR #16 is the sole active release candidate. PR #14 and #15 are closed as superseded.
- Final head includes the corrected clean-consumer Skill install step and valid single-job workflow reconstructed from main.
- Exact-head Actions check must pass before merge; if GitHub does not create a PR run, use a new synchronized head commit rather than repeatedly polling old/cancelled runs.


### PR #17 handoff — authoritative active candidate

- Active PR: https://github.com/yqh-core/blueprint-atlas/pull/17
- Active branch: `feat/blueprint-atlas-final`; PR #14, #15 and #16 are closed as superseded.
- This branch is a one-commit consolidation based directly on main, containing the complete Agent onboarding, share links, 12 static detail routes, sitemap/canonical generation and reusable documentation.
- CI workflow was reconstructed from known-good main and is syntactically complete. It contains `workflow_dispatch`, the pinned clean-project Skills CLI install, test-only `SITE_URL`, all package tests, HTTP smoke and Chromium desktop/mobile regression.
- No Actions run/check is visible for the current PR #17 head yet. Merge is blocked until exact-head CI is green. If PR automation does not trigger, run it manually: repository → Actions → CI → Run workflow → branch `feat/blueprint-atlas-final` → Run workflow.
- Once green, merge PR #17; then connect Cloudflare Pages and set the verified production `SITE_URL` before treating sitemap/canonical URLs as production-ready.


### Latest CI finding

- The generator created all 12 routes; unit tests, structure, syntax and build passed. The smoke test stopped only because the Service & Agency title is HTML-escaped (`&amp;`) while the assertion expected a raw ampersand. The assertion is corrected to compare escaped output. Re-run the full exact-head CI; no merge until all stages are green.


## 2026-12-03 — Current handoff and operating correction

- Repository scope: Blueprint Atlas only.
- Active PR: #17, feat/blueprint-atlas-final, base main; PR is open and unmerged.
- Latest known head at start of this batch: cc185dd761b7c935fdb1cb5b55331b7980439649. It fixes the site browser test to track new clipboard writes rather than a stale clipboard value.
- Manual run #122 was on the previous branch head and failed at the Agent Skill copy assertion. A successful #121 was on main and is irrelevant to PR #17. No post-fix green result has been established.
- CI improvements in this batch: unify concurrency between PR and manual dispatch by head branch/ref; cancel obsolete head runs; cache pinned npx CLI packages; install Skill from the checked-out workspace (the exact PR code), not remote main.
- Keep one verify job: current runtime is roughly 1–2 minutes and does not justify matrix/sharding overhead. Preserve package, Registry, Skill, HTTP and Chromium checks.
- New operating standard: docs/DELIVERY-EFFICIENCY.md. Build one coherent product slice and push it in one batch; PR synchronize normally triggers CI; manual dispatch only when the exact-head PR run is absent. Do not poll intermediate heads or run main as a proxy for a PR.
- Competitive direction remains: VibeFather-grade detail pages and agent distribution, while retaining Atlas's own warm editorial visual identity. Improve product discovery, demos, source clarity, professional copy and user task guidance before adding speculative backend/payment complexity.
- Rights boundary unchanged: root licence is All Rights Reserved; proposed licence tiers are not grants. No public paid download or production deployment is claimed.

### Next execution block
1. Complete this CI/work-method commit as one atomic update.
2. Allow one automatic PR synchronize CI for the resulting exact head; inspect once after completion.
3. If green, merge PR #17. If red, fix the underlying failing test/product defect in one batch and rerun once.
4. Next product batch: audit all 12 detail pages against VibeFather's real detail-page journey and improve the four runnable kit pages first—demo prominence, outcome-first copy, deliverable preview, exact quick-start, troubleshooting and related-product discovery. Keep concept pages clearly noindex and non-runnable.
5. Continue with licence/release gate and verified Pages deployment only after their prerequisites are resolved.


## 2026-12-03 — Detail-page navigation and agent action batch
- Implemented a responsive in-page contents index for long detail pages, with stable anchors for every major buyer question and section.
- Desktop index remains visible while scrolling; smaller layouts use a compact grid.
- Agent Skill detail card now copies the install command in one click and reports the result.
- Browser suite covers all eight navigation links, a real anchor jump, and the copied command.
- Next: finish the broader product/detail batch before one exact-head full CI. Do not manually dispatch while PR synchronize CI exists.


## 2026-12-03 — Homepage hero evidence update
- Homepage hero now shows four actual browser-captured product previews instead of the abstract CSS mockup.
- Each tile deep-links to its own crawlable detail page; the 2×2 board adapts to mobile and retains Atlas's warm editorial identity.
- Chromium acceptance checks all four preview destinations and tile count. The evidence caption claims only runnable kits and browser checks.


## 2026-12-03 — Terminology and benchmark refresh
- Detail badge now says "CI verified", not "Automated verified". This is the precise evidence label; it does not imply human review, production deployment or real-user validation.
- Agent panel uses "Blueprint Atlas Agent Skill" instead of "open Agent Skill" to avoid confusion with the repository's All Rights Reserved licence.
- Competitive benchmark refreshed from current VibeFather homepage, real template detail page and pricing page; exact dated findings and implications are in docs/COMMERCIAL-SITE-BENCHMARK.md.

## 2026-12-03 — Authoritative handoff after PR #17 product-detail batch

- Repository: `yqh-core/blueprint-atlas`; active PR: [#17](https://github.com/yqh-core/blueprint-atlas/pull/17); branch: `feat/blueprint-atlas-final`; base: `main`.
- Previously inspected PR head: `e6a4b6037420907700338823d0ca5c2f0944592f` (8 commits; open, mergeable, not merged). This supersedes older head references such as `cc185dd` in earlier handoff entries.
- The PR includes homepage Agent Skill onboarding, shareable blueprint routes, 12 generated detail pages, per-page SEO/JSON-LD, responsive page navigation, a one-click Skill install command, and browser coverage. Four runnable packages are surfaced separately from eight concept briefs.
- Latest exact-head Actions lookup returned no workflow runs for either `pull_request` or `push`; combined commit status returned no checks. This is **missing verification evidence**, not a pass or a confirmed test failure. Do not merge until the exact current PR head has one complete green `verify` job. Do not use an older main/PR run as a substitute.
- CI architecture is already a single Ubuntu 24.04 `verify` job with Node 22, lockfile install, npm/npx/Chromium caches, branch-scoped cancellation, package/Registry/Skill checks, HTTP smoke and Chromium acceptance. Historical measured runtime is about 1–2 minutes; no evidence currently justifies a matrix or sharding. The waste to prevent is duplicate triggering and checking stale heads, not splitting the job.
- Operating policy: finish a coherent user-facing slice (implementation + copy + responsive states + automated acceptance + docs), commit once, let PR synchronization trigger CI, inspect one exact-head result, fix root causes in one batch, and rerun only for the new head. Manual dispatch is recovery-only when no exact-head run exists; never duplicate a queued/running PR check.
- Competitor benchmark: VibeFather's differentiating chain is multi-facet discovery → real live demo → exact prompt + DESIGN.md → source package → rights → Skill/MCP/CLI. Atlas should keep its own warm editorial identity and improve product usefulness rather than copy competitor assets or layouts.
- Next product slice after PR #17 merges: deepen the four runnable package detail pages with product-specific demo walkthroughs, prerequisites, expected output, exact setup/run commands, technical boundaries, troubleshooting and FAQs; improve related-kit discovery. Keep concept pages clearly non-runnable and noindex.
- Rights/release/deployment remain separate gates: root licence is All Rights Reserved; proposed tiers are not grants; no public paid download, checkout or verified Cloudflare production deployment is claimed.

## 2026-12-03 — PR #17 latest CI diagnosis and four-product guidance

- Sole active PR: #17, branch `feat/blueprint-atlas-final`. Always read the current PR head from GitHub; older SHA notes are historical only.
- Run #123 on `35c4a6217e562e3cf0b8f1380a37c42c7570d386` failed at full-site browser acceptance. Exact cause: Python Playwright `Page.wait_for_function() takes 2 positional arguments but 3 were given`; its second parameter must be supplied as `arg=...`.
- Fixed `scripts/browser-check.py` to pass the clipboard write count as keyword-only `arg`. All earlier Run #123 stages passed: clean Agent Skill install, Node/syntax/tests/build/HTTP smoke, ZIP/SHA checks, shadcn clean-project registry install, internal-doc exclusion and all four package Chromium suites.
- Four runnable catalogue entries now own product-specific `quickStartSteps`, `demoWalkthrough`, `technicalBoundaries` and `troubleshooting`. The static detail generator renders these fields. HTTP smoke asserts each page includes its own first instruction, boundary and troubleshooting answer.
- Detail-page section labels were clarified to avoid duplicate numbering after insertion of the new sections. The roadmap and detail-page system doc record this product contract.
- PR #17 still requires one complete green CI run on the final exact head before merge. Do not dispatch manually if automatic PR synchronization already created the run.
- Keep CI as one `verify` job. The measured duration is short; the failure was test API misuse, not queueing, runner saturation or matrix capacity. Batch remaining changes and do not add a retry or extra job to hide deterministic failures.
- P2 content is included in this consolidated PR. After merge, continue P3 discovery/conversion, P4 approved licence/provenance and immutable release, P5 Cloudflare Pages production verification, then P6 one-off purchase validation. No external-use licence or production deployment is currently claimed.


## 2026-12-03 — P3 discovery, live demos and exact-head CI repair

- Active repository: `yqh-core/blueprint-atlas`; active PR #17; branch `feat/blueprint-atlas-final`.
- Latest pre-P3 head: `f5629603e2638c086a038c13f01a8aa4df1ed4bc`.
- Run #131 passed clean Skill install, Node syntax/tests/build/HTTP smoke, all package ZIP/SHA checks, shadcn Registry consumer install, internal-document boundary, and four package Chromium suites.
- Run #131 failed only at full-site browser acceptance: the Agent Skill copy-command test timed out waiting for a clipboard write after clicking `#agents [data-copy-command]`. The page already has a dedicated button selector; bind the handler directly to that button rather than a duplicated `.agent-copy` class shared by wrapper and button.
- The next batch adds best-match relevance ranking, live category/tag counts under active filters, disabled zero-result facets, explicit clear-search/clear-all actions, actual runnable demo iframes, taxonomy chips and cross-category related recommendations.
- Browser and smoke checks are extended for these user journeys. The detail iframe is lazy-loaded and keeps an open-in-new-tab fallback.
- No CI pass is claimed for Run #131. Do not merge until a complete green run exists for the exact final PR head.
- The current workflow remains one Ubuntu 24.04 verify job with cached tools/browser and concurrency cancellation; no matrix or extra workflow is justified.
- P4 remains gated by an owner-approved licence and provenance review; P5 remains gated by a connected Cloudflare Pages Git integration and verified live smoke test; P6 remains a real one-off purchase-intent validation, not checkout engineering.


## P3 implementation state — 2026-12-03

- Current P3 implementation is committed on the branch after the prior baseline `f5629603e2638c086a038c13f01a8aa4df1ed4bc`; the implementation commit is `1105ca6ee32b0322a1516ea581ca4fce43883203`.
- Catalogue: relevance-ranked search, live category/tag counts, AND semantics, zero-result facet disabling, explicit clear-search/clear-all controls.
- Detail pages: live runnable demo iframe with new-tab fallback, canonical catalogue tags and related recommendations based on shared tags/category.
- Agent Skill copy listener is attached directly to the explicit button. The latest CI run #133 passed all package-level checks and failed only because the browser test compared case-sensitive title case against CSS-transformed uppercase `CI VERIFIED`; the assertion has been made case-insensitive.
- Tag counts now retain the active category context. Related recommendations no longer treat a shared undefined evidence field as a reason to recommend unrelated concept entries.
- Do not merge until the next full CI run is green for the exact head.


## Latest CI and deployment-build refinement — 2026-12-03

- PR head before this follow-up: `db239059fd290c7a600de47e0aa95a6a4cdd2797`; Run #134 passed all checks through four standalone package Chromium suites.
- Run #134 failed in the full-site browser harness at the detail-page copy-prompt assertion. The test used `page.add_init_script` before `page.set_content`; the clipboard mock was not installed into that set-content document. Install the stub with `page.evaluate` immediately after `set_content`, as the homepage test already does. Product copy code was not the failure.
- Cloudflare Pages build settings are now specified as `npm run build` → `dist`. GitHub Actions owns the full test suite; Pages should only build and publish. This avoids duplicating all tests for each Git-integration preview.
- Official Cloudflare build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/ (Vite: `npm run build`, output `dist`).
- Next: exact-head CI must pass, then merge PR #17. P4 remains owner/licence-review gated; P5 still requires the one-time Pages Git integration and a real deployment URL; P6 requires actual purchase-intent evidence.


## Merged baseline — 2026-12-03

- PR #17 was merged into `main` by squash merge. Merge commit: `991d44cb16066ad10108065efab89c3e2ddf3685`.
- Exact PR head `a603d5ce2359689383de69e3dc543716724dc7dd` passed CI Run #135 (`47004989629`) with conclusion `success`. The run covered clean Agent Skill installation, Node syntax/unit/build/HTTP smoke, package ZIP/SHA verification, clean shadcn Registry installation, public-page/internal-doc boundary, all four package Chromium suites and full-site Chromium acceptance.
- P1 complete: PR merged. P2 complete: four runnable product detail pages have product-specific quick start, walkthrough, technical boundaries and troubleshooting. P3 complete: best-match search, contextual facet counts, clear-search/clear-all, live runnable demo embeds, taxonomy and related recommendations.
- CI is still one verify job with concurrency cancellation and cached tools. No matrix or extra workflow was introduced.
- P4 remains blocked: root `LICENSE` is All Rights Reserved. The tier proposal is not a licence grant. Owner decisions and qualified legal/provenance review are required before issuing commercial/client-delivery rights or publishing paid release assets.
- P5 remains blocked: no Cloudflare Pages Git integration or production URL has been verified from this session. Configuration is documented as `npm run build` → `dist`, Node 22, production branch `main`, with PR previews. After connection, run `npm run smoke:deployed -- https://YOUR-PAGES-URL`.
- P6 remains blocked: no real purchase-intent evidence exists. Do not add a fake checkout or claim demand. Validate one-off purchase intent only after the rights and production gates are resolved.
- This handoff update is documentation-only; it uses a skip-CI commit so it does not trigger a redundant full Actions run.


## 2026-12-03 — Current handoff correction

- PR #17 is merged; exact PR head passed Run #135. Main baseline for this batch: `7c6092446315fe5d3652241099b7404bc6a6d2a9`.
- Use `CONTINUITY-NEXT.md` as the authoritative short handoff; older notes are historical.
- P1–P3 complete. P4 rights/release, P5 Pages deployment and P6 purchase-intent validation remain separate gates.
- Actions review: Run #135 took ~74 seconds; duplicate Run #136 took ~66 seconds. Rapid pushes caused cancelled/repeated runs. Do not add a matrix; complete whole slices before pushing.
- Current batch groups catalogue discovery into Type, Use case, Audience, Style and Interaction, with metadata-grounded counts and AND matching. Package manifests cite exact CI evidence.


## 2026-12-03 — PR #18 and P5 release hardening

- PR #18: https://github.com/yqh-core/blueprint-atlas/pull/18; branch `feat/atlas-taxonomy-efficiency-method`.
- The first PR head was `280d92205b2eb36e260b6e7affd9480fa4dfbba5`. Run #137 failed only in the full-site browser harness at the first catalogue card-count assertion. The harness was still stripping the old import line after `src/app.js` switched to `taxonomyGroups`; the fix updates the exact import and surfaces page errors.
- The same release-hardening batch corrects the global frame policy that blocked embedded same-origin demos and expands canonical/sitemap generation and production smoke.
- New Cloudflare Pages requirement: set stable `SITE_URL` in both Production and Preview environments. Preview builds keep production canonical links but add noindex and disallow crawling. Production sitemap includes home, methodology and four verified details.
- P5 remains unverified until Pages Git Integration is connected and the generated production URL passes the expanded 16-route smoke.


## 2026-12-03 — Run #138 negative-fixture fix

- PR #18 follow-up head `82cc615ca23242e171d4caf13f962d18997acbc1` passed the positive 16-route deployment smoke test.
- `npm run check` failed only in the negative unverified-manifest test because its mock demo response omitted the newly required `SAMEORIGIN` and `frame-ancestors 'self'` headers. The validator correctly rejected the mock before reaching the bad manifest.
- Updated the mock response headers; next exact-head CI will validate the corrected negative test and then run package/full-site Chromium acceptance.


## 2026-12-03 — PR #18 merged

- Merge commit: `7bb2f1924b23def809affc722b066f9b65923342`.
- Exact PR head: `bf14d2c688144a3601f8345d0d2adccf44d352a0`.
- Full CI Run #144 (`47012287215`) passed, including the full-site Chromium acceptance and all four package browser suites.
- PR #18 adds grouped buyer-task facets, manifest evidence refresh, reusable commercial-site method, multi-competitor benchmark, same-origin iframe policy, canonical/sitemap/preview noindex and expanded deployed smoke.
- CI caches pip and pinned Chromium, skipping browser download on cache hits. Main-push trigger remains for direct-push safety; the squash merge used `[skip ci]` to avoid duplicate validation of the exact tested tree.
- Current P4–P6 gates are documented in `CONTINUITY-NEXT.md`; do not claim licence approval, production deployment or purchase intent.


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

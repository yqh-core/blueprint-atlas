# Blueprint Atlas — competitive and delivery checkpoint

Updated: 2026-12-05  
Scope: Blueprint Atlas only  
Active branch: feat/detail-structure-comparison-supply-chain  
Active PR: https://github.com/yqh-core/blueprint-atlas/pull/69

## 1. Verified project state

### Main and production
- Latest confirmed main baseline before this PR: 5663b9dfada0e62646c991adc0f1761d053eb6e8.
- Production URL: https://blueprint-atlas.yqhgry.workers.dev.
- Last verified production product source: PR #67 merge 8f4005f4016b0c0a85ae6eabbe1d3f2ee50a310; online acceptance Run 47325603095 verified 70 routes, canonical URLs, sitemap, robots and frame policy.
- Do not describe the active PR #69 work as deployed.

### Product inventory
- 14 catalogue entries: 10 runnable packages and 4 concept briefs.
- Runnable packages: JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking, Creative Portfolio, FORMA Modular Desk Configurator and Tracepath API Request Lifecycle Explorer.
- All ten runnable products have dedicated detail routes and real previews (browser captures or live package-route embeds), buyer-fit guidance, technical boundaries and package manifests.
- Comparison workspace: 10 selectable packages, 18 grounded dimensions across five decision groups, differences-only mode, responsive interaction and restrictive-CSP acceptance.
- Package Manifest Schema v1.0.0 and Blueprint Atlas Agent Skill are shipped. MCP/CLI remain deferred.
- All ten packages remain All Rights Reserved; commercialLicense is not granted. Publisher authorship attestation is pending. No commercial reuse, client delivery, redistribution, paid downloads, checkout or payment entitlements are authorised.

## 2. Active PR #69 — exact verification state

- Branch: `feat/detail-structure-comparison-supply-chain`.
- Preview acceptance source SHA: `6924288ea477e13eb5fde8a0fcd5a15a891951df`.
- CI Run #359, ID `47373843556`, completed successfully on that Preview source SHA.
- The follow-up acceptance-tool branch contains later changes; do not attribute Run #359's success to those changes. Run #362 (ID `47478221044`) identified an unterminated production noindex regex in the mode-aware Smoke follow-up. The current follow-up corrects the regex and scopes the Preview test's origin rewrite to the local fixture origin. The exact new head must still pass CI before this mode-aware smoke is considered complete.
- Cloudflare Workers Builds check run `145184085527` completed successfully on the same SHA; Preview build ID `240973b8-0bb9-4f77-9158-ddb63307b6bd`, generated Preview URL `https://47d0e6a2-blueprint-atlas.yqhgry.workers.dev`.
- The maintainer ran deployed smoke against that Preview. BUILD-INFO matched the exact SHA and branch `feat/detail-structure-comparison-supply-chain`. It reported 69/70 route assertions passing; the sole route assertion was `/robots.txt`.
- Independent curl observations showed Preview `robots.txt` returns `User-agent: *` plus `Disallow: /`; the homepage canonical points to the production origin and its robots meta is `noindex,follow`. The additional 13 canonical and 13 sitemap-origin diagnostics came from the smoke script comparing against the Preview origin. These are correct Preview isolation semantics, not product defects.
- Accepted Preview functional result: exact deployed SHA; all 69 substantive route/content checks pass, including package/detail routes, comparison assets, manifest routes, demo framing, CSP and methodology redirect. SEO assertions need environment-aware expectations.
- This PR remains OPEN and unmerged at the maintainer's explicit direction. No production configuration, production deployment or production domain content has been changed by this batch.
- A follow-up code batch makes `scripts/deploy-smoke.mjs` mode-aware: Preview expects production canonical/sitemap URLs plus `noindex,follow` and `Disallow: /`; Production expects same-origin canonical/sitemap URLs and an indexable robots policy. Automated tests exercise both modes using the same full route fixture.
- Smoke-only head `7c0228e5b14ada6ddae24c0b27a1c8fa05e46656` passed CI Run #364 (`47478396823`) and Cloudflare Preview build `cfe82f62-d946-4813-b193-16aa30293489`; host `57414ab7-blueprint-atlas.yqhgry.workers.dev`.
- The follow-up buyer-ownership batch adds ten per-package operating responsibility records, generated detail/Markdown sections and a 17th comparison dimension. On head `56291712059d826d6865bc39e43b40a8ebc2caf6`, CI Run #366 (`47479039557`) passed the whole `npm run check`, Registry, all ten individual package Chromium suites and build stages, then the full-site browser suite failed on the old 13-link TOC expectation. The test baseline is corrected to 14 and asserts the ownership anchor and section; validate the next head before accepting this batch.

### Overlapping PR control
- PR #68 was closed without merge as the superseded overlapping implementation. PR #69 remains the only active implementation candidate. Do not revive or merge PR #68.

## 3. Fresh commercial benchmark — reviewed 2026-12-05

### VibeFather
Sources: https://vibefather.ai/ · https://vibefather.ai/templates · https://vibefather.ai/pricing · https://vibefather.ai/terms · https://vibefather.ai/ai

- Homepage: 770 live websites/source projects and a 374-template catalogue.
- Pricing page: a different snapshot, 248 templates and 500 source projects. The counters are inconsistent across pages; never report one reconciled total without noting the source page and date.
- Discovery: search, Featured/Popular/Latest and five useful facets—type, use case, role, style and interaction effect.
- Product detail: live demo, exact prompt, standalone DESIGN.md, editable variables, stack/page context, model/tool provenance, source package, FAQs and contextual actions.
- Agent workflow: Skill, MCP and CLI connect website discovery to implementation inside coding agents.
- Engagement: same-task model comparisons and community voting/rankings. These require real comparable data; do not imitate with invented scores or popularity claims.
- Pricing page: Free $0; Pro $99/year (shown as $8.25/month on annual billing); Lifetime $199 one-time founding offer. Homepage promotion text shows a different monthly starting price, so verify the canonical pricing page before quoting.
- Free includes demos, DESIGN.md, free-template prompts and one source download for personal/non-commercial use. Pro adds all prompts, source for live demos, commercial/client-work permission and new templates while subscribed. Lifetime includes future templates without renewal. Pricing page advertises a seven-day unused refund guarantee subject to download limits; terms define the actual rights boundary and prohibit redistributing source kits as competing template products.
- Competitive lesson: the advantage is the complete journey from discovery to a tested implementation artifact and explicit rights—not merely a large visual gallery.

### Adjacent commercial references
| Reference | Useful model | Atlas application |
|---|---|---|
| SaaSFrame — https://www.saasframe.io/ | Real SaaS screens, user flows and sections; screenshot text search; categories, patterns, companies and industries; Figma/code export and MCP; Free/Pro/Team access | Build a provenance-aware reference layer only where it improves a buyer task. Keep inspiration references separate from distributable Atlas source. |
| Framer Marketplace — https://www.framer.com/marketplace/templates/ | Categories by industry/site type, style and price filters, creator pages, free/paid templates and agent-ready templates | Improve taxonomy and preview-first browsing; consider creator submissions only with contributor rights and quality review. |
| Framer Creator Program — https://www.framer.com/help/articles/how-the-creator-program-works/ | Creators retain 100% of direct marketplace template sales and may earn eligible referral commissions | A creator marketplace needs contributor contracts, provenance, moderation, takedown and payment operations; defer until supply and demand justify it. |
| ThemeForest — https://themeforest.net/licenses/standard | Regular vs Extended licence distinguishes free vs sold end products; one licence covers one end product; stock/template redistribution is restricted | Separate end-product use, client work, multi-client use, resale and source-kit redistribution. Never compress them into a vague commercial-use permission. |
| Cruip — https://cruip.com/free-templates/ and https://cruip.com/faq/ | Free entry templates paired with premium Tailwind templates, demos and source; commercial/client work permitted under its licence while template redistribution is restricted | Offer useful free runnable examples and explain the boundary between using a finished implementation and reselling the reusable kit. |

## 4. Atlas product and architecture decisions

1. Position Atlas around Build → Verify → Ship: original discovery, real demo, exact prompt/design system, reproducible source, automated evidence, agent handoff and explicit rights.
2. Do not chase a raw count of 374 or 770. Expand by distinct buyer jobs and original visual directions. The ten runnable packages already cover developer tools, SaaS/marketing, agency lead generation, commerce, operations, booking, portfolio, configuration and API explanation. Keep four concepts visibly non-runnable.
3. Use seven metadata facets: product/site type, buyer use case, audience/role, visual style, interaction pattern, industry and implementation stack. Keep the five primary buyer-task facets visible; place Industry and Stack behind progressive disclosure so deeper filtering does not overwhelm the first scan. Facet values and contextual counts come from canonical catalogue metadata; preserve AND filtering and clear empty states. Do not add a Built-with-AI-model facet until each package has verifiable model/build provenance.
4. Keep one canonical catalogue and one versioned Package Manifest Schema. Generate detail pages, Markdown/LLM endpoints, Registry, ZIPs, Skill and comparison data from that source rather than maintaining duplicate facts.
5. Every new runnable package must include a real preview, original source, exact prompt, DESIGN.md, README, manifest, tests, limitations, troubleshooting, provenance and rights record.
6. Never present a reference screenshot, open-source starter or generated concept as an Atlas-authored, runnable product. Record upstream origin, exact version/commit, licence and modifications.
7. Do not publish model leaderboards, Popular/Latest rankings, voting totals, traffic claims, source quotas or conversion claims without measured data and a reproducible method.
8. Keep checkout and public source distribution disabled until publisher authorship, third-party rights and the exact external-use licence are approved.

## 5. Reusable development and CI method

- Implement one coherent vertical slice: buyer problem, UI, copy, responsive states, tests, evidence and documentation together.
- Research a small number of mature references deeply; extract patterns, not code/copy/assets.
- Run local/static checks during development; do not push partial commits merely to trigger Actions.
- Push one consolidated batch and let PR synchronization start the exact-head full CI.
- Keep one Ubuntu 24.04 verify job. Current run time and repository size do not justify matrices or sharding.
- Keep Node 22, lockfile-based npm ci, npx/Playwright caches, full-SHA action pins and concurrency cancellation for obsolete heads.
- Never manually dispatch while the same head already has an automatic run. Inspect one final exact-head result; investigate failed steps only.
- Keep GitHub CI, Cloudflare Preview/deployment and online smoke as separate gates. CI green is not deployment evidence.
- After production deploy, verify BUILD-INFO source SHA, required routes, canonical URLs, sitemap, robots and same-origin demo framing.
- Update the progress log and continuity handoff with verified SHAs, run IDs, outcomes and blockers. Do not record assumed success.

## 6. Next execution sequence

1. Complete and validate the Preview/Production-aware online smoke so one command tests the correct SEO rules for either environment.
2. Continue the next product batch without repeating PR #69's completed hero/layout work: tighten buyer-specific decision copy, onboarding steps, implementation prerequisites and "not included" boundaries across all ten product details.
3. Deepen comparison decisions where evidence supports them: surface integration effort, required backend/services, data/security implications, maintenance ownership and concrete handoff tasks. Keep every dimension sourced from the package manifest or tested behaviour.
4. Extend provenance traceability from package-level inventory toward exact source/asset records where actual third-party material exists. Record source URL, exact commit/version, file paths, licence text, required notices, modifications and review status. Do not invent third-party origins for first-party files.
5. Keep Package Manifest Schema v1.0.0 and Agent Skill compatible. Add consumer tests before changing either contract; defer MCP/CLI until their distribution semantics and rights are settled.
6. Keep public source release, paid downloads and checkout fail-closed. Publisher authorship attestation, third-party rights, licence wording and the owner's exact external-use permissions remain unresolved and cannot be asserted by static code inspection.
7. Do not merge PR #69 or change production until the maintainer explicitly changes that instruction. Later production verification must use the production-mode smoke and actual merged/deployed source SHA.

## Source links

- VibeFather: https://vibefather.ai/ · https://vibefather.ai/templates · https://vibefather.ai/pricing · https://vibefather.ai/terms · https://vibefather.ai/ai
- SaaSFrame: https://www.saasframe.io/docs · https://www.saasframe.io/for-ai · https://www.saasframe.io/pricing
- Framer: https://www.framer.com/marketplace/templates/ · https://www.framer.com/help/articles/how-the-creator-program-works/
- ThemeForest: https://themeforest.net/licenses/standard · https://themeforest.net/licenses/terms/regular · https://themeforest.net/licenses/terms/extended
- Cruip: https://cruip.com/free-templates/ · https://cruip.com/faq/
- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Playwright best practices: https://playwright.dev/docs/best-practices
- DORA small batches: https://dora.dev/capabilities/working-in-small-batches/

## 7. Smoke mode contract — 2026-12-05

- `DEPLOY_SMOKE_MODE=preview` validates Preview deployment SHA and all route/content/frame checks while expecting production-origin canonical and sitemap URLs, a `noindex,follow` page directive and `Disallow: /` robots policy.
- `DEPLOY_SMOKE_MODE=production` (default) validates same-origin canonical and sitemap URLs, a public `Allow: /` robots policy and absence of a `noindex` page directive. The sitemap is checked at `/sitemap.xml`; a `Sitemap:` directive in `robots.txt` is optional.
- Both modes use the same required route set and exact `EXPECTED_DEPLOY_COMMIT` check. A successful GitHub Actions run does not replace this remote deployment check.
- Preview command example:
  ```sh
  EXPECTED_DEPLOY_COMMIT=6924288ea477e13eb5fde8a0fcd5a15a891951df DEPLOY_SMOKE_MODE=preview PRODUCTION_ORIGIN=https://blueprint-atlas.yqhgry.workers.dev npm run smoke:deployed -- https://47d0e6a2-blueprint-atlas.yqhgry.workers.dev
  ```
- Production command is intentionally not issued as part of this batch; it may run only after a future explicitly approved production deployment.


## 9. Shared asset integrity — 2026-12-05

- All 11 shared assets now carry `gitBlobSha1` in the central provenance ledger.
- The CI asset audit recomputes each Git blob identifier from raw bytes and checks declared byte counts when supplied.
- This is reproducible repository object identity/change detection only. It is not a SHA-256 package checksum, signed attestation, ownership proof or commercial licence.
- All 11 records remain declared first-party and All Rights Reserved. Publisher attestation is pending; no licence or release gate has been relaxed.


## 10. Licence-text identity — 2026-12-05

- The central provenance ledger pins the root `LICENSE` and all ten package-specific `LICENSE.md` files by Git blob SHA-1.
- CI recomputes each blob identifier from raw bytes and validates the root no-permission notice remains present in every package's rights text.
- Existing package-specific language remains intact. Proposed licence tiers remain non-operative drafts. All packages remain All Rights Reserved / commercial licence not granted.


## 11. Package source-file inventory — 2026-12-05

- Added `assets/package-source-manifest.json`: 123 tracked files, 10 runnable packages, per-file path/package/mode/bytes/Git blob SHA-1 and aggregate totals.
- `scripts/audit-third-party-assets.mjs` now compares the complete package file set and recalculates every hash. Extra, missing, duplicate, unsafe or changed files fail the asset audit.
- Snapshot source commit `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef`; tree `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef`. Publisher authorship remains pending. This inventory is not legal chain-of-title proof and grants no rights.


## 12. Source inventory and release authorization test coverage — 2026-12-05

- Corrected package source manifest snapshot metadata: source commit `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef`; actual Git Tree SHA `176ad3816ddbfa93522be0b4259e05f9cb76ee47` (the tree object is distinct from the commit SHA).
- Run #371 (`47481239204`) passed in full on head `4e2818279810244966197a6213171a6673bf93fb`: package source-file inventory audit, build/HTTP smoke, package archives/checksums, registry install, ten package Chromium suites, full-site Chromium, ten detail layouts and comparison interactions; Cloudflare Preview Build `4667c219-6e75-4dff-ad3d-dffafb648654` succeeded.
- Added dedicated tests for the package source inventory structure and for release authorization's fail-closed paths using disposable ten-package fixtures. The fixtures never alter real package rights.
- Added explicit syntax checks for the asset audit and release authorization scripts. Production and commercial release gates remain unchanged.


## 13. Source-to-archive verification — 2026-12-05

- The package ZIP builder now checks exact inventoried file paths, bytes and Git blob SHA-1 both before packaging and after extracting each archive.
- The release manifest binds the global source inventory and each package's file list using SHA-256 digests, while preserving separate ZIP SHA-256 checksums.
- Rights are unchanged; archive integrity does not grant download, external-use, client-delivery or resale permission.


## 14. Rights-owner approval record gate — 2026-12-05

- Release tooling requires an existing `rights/approvals/*.json` record with approved status, owner identity, authority basis, underlying evidence reference, timestamp and licence version.
- The record is fingerprint-bound to the exact source inventory commit/tree/files digest, root/package licence files, shared assets, ten package IDs and each package entitlement.
- Added schema, pending template and fail-closed tests. No real approval record exists; pending/revoked/stale records cannot authorize release.
- The record is not a cryptographic signature. Underlying evidence and legal authority require human/legal validation. Live manifests/licences remain unchanged and no rights are granted.


## 15. Approval evidence bound into release manifest — 2026-12-05

- Formal release workflows pass `BLUEPRINT_RIGHTS_APPROVAL_REFERENCE` and `BLUEPRINT_LICENSE_VERSION` to the release-manifest writer after the validator succeeds.
- Authorized release manifests record approval ID/path/date/version, the approval JSON SHA-256/Git blob SHA-1 and the source snapshot binding; ordinary CI emits `rightsApproval: null`.
- Both manual release workflows guide maintainers to supply a repository-local `rights/approvals/*.json` path and publish the same release-manifest/checksum assets while refusing existing tags.
- Added fixture tests for routine CI, exact approved metadata and pending/mismatched approval rejection. No real approval record exists; no workflow was dispatched.


## 16. Release manifest approval-path correction — 2026-12-05

- Run #378 failed only in the valid approved-record fixture because `expectedPackageIds` was declared after its first use in the optional approval branch; ordinary CI `rightsApproval: null` path passed.
- The inventory-derived list is now initialized immediately after parsing the source manifest and reused in later archive-count validation. Approval scope/fingerprint requirements are unchanged.


## 15. Buyer discovery taxonomy expansion — 2026-12-05

- The current VibeFather template-directory snapshot exposes eight discovery dimensions: Type, Use case, Role, Style, Effect, Stack, Industry and Built with AI model. This reinforces that discovery needs to cover both the buyer's job and the technology/market context; the page's counters and catalogue totals remain route-specific snapshots, not a reconciled total.
- Atlas now extends its five buyer-task facets with two curated facets: **Industry** (Software & SaaS; Developer tools & infrastructure; Commerce & retail; Services & agencies; Operations & IT) and **Stack** (Static HTML & CSS; Browser JavaScript; Vite; TypeScript; SVG; Markdown).
- The five task-oriented groups remain visible. Industry and Stack use native disclosure panels, show the selected count and stay open while a selection is active. This adds depth without turning the discovery section into an eight-row filter wall.
- All new tags are attached to existing canonical catalogue records; the UI derives contextual counts from current search/category/evidence/other selected facets and preserves AND semantics. No product count was inflated and no package or visual asset was copied from a competitor.
- A Built-with-AI-model facet is intentionally deferred: current product records do not contain verifiable model attribution. No popularity, model, traffic or quality score will be fabricated to imitate a competitor's filter.
- Exact-head CI and Preview acceptance for this new taxonomy change must pass before the feature is treated as validated. The previous baseline on `f358cf5e5eedc61ddc7da738d361f91a503c2a33` passed CI Run #388 and remote Preview acceptance Run #3 (70 routes).

Source snapshot: https://vibefather.ai/templates (reviewed 2026-12-05).

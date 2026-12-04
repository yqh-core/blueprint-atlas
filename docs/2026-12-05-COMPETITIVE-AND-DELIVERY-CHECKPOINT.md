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
- Comparison workspace: 10 selectable packages, 16 grounded dimensions across five decision groups, differences-only mode, responsive interaction and restrictive-CSP acceptance.
- Package Manifest Schema v1.0.0 and Blueprint Atlas Agent Skill are shipped. MCP/CLI remain deferred.
- All ten packages remain All Rights Reserved; commercialLicense is not granted. Publisher authorship attestation is pending. No commercial reuse, client delivery, redistribution, paid downloads, checkout or payment entitlements are authorised.

## 2. Active PR #69 — exact verification state

- Branch: feat/detail-structure-comparison-supply-chain.
- Exact code head at checkpoint: e966a9feb9da76f9d056a7a323afdda53b93794d.
- Latest GitHub Actions result: CI Run #358, ID 47366125050, conclusion success.
- One verify job passed all checks. Browser suites executed successfully; Chromium download was skipped because the pinned browser cache was restored.
- Acceptance included ten package Chromium suites, full-site Chromium, ten detail-page desktop/mobile composition checks, buyer-comparison interactions, package ZIP/SHA-256 verification and clean Registry installation.
- Product changes include ten distinct detail-page hero compositions, the buyer-fit snapshot before demo exploration, improved mobile comparison cards and expandable integration tasks, full-SHA GitHub Actions pins, workflow/toolchain audit and version-specific CI tool licence references.
- Package Schema v1.0.0 and Agent Skill were not changed.

### Cloudflare gate
- The previously recorded Cloudflare Preview failure belongs to older head 7f68ad5419e5cb0735c5e40b8ea1de25671979a8, build 6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8.
- The available PR comments do not confirm a Cloudflare Preview result for current head e966a9f.
- A green GitHub Actions run and successful Wrangler dry-run do not prove remote Cloudflare Workers Builds configuration or Preview deployment.
- Next action: obtain one Preview build for the current PR head; if it fails, inspect the first concrete error in Cloudflare Build History and correct only the demonstrated cause. Then run deployed smoke against the Preview URL and verify the exact source SHA.
- Do not merge or claim release until the Preview and exact-source smoke are green. Do not rerun GitHub Actions for the already-green e966a9f head.

### Overlapping PR control
- PR #68 is a separate divergent branch from the same main base; its exact head 3998984e95c87e3be3af0eb6d0c77a8889e19996 passed CI Run #337.
- PR #68 and PR #69 overlap in detail-page layout, comparison, styles and workflow files; they are not ancestor/descendant branches.
- Do not merge both. Keep PR #69 as the current candidate because it contains the later buyer-fit placement refinement and expanded workflow/toolchain audit. Before closing PR #68, reconcile any genuinely unique requirement; then close it as superseded to avoid competing implementations and merge conflicts.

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
3. Use five metadata facets: product/site type, buyer use case, audience/role, visual style and interaction pattern. Facet values and counts must come from canonical catalogue metadata; preserve AND filtering and clear empty states.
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

1. Verify or repair one Cloudflare Preview for current PR #69 head; do not guess the remote build root cause.
2. If Preview and exact-SHA smoke pass, merge PR #69. Reconcile and close overlapping PR #68 without merging a second implementation.
3. Verify production source SHA and all routes after deployment.
4. Continue the next product batch: final buyer-copy/onboarding pass, comparison decision clarity and provenance/licence traceability, without repeating completed visual/layout work.
5. Develop the original catalogue expansion plan around missing buyer jobs and design directions. Evaluate open-source starter kits individually; accept only projects with compatible licences and a complete provenance record. No mass-copying or bulk import.
6. Only after rights approval, define the actual Free/paid/client/agency entitlements and validate a one-off paid offer before accounts, subscriptions or checkout engineering.

## Source links

- VibeFather: https://vibefather.ai/ · https://vibefather.ai/templates · https://vibefather.ai/pricing · https://vibefather.ai/terms · https://vibefather.ai/ai
- SaaSFrame: https://www.saasframe.io/docs · https://www.saasframe.io/for-ai · https://www.saasframe.io/pricing
- Framer: https://www.framer.com/marketplace/templates/ · https://www.framer.com/help/articles/how-the-creator-program-works/
- ThemeForest: https://themeforest.net/licenses/standard · https://themeforest.net/licenses/terms/regular · https://themeforest.net/licenses/terms/extended
- Cruip: https://cruip.com/free-templates/ · https://cruip.com/faq/
- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Playwright best practices: https://playwright.dev/docs/best-practices
- DORA small batches: https://dora.dev/capabilities/working-in-small-batches/

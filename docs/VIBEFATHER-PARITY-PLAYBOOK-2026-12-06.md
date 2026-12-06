# VibeFather detailed benchmark and Blueprint Atlas parity playbook

**Review date:** 2026-12-06  
**Repository scope:** yqh-core/blueprint-atlas only  
**Purpose:** a durable product, design, delivery and commercial benchmark. Re-check volatile counters, prices, terms and integration interfaces before each release or business decision.

## 1. Executive assessment

Blueprint Atlas should not pause development for research alone. The public competitor surfaces have now been reviewed across homepage, template directory, individual build examples, model comparisons, AI-agent distribution, live build statistics, pricing, terms and published creation methodology. The next step is a rolling competitor-led delivery cycle: record what users can do, map the gap to Atlas, ship one coherent improvement batch, and update this playbook with evidence.

VibeFather is not merely a template catalogue. It sells a connected shortcut from discovery to a finished, inspectable starting point:

**Find a relevant build → inspect a real implementation → reuse the exact prompt/design system → compare alternate model outputs → hand the task to an agent → obtain source code → use it under a clearly defined licence.**

Atlas already has a substantial engineering foundation: 11 runnable packages, 4 concept briefs, real browser demos, per-package documentation, Package Manifest Schema, ZIP/SHA-256 packaging, Registry installation, Agent Skill, 18-dimension buyer comparison, provenance audits, browser acceptance and fail-closed commercial-delivery contracts. This is meaningful infrastructure, not commercial parity.

The principal gaps are inventory breadth, per-template visual merchandising, prompt-to-demo reproducibility and case variants, model/tool comparison, MCP/CLI integration, buyer-facing source delivery, and an activated rights/account/payment journey. The final category is deliberately gated by publisher ownership and licence approvals.

## 2. Competitor evidence snapshot — 2026-12-06

The figures below are public counters displayed by VibeFather on the review date. They are not audited revenue, sales, active users or conversion figures.

| Public surface | Observed offer or metric | Product implication for Atlas |
|---|---|---|
| Homepage | 1,034 live websites, each advertised with the prompt that built it | Show a concrete, inspectable output rather than a vague template promise |
| Template directory | 423 template records, with Type, Use case, Role, Style, model and tool discovery | Build a useful taxonomy with contextual counts and multi-tag narrowing |
| AI model surface | 15 models | Model and coding-tool provenance is a catalogue dimension, not decorative metadata |
| Same-prompt comparisons | 78 head-to-head comparisons; 89 templates with builds from 3+ models | A reproducible comparison product requires identical prompt and controlled inputs |
| Build statistics | 23% multi-page builds; median 34 files per output; about 4.3M tokens per build, based on 537 fully metered builds | Describe package scope and engineering cost with a clear measurement basis |
| Pro pricing | USD 9/month on the page reviewed; commercial use and client work included; Pro API token; new templates while subscribed | Monetisation bundles ongoing library supply, usable source and permissions |
| Lifetime | USD 199 one-time founding offer on the page reviewed, including future templates | A perpetual plan creates long-term content and service liability |
| Refund and payment | 7-day unused refund promise, subject to digital-download conditions; payment methods vary by region | Refund, revocation, disputes and local payment support are operational product features |

The homepage live-website counter and the directory template count are different measures. Never collapse them into one catalogue count. Historical crawls may show stale prices/counts; re-check the primary pages before a commercial decision.

## 3. What the competitor does well

### 3.1 Discovery and catalogue navigation

The directory supports search plus Type, Use case, Role, Style, AI model and AI-tool navigation. The public taxonomy spans conventional sites and distinctive experiences: landing pages, ecommerce, portfolios, dashboards, SaaS, interactive explainers, interactive toys, browser games, mobile apps, slide decks and 3D/WebGL.

Visible tags and category counts help visitors understand where catalogue depth exists. Search and additional tags work together with AND matching: each selected tag must match. The homepage also separates Popular and Latest entry points.

**Atlas status:** seven taxonomy groups already exist (Type, Use case, Audience, Style, Interaction, Industry and Stack), with contextual counts, evidence filters, sorting and AND facet selection. The immediate issue is not another facet. It is making every result card explain buyer fit and outcome, and ensuring multi-word search works across separate metadata fields. This batch implements those improvements.

**Remaining gap:** Atlas has 11 runnable packages. Empty taxonomies and near-duplicate concept cards will not solve breadth. Add a category only when enough accurate records exist to make it useful.

### 3.2 Product detail and demonstration

The competitor pairs a real demo with a concise summary, visual-style tags, AI model attribution, prompt/design handoff, source availability and related builds. Some entries expose multiple implementations/cases generated from the same prompt with different values.

**Atlas status:** each runnable product has a dedicated route, real demo or browser-captured evidence, audience/outcome, features, page map, runtime, package files, quick start, walkthrough, limitations, troubleshooting, prerequisites, production handoff, rights and related kits. The 18-dimension comparison workspace provides more explicit buyer/integration analysis than a simple template grid.

**Remaining gap:** first-screen detail-page merchandising and real-output variety. Atlas should make its best evidence visible sooner, preserve each product's art direction, and add alternate cases only when they are genuinely generated from the same versioned prompt and verified.

### 3.3 Prompt-to-output methodology

VibeFather says an AI coding agent creates the demo from the published prompt in an empty project, with nothing manually added. Many templates have a second case using the same prompt and different variables. If an implementation drifts from the brief, the prompt is refined before release.

Its published QA sequence includes desktop/mobile checks, browser console errors, unexpected external requests, dependency and font licensing, screenshots and visual review. Builds that fall short are held for human review. Inspiration is credited and third-party source/copy/artwork is excluded.

**Atlas decision:** adopt the verification discipline, not their assets or exact output. Each Atlas package should eventually record:
- Versioned brief and exact prompt hash.
- Model/provider and coding tool/version, when known.
- Clean-project generation conditions and declared manual changes.
- Package commit/source hash and dependency inventory.
- Desktop and mobile captures.
- Automated checks, known limitations and separate visual-review status.
- Optional alternate-variable case, tied to the same prompt revision.

A changed title, color or screenshot is not a model comparison. A valid comparison holds prompt, inputs, acceptance criteria and target environment constant.

### 3.4 Model comparison and statistics

The competitor's comparison page lets visitors compare two models on the same template and reports shared templates/head-to-head comparisons. Its statistics page separates model build outputs from API pricing and third-party benchmarks; it explains that different models may build different template sets, so average QA scores are not a causal ranking.

**Atlas status:** its comparison workspace compares up to three packages across 18 buyer-facing dimensions. It does not yet compare multiple model builds from one identical prompt.

**Decision:** keep the current buyer/package comparison. Add a separate same-prompt model comparison only after Atlas has multiple reproducible builds for the same prompt. Do not invent scores, rankings or performance claims.

### 3.5 Agent distribution and delivery

VibeFather exposes:
- Agent Skill installation across a broad set of coding agents.
- A remote Streamable HTTP MCP server.
- A CLI for searching and adding templates.
- A Pro API token for paid features.
- Links into supported AI builders.
- Plain-text agent discovery endpoints.
- Downloadable source projects.

**Atlas status:** the Agent Skill is available and tested from the exact checkout; generated Markdown catalogues and a shadcn Registry exist; ZIP and SHA-256 are built and validated in CI. There is no standalone CLI or MCP server, and no public source-download CTA.

**Decision:** retain Package Manifest Schema as the canonical contract. Implement read-only list/search/get/version/rights operations first; expose them through MCP and a small CLI afterwards. Do not create separate hard-coded catalogues for each agent. Buyer-facing source downloads remain blocked until exact package rights are approved.

### 3.6 Commercial model

VibeFather's public offer separates:
- **Free:** browse and demos, DESIGN.md, free-template prompts and agent integrations for personal/non-commercial work, with limited source access/credits.
- **Pro:** full prompts and source for live demos, commercial/client-work permission, an API token and new additions during the subscription.
- **Lifetime:** a one-time payment for continuing Pro/future-template access.
- **Trust operations:** accounts, usage/download controls, refund conditions and payment support.

The current public page displayed USD 9/month for Pro and USD 199 for a founding Lifetime offer. These are observations, not Atlas price recommendations.

**Atlas decision:** do not copy pricing or promise future templates indefinitely. With 11 runnable packages and no approved external-use rights, Atlas is not ready to sell an all-access subscription or Lifetime. The staged offer should be:
1. Public discovery, comparison and live demos.
2. A rights-cleared free evaluation item only when the owner approves its exact licence and download terms.
3. A bounded single-package, single-project commercial licence after ownership, permissions, seller eligibility and fulfilment are ready.
4. Explicit client handoff / multi-client permissions as a separate tier.
5. Team/agency seats after multi-user rights and support are defined.
6. Subscription only when update cadence and ongoing delivered value are real.
7. Lifetime only when long-run content, support and refund liabilities are funded.

No checkout, account route, paid grant, public download or production D1/R2 activation is authorised by this plan.

## 4. Atlas parity matrix

| Capability | Atlas today | Gap | Decision |
|---|---|---|---|
| Search and taxonomy | Search, sort, categories, seven taxonomy groups, AND facets | Search matching and buyer fit on cards needed refinement | Ship multi-token AND search and buyer-oriented cards |
| Inventory breadth | 11 runnable + 4 concepts | Material gap against 423 directory records | Grow by distinct buyer jobs; do not inflate counts |
| Visual merchandising | Real demos, 4 hero captures, 4 additional featured browser captures, distinct package themes | Not every product has equally strong immediate visual proof; case diversity absent | Capture every package at useful viewports; add cases only when real |
| Detail page | Buyer fit, features, setup, dependencies, limits, evidence, rights | First-screen hierarchy and prompt/demo provenance need deeper per-item review | Review all 11 pages individually |
| Comparison | Up to 3 packages, 18 dimensions | No same-prompt model/tool comparison | Defer until reproducible outputs exist |
| Build evidence | Unit/browser/route/source checks and technical boundaries | Need standard prompt-to-output evidence records and visual-review state | Add evidence schema and capture workflow |
| Agent use | Agent Skill, Registry, Markdown endpoints | No public MCP/CLI interface | Stable Package Schema adapters; read-only first |
| Source delivery | ZIP/SHA-256 and clean consumer install in CI | No rights-cleared public download or immutable buyer release | Complete Issue #9 only after rights gate |
| Account/entitlement | Provider-neutral server contracts and fail-closed library | No production auth/checkout/paid download | Complete contracts; do not activate production services early |
| Licensing | Signed approval/revocation scaffolding; root All Rights Reserved | Owner approval and asset-specific rights missing | Keep commercial gates closed; resolve Issue #61 |
| Commercial offer | Research and architecture only | No seller/tax/payout readiness or revenue evidence | Start with bounded licence after external approvals |

## 5. Design and content principles

### 5.1 The homepage should answer three questions quickly

1. What can I build here?
2. Which result fits my project?
3. Can I see it working before I commit?

Use one clear headline, a visible browse action, a direct live-demo action and real preview imagery. Cards should show buyer task, audience, expected outcome, verification state and next action. Keep technical metadata secondary but available.

### 5.2 Preserve individual art direction

Use a shared Atlas frame for navigation, reading rhythm, controls, accessibility and information architecture. Do not force every kit into one visual theme. Each product should have its own palette, type hierarchy, grid, image treatment, motion, interaction states and responsive behavior.

References are for studying design principles. Never copy competitor compositions, CSS, images, fonts, logos, copy, prompts or source.

### 5.3 Write for task completion

Use **task → action → expected result → recovery**. Prefer accurate specialist terms: client-side state, IndexedDB persistence, Service Worker cache, server-side validation, idempotent webhook, availability conflict, hosted checkout, object storage and signed authorization. Put one action in each instruction. Explain sample data and unsupported integrations beside the feature.

## 6. Open-source template supply strategy

Open-source repositories are candidate references, not automatic intake approvals. Directory pages are discovery tools, not licence grants.

| Buyer gap | Research reference | Study focus | Intake status |
|---|---|---|---|
| SaaS / account dashboard | https://github.com/nextjs/saas-starter | Auth, teams/RBAC, dashboard, Stripe, server actions and operational boundaries | Candidate; pin commit and audit full licence/dependency tree |
| Edge-native SaaS | https://github.com/FlareStarter/flarestarter | TanStack Start, Cloudflare Workers/D1 and edge deployment | Candidate; verify activity, security and licence |
| SaaS admin / docs | https://github.com/mickasmt/next-saas-stripe-starter | Organisations, roles, admin, docs and subscriptions | Candidate; verify exact revision and full-stack security |
| 2D browser game | https://github.com/mauricekastelijn/phaser-game-template | Phaser, Vite, desktop/mobile input, build and static deployment | MIT declared by repository; inspect bundled assets and dependencies |
| Browser slide deck | https://github.com/clawnify/OpenSlides | Reveal.js, Markdown authoring, browser presentation and PDF export | Candidate; verify root and nested licences |
| Business/marketing site | https://github.com/mearashadowfax/ScrewFast | Astro, docs, SEO, i18n, components and build workflow | Candidate; inspect every asset and dependency |
| Landing page | https://github.com/themesberg/landwind | Page hierarchy, pricing, FAQ and responsive Tailwind patterns | Candidate; review icon/font/image and dependency notices |
| PWA/offline | https://github.com/GoogleChrome/workbox | Cache strategies, precaching and Service Worker lifecycle | MIT project; architecture reference, not a UI template |

Additional discovery directories: https://www.shadcn.io/template, https://www.shadcn.io/awesome/templates, https://cruip.com/free-templates/, https://vercel.com/templates, https://github.com/zerostaticthemes/square-ui and https://appsgit.com/templates.

For every intake candidate, record:
1. Owner, repository URL, exact commit and retrieval date.
2. Root and nested licence text/SPDX; copyright notices and attribution.
3. Dependencies, transitive licences, vulnerabilities and update cadence.
4. Fonts, images, icons, illustrations, sample content and external APIs separately.
5. Original design changes, files adopted/replaced and provenance.
6. Fresh install/build, responsive demo, keyboard/accessibility, console and network checks.
7. Whether Atlas may redistribute the code and each asset, and whether its own commercial licence may cover the combined package.

Reject no-licence, ambiguous, non-commercial or no-derivatives assets for commercial distribution. A repository-wide MIT notice does not automatically license separately attributed media.

## 7. Catalogue expansion order

Do not chase 423 cards. Use quality-gated milestones:
- **15 runnable:** convert the four concepts into real working packages or explicitly retire them.
- **25 runnable:** cover gaps such as interactive toy/game, presentation/slide deck, hospitality/event and richer directory/community patterns.
- **40 runnable:** expand into additional role/industry variants only when the user journey and implementation differ materially.

Every new item must ship as one complete unit: buyer definition, original art direction, live demo, exact prompt, DESIGN, README, manifest, licence, dependency and asset provenance, reproducible source ZIP/hash, dedicated browser suite, accessibility/responsive evidence, troubleshooting and comparison metadata.

## 8. Execution batches

| Batch | User-visible result | Engineering evidence | Exit condition |
|---|---|---|---|
| A. Discovery and card UX | Search works across words; cards explain fit/outcome and expose demo/details actions | Unit + desktop/mobile browser checks, inventory consistency, keyboard/empty-state checks | Exact-head CI and Preview pass |
| B. Eleven detail pages | Each page has distinct visuals, first-screen demo proof, useful tutorials and clear package boundaries | Route/detail-layout checks, real demo smoke, mobile screenshots, per-package content assertions | All 11 pages meet buyer-information checklist |
| C. Evidence and case variants | Prompt, source, model/tool and screenshots are traceable; optional alternate cases | Exact prompt/version/hash, clean build, browser/network/licence checks, separate visual-review state | Same prompt and conditions are proven for compared outputs |
| D. Inventory expansion | New categories have actual runnable demos | Package Schema, ZIP/SHA, Registry/Skill install, tests, provenance and licence audit | New package passes all release gates |
| E. Agent distribution | Search/get/install workflow from coding agents | Shared contract tests for Skill, MCP, CLI, Markdown, Registry and ZIP | All adapters return the same version and rights metadata |
| F. Commercial readiness | Buyers can understand and lawfully obtain a package | Signed rights approval, seller/tax/refund/privacy/support readiness, account/order/grant/private-delivery tests | External legal/owner gates and production security gates independently satisfied |

## 9. GitHub workflow and software lifecycle

The existing CI topology was reviewed on 2026-12-06 and is appropriate for the current workload:
- One Ubuntu verify job performs lockfile install, syntax/unit/build/HTTP smoke, provenance/rights/workflow checks, Worker dry-run, ZIP/SHA generation, clean Registry and Skill installation and Chromium acceptance.
- PR branch concurrency cancels superseded heads. Preview runs separately and resolves the Preview for the exact PR SHA. Production online smoke is separate and tied to the deployed Worker source.
- The recent full verify is roughly 1–2 minutes. There is no measured reason to add a matrix, shard short browser suites or duplicate work on main.
- Batch code, content, tests, manifests and docs together. Create blobs/tree/commit from the exact branch base and advance the PR branch once using an expected-SHA lease. One final branch update should create one PR synchronize event.
- Never manually dispatch while the exact head already has an automatic run. Inspect the final head once, not every intermediate attempt. Read failure logs only when the final head fails.
- Merge only the latest exact-head green CI and applicable Preview. Confirm post-merge production metadata and online smoke. A green PR test is not a deployment.
- Keep older evidence and decisions as history; update the authoritative continuity header, progress log and roadmap in the same batch.

## 10. Sources reviewed

- VibeFather homepage: https://vibefather.ai/
- Template directory and taxonomy: https://vibefather.ai/templates
- AI model comparison: https://vibefather.ai/compare
- AI build statistics: https://vibefather.ai/stats
- Agent Skill / MCP / CLI: https://vibefather.ai/ai
- Creation method: https://vibefather.ai/how-we-make-templates
- Pricing: https://vibefather.ai/pricing
- Terms and rights: https://vibefather.ai/terms
- Open-source SaaS reference: https://github.com/nextjs/saas-starter
- Phaser game starter: https://github.com/mauricekastelijn/phaser-game-template
- OpenSlides: https://github.com/clawnify/OpenSlides
- Delivery/workflow methodology: docs/DELIVERY-EFFICIENCY.md and docs/CI-SUPPLY-CHAIN.md

Reviewed 2026-12-06. Public counters and commercial terms are volatile. Re-check before a commercial release.
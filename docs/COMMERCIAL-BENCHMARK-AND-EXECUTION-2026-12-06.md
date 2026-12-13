> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

# Commercial benchmark and execution plan — 2026-12-06

## Scope and evidence boundary

This document records a dated public-surface benchmark of VibeFather and the next Blueprint Atlas product work. It is a competitive product analysis, not a claim that Atlas has feature parity or permission to reuse third-party assets. Reproduce the underlying customer value with original design, original copy, independently authored packages and verified rights.

Primary references reviewed on 2026-12-06:
- https://vibefather.ai/
- https://vibefather.ai/templates
- https://vibefather.ai/tags
- https://vibefather.ai/pricing
- https://vibefather.ai/ai
- https://vibefather.ai/how-we-make-templates
- https://vibefather.ai/terms
- https://github.com/liyupi/vibefather
- https://www.shadcn.io/template
- https://www.shadcn.io/awesome/templates
- https://github.com/zerostaticthemes/square-ui
- https://appsgit.com/templates

Counts and prices on competitor pages are volatile snapshots, not durable facts. The VibeFather homepage and pricing page currently show different catalogue/source-project counts and different displayed entry prices; never hard-code those values into Atlas or use them as evidence of Atlas demand.

## What the competitor actually sells

VibeFather combines six connected layers:

1. **Discovery:** full-text search, multi-dimensional tags, AND-combined filters, category counts, model attribution, curated collections and comparison entry points.
2. **Evaluation:** live demos, exact build prompts, DESIGN.md, stack and model metadata, style/effect tags and explanatory template pages.
3. **Activation:** copy prompt, deep links into AI builders, Agent Skill, remote MCP and CLI workflows.
4. **Delivery:** versioned source ZIPs, documented package contents and downloadable artifacts.
5. **Rights and entitlement:** free personal/non-commercial tier, paid commercial-use rights, subscription and lifetime purchase, account-bound access, download limits and refund rules.
6. **Supply and trust:** frequent catalogue additions, explicit creation methodology, inspiration attribution, dependency/font/image licence checks, desktop/mobile validation and takedown process.

The strategic lesson is not “make more cards”. It is to shorten the path from buyer intent to a verified starting point, then make the handoff into the buyer's own agent and project predictable.

## Atlas baseline verified from repository main

**Current verified state — 2026-12-06:** PR #69 merged as `d203fad6bc8339661c4e669a7f6fb1cd8a60a921`. Production online acceptance Run [47547295700](https://github.com/yqh-core/blueprint-atlas/actions/runs/47547295700) verified that exact deployed source SHA across 81 routes plus canonical URLs, sitemap, robots and frame policy. Production contains 15 catalogue entries (11 runnable packages and 4 concepts). The eleventh runnable package is Fieldnote PWA. Do not use the older PR #67 / ten-package production snapshot below as current status.

Already present in production:
- Multi-axis discovery with query, facets, evidence filters, sorting and contextual counts.
- Dedicated detail journeys, embedded real demos, prompt/brief composition and related-kit discovery.
- An 18-dimension comparison workspace separating package dependencies, buyer prerequisites and production integration.
- Package Schema v1.0.0, Agent Skill, generated Markdown catalogue endpoints and shadcn-compatible Registry.
- ZIP/SHA-256 packaging, clean Registry consumer checks, per-package Chromium tests and asset/rights audits.
- Ed25519 rights approval and revocation scaffolding; trusted signer registry remains empty and no package commercial rights are granted.
- Exact-head CI and independent Cloudflare Preview/production acceptance gates.

The original baseline recorded when this document was first drafted was 14 catalogue entries (10 runnable + 4 concepts) on PR #67. That historical snapshot is retained only to explain the sequence of the work; current release claims must use the verified 15-entry main state above.

## Current VibeFather commercial offer snapshot

Official public pages reviewed on 2026-12-06:
- [English pricing](https://vibefather.ai/pricing)
- [Chinese pricing](https://vibefather.ai/zh/pricing)
- [Terms of Service](https://vibefather.ai/terms)
- [How templates are made](https://vibefather.ai/how-we-make-templates)

The offer is more than a paid download:
- **Free:** live demos, DESIGN.md, free-template prompts, one source download, Agent Skill/MCP/CLI access, personal/non-commercial use.
- **Pro:** all Pro prompts and demo source, commercial and client-work permissions, plus new templates while subscribed.
- **Lifetime:** Pro access and future templates for a one-time payment.
- **Risk reversal:** a 7-day refund policy with a limit on source downloads.
- **Licence boundary:** free materials are non-commercial; Pro permits business/client use but prohibits reselling or redistributing the reusable source kits. Sites launched while the subscription is active remain usable after expiry.

The live English pricing surface observed on 2026-12-06 displayed $9 month-to-month, $99 billed yearly ($8.25/month equivalent) and a $199 founding lifetime offer. Its count panel showed 423 templates, 1,034 source projects, 15 AI models and 161 Pro prompts; the homepage separately showed 1,034 live websites. The lifetime/refund wording is subject to the published terms: the refund window is limited and source downloads affect eligibility. The Chinese localized surface may show a different local amount and payment method. Treat each displayed counter, price and payment option as a dated snapshot, not a stable fact or Atlas price recommendation. Never copy price/rights language or claim competitor catalogue volume as Atlas's target without a cost/value model.

VibeFather's template methodology is a useful quality benchmark: the demo is built from the published prompt in a clean project; it checks desktop/mobile behavior, console errors, external requests, dependency/font licences and visual quality, with human review when automated output falls short. Atlas should implement equivalent evidence discipline using original briefs and assets, not copy competitor code, copy, imagery, logos or signature compositions.

## Commercial model recommendation for Atlas

With 11 runnable packages, Atlas should **not** imitate an all-access subscription or lifetime promise yet. The current catalogue does not support a credible "every new template forever" value proposition or a durable release cadence.

Recommended sequence:
1. Keep discovery, comparison and live demos free.
2. After rights clearance, offer a clearly scoped single-package commercial licence for one named production project.
3. Offer client delivery as an explicit separate permission, not an ambiguous checkbox.
4. Consider one free source download for personal/non-commercial evaluation only if the rights owner approves those exact terms and the distribution path can enforce the limit.
5. Introduce an all-access subscription only after a materially larger catalogue and a reliable new-package/update cadence exist.
6. Introduce Lifetime only after perpetual updates, support, business continuity and long-term liability are economically modelled.

Do not set prices until package rights, delivery costs, support burden, update cadence, refund exposure and payment fees are understood. A low subscription price is not inherently competitive if the catalogue and ongoing supply are much smaller.

## Gap assessment and decisions

| Capability | Current evidence | Next decision |
|---|---|---|
| Discovery | Strong multi-axis filters; candidate has expanded industry/stack facets | Improve intent-led entry points and filter discoverability; do not add redundant facets without catalogue coverage |
| Catalogue breadth | 11 runnable packages in PR #69 candidate | Grow by distinct buyer jobs, not volume; next candidates: browser game/interactive toy, slide deck, hospitality/event, directory/marketplace |
| Preview quality | Real captures and live interactive package routes | Require real package output; no CSS-only simulated product previews |
| Buyer evaluation | 18 comparison dimensions | Improve scan hierarchy and mobile decision flow; keep evidence and ownership boundaries explicit |
| Agent handoff | Agent Skill and generated Markdown endpoints | Keep Package Schema canonical; implement MCP/CLI only after the same query/get contract is stable |
| Source delivery | ZIP/hash and Registry consumer verification in CI | Publish immutable release assets only after rights approval and release manifest verification |
| Licensing | Signed approval infrastructure, empty trust root | Keep all packages All Rights Reserved; no external/commercial/client-work licence implied |
| Monetization | Competitor model researched; Atlas has no checkout/accounts | Validate rights and delivery first; only then implement entitlement, checkout, cancellation/refund and audit trail |
| Reliability | CI, package browser checks, Preview and production gates | Keep CI and remote deployment acceptance separate; exact-SHA preview must fail closed |

## Payment and private delivery provider notes

- Lemon Squeezy's official documentation currently states that it is no longer accepting new sign-ups and will shut down on 2027-03-31; exclude it from new-build provider selection.
- Paddle is a candidate Merchant of Record to evaluate, not a selected provider. Its webhook documentation specifies at-least-once delivery and recommends idempotency keyed by `event_id`; Atlas must persist and deduplicate events before issuing grants.
- Cloudflare R2 supports S3-compatible presigned GET URLs for time-limited object access. A presigned URL is a bearer token; use short expiry and never treat an unguessable URL as account authorization.
- Final provider selection depends on seller legal entity, supported payout jurisdiction, tax/consumer-law requirements, fees, refunds, dispute handling and data-processing terms. Do not create a checkout integration before those facts are confirmed.

References: [Paddle webhook delivery](https://developer.paddle.com/webhooks/about/how-webhooks-work/), [Lemon Squeezy shutdown notice](https://docs.lemonsqueezy.com/), [Cloudflare R2 presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/).

## Open-source reference intake policy

Use upstream repositories as **reference candidates**, not as assets to copy or automatically ingest. A reference enters Atlas only after checking repository activity, release/commit pin, exact licence text, notices, dependency graph, security posture, demo availability, responsive behavior, accessibility and whether its use is compatible with the package's intended distribution.

Useful discovery sources:
- shadcn.io template directory: broad curated React/shadcn starter discovery, with author/repository and licence boundaries.
- shadcn.io awesome templates: starter/boilerplate taxonomy and technology-oriented discovery.
- Square UI: open-source dashboard layout patterns and distinct dashboard page compositions.
- appsgit: repository-level discovery with stated activity/licence filters; independently verify every record at its source.

Do not bulk import a template directory. Create a reference register with fields: source URL, upstream commit/tag, author, exact licence and SPDX identifier (if unambiguous), files/assets included, attribution/notice obligations, dependency licence snapshot, last activity, security advisories, demo verification date, responsive evidence, adaptation notes, approval status and reviewer.

## Product execution sequence

### Batch A — commercial release contract (PR #71)
1. Derive approved package IDs from `assets/package-source-manifest.json`; compare exactly with package directories and source summaries.
2. Remove fixed ten-package assumptions from rights approval schemas, validators and tests.
3. Keep one canonical manual-only, main-only, signed-rights-gated public release workflow.
4. Preserve a hard distinction between public rights-approved GitHub Release assets and private paid source delivery.
5. Merge only after exact-head CI passes; this batch changes no product runtime or deployed site behavior.

### Batch B — buyer experience
1. Review every runnable detail page against the same buyer task: intended audience, outcome, what works in demo, what is included, prerequisites, integration work, data handling, verification evidence, limitations, licence and next action.
2. Give each page its own visual composition and demo presentation while retaining shared navigation, typography tokens, spacing and accessibility behavior.
3. Rewrite instructional copy as task → action → expected result → troubleshooting. Use precise engineering terms and short sentences.
4. Comparison: make decision-critical differences visible first; retain all 18 grounded dimensions, responsive layout and differences-only mode.

### Batch C — original catalogue growth
1. Add one complete package at a time from distinct demand categories: browser game/interactive toy, slide deck, hospitality/event, directory/marketplace/community.
2. Require runnable demo, prompt, DESIGN.md, README, package manifest, dependencies, data-handling statement, rights record, browser acceptance and responsive evidence.
3. Prefer original visual directions and original assets; record inspirations without copying source expression.
4. Do not publish a concept brief as a runnable package or inflate counts with near-duplicates.

### Batch D — agent distribution and source release
1. Keep Package Schema as the single source of truth for website, Markdown endpoints, Registry, ZIP, Skill, MCP and CLI.
2. Add contract tests that compare all generated representations to the same package version and rights status.
3. Ship MCP and CLI only when search/get/version/rights behavior can be tested against the same contract.
4. Public release assets must be immutable, checksum-verified and bound to a release manifest and approved rights record.

### Batch E — commercial readiness
1. Define licence scope by package version, permitted personal/commercial/client work, redistribution restrictions, seats, duration and termination.
2. Only activate tiers after rights-owner approval and legal text review. Competitor pricing is not an Atlas price recommendation.
3. Implement accounts, entitlement checks, download limits, payment webhooks, cancellation, refunds and audit logging as one coherent system.
4. Keep checkout disabled until the rights chain, support process, privacy/security controls and release artifact lifecycle are verified.

## Engineering and CI operating rules

- Batch related product, content, schema and test changes into one reviewable PR; avoid one-commit/one-workflow churn.
- Keep concurrency grouped by workflow and branch; cancel superseded PR runs.
- Keep one primary CI job where tasks share the same workspace/artifacts. Split jobs only for genuinely independent parallel work or distinct trust boundaries.
- Cache npm, Playwright and pinned CLI dependencies with keys that include runtime/tool versions.
- Pin third-party Actions to full commit SHAs; audit permissions and action updates in batches.
- Run fast syntax/unit/structure/build/smoke checks locally or in one CI chain before expensive browser suites.
- Run package browser suites from extracted release archives, not only source folders.
- Keep Preview and production acceptance separate from code CI. Both must resolve and verify the exact source SHA; never use stale preview URLs.
- Upload browser screenshots, package ZIPs, checksums, release manifest and dependency/licence snapshots once per full validation.
- Rerun failed jobs only when the failure is transient; fix deterministic test/product failures and run the exact new head once.
- Automated checks can establish repeatable technical behavior, not subjective visual quality, legal ownership, real-user adoption or production integration. Keep those claims explicitly bounded.

## Definition of done

A batch is complete only when:
- the buyer-facing flow works at desktop and mobile breakpoints;
- content accurately describes observed functionality and requirements;
- each runnable package has a real demo and reproducible source archive;
- schema, registry, generated pages, skill and rights metadata agree;
- automated tests cover the changed behavior and package extraction path;
- CI passes on the exact PR head;
- Preview/production acceptance verifies the same SHA where deployment is involved;
- documentation, roadmap and continuity handoff are updated in the same batch;
- no unapproved commercial rights or unsupported customer/revenue claims are introduced.


## 2026-12-06 — Commerce and delivery implementation checkpoint

### Verified scope on this date
- Main catalogue baseline remains 15 entries (11 runnable packages + 4 concepts); the technical portfolio is not yet equivalent to the breadth of VibeFather's discovery/activation offer.
- PR #78 is the payment-order-grant atomic persistence layer. Its final hardening includes canonical successful payment type, amount/currency match to the immutable order snapshot, processed-event finalization only via atomic settlement, duplicate webhook redelivery tolerance and zero-row guard tests.
- PR #80 (stacked on PR #78) adds owner-scoped D1 reads, an opaque HMAC licensee identity contract, refund/dispute/chargeback state transitions, append-only audit/download history, outbox lease recovery, per-account rate limiting, and a private R2 object staging/read adapter with R2-verified checksums.
- These are tested engineering boundaries. They are not a user login, configured payment processor, deployed account route, production D1/R2 binding, or active paid download.

### Lessons extracted from prior Atlas and site projects
- **Build an end-to-end slice, not a pile of components:** buyer discovery → demo → evaluation instructions → reproducible package → exact rights → entitlement → private delivery. Every link needs source-of-truth metadata and a test.
- **Keep generated artifacts generated:** package manifests, Registry, release manifest, source inventory, comparison data and detail routes must derive from canonical package sources. Never patch generated counts by hand.
- **Treat evidence as product data:** real demo, browser capture, archive checksum, source commit, dependency/licence audit and responsive check are attached to the exact package version. A screenshot or CI green check does not prove legal rights.
- **Prefer fail-closed trust boundaries:** server-priced order, provider signature verification, immutable webhook identity, atomic ledger, owner-scoped read, separate download authorization and private object storage. A successful redirect is not payment proof.
- **Keep the workflow lean, not the coverage weak:** one sequential CI verify job, pinned Actions, npm/Playwright/pinned-tool caches, one exact-head run, separate Preview/production acceptance; no extra matrix or duplicate manual dispatch without timing evidence.
- **Record the exact failed condition and the fix:** do not repeatedly audit already-fixed routes or ask for repeated user confirmation when repository evidence already exists. Update continuity notes with SHA/run IDs and explicit remaining gates.

### Long-term product and commercial program
1. **Release/rights gate:** complete source inventory and third-party licence traceability, bind the exact package/source tree to a verified rights-owner attestation, obtain signed approval and define the exact personal/commercial/client-delivery grant language.
2. **Account boundary:** choose a supported identity/session provider after deployment-region and privacy assessment; implement secure login, recovery, session revocation, MFA/passkey policy where appropriate, CSRF protections and owner-scoped pages. The current HMAC helper is only the downstream opaque-account contract.
3. **Commerce correctness:** implement SKU/price mapping server-side; provider-specific webhook verification, replay window and canonical event normalization; D1 ledger + transaction recovery; refunds/disputes/chargebacks; customer receipts and account history. Do not select the provider before seller entity, payout eligibility, taxes, refund and consumer obligations are resolved.
4. **Private delivery:** provision a private R2 bucket with least privilege and lifecycle/backup controls; deploy an authenticated Worker route; stream only after account/order/grant/artifact checks; support safe response headers, disconnect/abort, optional range handling, rate limiting, audit and exact digest delivery. Stage never means available.
5. **Buyer experience:** add account order/licence/download pages, support/refund route, package-version clarity, project scope, licence comparison and transparent technical prerequisites. Keep demo and discovery free of unnecessary account gates.
6. **Commercial expansion:** validate one-package/one-project licence first; add client-delivery terms separately; consider bundle/subscription only when new-package cadence and support/update obligations are sustainable. Avoid lifetime/future-template commitments before catalogue and legal terms justify them.

### Hard acceptance gates
- No production checkout or paid download until all 11 packages (or the sellable subset) have rights-owner approval and explicit license classes, a seller legal entity and supported settlement country are confirmed, tax handling and refund/consumer terms are reviewed, privacy/retention/support are published, and security/production smoke is green.
- Never infer the publisher's identity or legal authority from GitHub account ownership, repository commits, demo screenshots or a cryptographic signature alone.
- If a gate depends on information not present in the repository, mark it **external evidence required** and build the surrounding engineering boundary; do not fabricate the evidence or block unrelated code work.

The detailed stage gates, owners and definition-of-done matrix are maintained in `docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md`.

## Deep public-surface audit — VibeFather, 2026-12-06

This dated audit reviews the public homepage, template directory, taxonomy, representative detail pages, design handoff, AI/agent entry points, model-comparison pages, pricing, terms and published creation methodology. It is evidence about the public product surface, not a claim that volatile counters, prices or availability will remain unchanged.

### 1. What the public product is actually composed of

VibeFather is a connected product system rather than a gallery:

1. **Discovery:** a searchable directory with overlapping filters for type, use case, role/audience, style, effects, stack, industry, tool and AI model. The directory displayed 423 template records on the review date. Representative counts included landing pages 177, e-commerce 58, portfolios 41, dashboards 29 and SaaS 29; lead generation 120, bookings 93 and showcasing work 94; small businesses 179, creators 107 and developers 74; minimalist 239, editorial 226, dark 131 and playful 98; micro-interactions 389 and scroll animation 222; React 376 and Tailwind CSS 348. These are overlapping facet counts, not additive inventory.
2. **Evaluation:** cards expose classification and a direct live-demo path. Detail pages explain the intended outcome, show the real demo, provide prompt/design handoff and specify implementation decisions and limitations. Some entries show multiple cases or model outputs created from the same prompt with changed inputs.
3. **Design handoff:** design documentation can specify color values, typographic roles, content width, spacing, border radius, motion, reduced-motion behavior and imagery direction. The buyer can understand what to preserve and what to customize.
4. **Agent activation:** prompts and builder deep links are complemented by Agent Skill, remote MCP, CLI search/add/login flows and text-first catalogue endpoints. The library can be used inside the developer's existing agent workflow.
5. **Comparison and proof:** the public model comparison surface exposes outputs generated from the same prompt. Its dated snapshot showed 15 models, 78 head-to-head comparisons, 399 templates built with two or more models and 89 built with three or more models. This adds an evaluation/evidence layer beyond template count.
6. **Delivery and rights:** Free, Pro and Lifetime offers connect source ZIPs, prompt access, commercial/client-work permissions, account-bound access, download limits and refunds. The pricing surface observed on this date displayed $9 monthly Pro and a $199 founding Lifetime offer. Its headline panel showed 423 templates, 1,034 source projects, 15 AI models and 161 Pro prompts; the homepage separately displayed 1,034 live websites. Treat templates, source projects and live websites as separate published counters; never silently equate them.
7. **Supply and trust:** its published creation method describes starting from an original brief, generating the demo from the published prompt in a clean project, checking desktop/mobile behavior, console errors, network requests and dependency/font licences, and using human review when automated quality is insufficient. It also describes attribution and takedown handling.

### 2. Detail-level lessons Atlas should adopt

- **A detail page is a buying-decision page.** It must answer who the package is for, what outcome it creates, what the live demo really does, what is included, how its visual system is constructed, how to reproduce it and where the implementation stops.
- **The demo must match the handoff.** Strong evidence means a real demo reproducible from the published prompt and exact package. A decorative screenshot or CSS-only mock-up is not equivalent.
- **Show variation without hiding provenance.** Where multiple model outputs or cases exist, show the shared prompt and changed inputs. Do not imply separate source packages or production integrations if only content values differ.
- **Use precise design language.** Replace vague adjectives with typography roles, layout constraints, color tokens, component behavior, motion/reduced-motion handling and real responsive decisions.
- **Label backend boundaries.** A clickable sample interaction is not a booking, payment or persistence integration. Explain local state, mock data, external dependencies and missing production work.
- **Help the user finish the job.** Prompt copy, builder links, installation instructions, source contents and next actions should be close to the demo, not buried after marketing copy.

### 3. Atlas parity matrix — evidence, not aspiration

| Area | Blueprint Atlas evidence | VibeFather public benchmark | Gap / next move |
|---|---|---|---|
| Catalogue | 15 entries: 11 runnable packages + 4 concepts | 423 template records; separately reports 1,034 source projects/live websites | Material breadth gap. Finish runnable coverage before inflating counts. |
| Discovery | Search, best-match ranking, grouped facets, evidence filters, sort and contextual counts | More granular type/use-case/role/style/effect/stack/industry/model/tool taxonomy and curated paths | Strong foundation; add intent-led discovery and only facets supported by real inventory. |
| Detail/demo | Dedicated crawlable pages, real demos/captures, package and evidence disclosure | Live demo, richer narrative, detailed design decisions and, on some entries, multiple cases/model outputs | Review all 11 pages individually; upgrade each composition rather than repeating one layout. |
| Comparison | 18 grounded dimensions, compare 2–3 runnable packages, differences-only mode | Public same-prompt model comparison and benchmark layer | Atlas compares products well; it lacks same-prompt model-output comparison. |
| Agent handoff | Package Schema v1.0.0, Agent Skill, generated Markdown and Registry | Skill, remote MCP, CLI, builder deep links and AI-tool guides | MCP and CLI are clear distribution gaps; build adapters over the canonical schema. |
| Source delivery | ZIP/SHA and clean Registry install verification in CI; private delivery contracts exist | Buyer-facing source downloads and plan-based delivery | Engineering foundation improved, but no public release asset or paid download is active. |
| Commercial rights | Signed-rights/revocation scaffolding; no populated approval registry | Explicit personal vs commercial/client-work permissions, terms and refunds | Rights-owner and seller gates remain external blockers; keep sales CTAs disabled. |
| Quality/trust | Provenance audit, package browser tests, exact-head CI and Preview/production checks | Published creation methodology, prompt/demo correspondence, asset/dependency checks and takedown process | Formalize a package quality dossier and publish a clear methodology. |
| Visual merchandising | Technical direction, distinct demos and responsive design primitives | Rich page merchandising with varied art direction and detailed design breakdowns | Improve homepage first impression and give every category/detail its own coherent composition. |

**Competitive position:** Atlas has meaningful engineering depth in reproducible packages, comparison, provenance and fail-closed delivery contracts. It is not yet at commercial parity. The largest user-visible gaps are catalogue breadth, richer product-specific detail merchandising, multi-model/case variation, MCP/CLI activation and an actually usable source/licence offer. Backend commerce contracts alone do not close these gaps.

### 4. Recommended Atlas business model

Do not copy VibeFather prices or its subscription/Lifetime promise. At 11 runnable packages, Atlas cannot credibly promise a large catalogue of new templates forever.

- Keep browsing, comparison and live demos free.
- Once package-specific ownership and permission are verified, begin with a **single package + one named production project** commercial licence.
- Make client handoff a separate, explicit permission with defined recipient and scope; do not hide it inside generic commercial use.
- State redistribution, resale, SaaS embedding, seats, project scope, updates, support duration, termination and third-party exclusions in the actual licence.
- Add bundles only when packages form useful workflows; subscriptions only after repeatable supply and support exist; Lifetime only after perpetual obligations and continuity are economically sustainable.
- Keep checkout, paid downloads and commercial-use claims closed until rights, seller jurisdiction, tax, consumer/refund terms, privacy, support and production security are independently ready.

### 5. Original template supply strategy

Build a curated, differentiated library rather than importing a directory. Organize intake around buyer jobs and underrepresented verticals:

- SaaS, developer tools and technical launch workflows.
- Commerce, product catalogues, storefronts and service businesses.
- Creator/portfolio, studio, agency and lead-generation sites.
- Booking, hospitality, events, venues and local discovery.
- Education, documentation, explainers and content publications.
- Directories, marketplaces, communities and member portals.
- Games, interactive toys, data storytelling and visual configurators.
- Mobile-first tools and offline-capable PWA experiences.

**Inventory milestones:** first turn the four existing concept briefs into runnable packages or explicitly retire them; then grow from 11 to 15, 25 and 40 runnable packages by distinct buyer jobs. A 400+ directory-scale target is a long-range ambition, not a near-term promise or justification for low-quality near-duplicates.

For open-source references, use shadcn.io's template/awesome directories, Cruip's free template catalogue, Vercel's template directory, Square UI and appsgit as discovery sources. Every candidate must be checked at its own source repository: exact commit/tag, maintainer, licence text/SPDX, notices, dependencies, fonts/icons/images, security/activity, demo, responsive behavior and redistribution rights. A directory listing is not a licence grant. Distinguish permissive licences from GPL/copyleft and proprietary terms; never bulk-copy themes or reuse their distinctive assets, copy or composition.

### 6. Product execution batches after this audit

**Batch 1 — first impression and catalogue UX**
- Rework homepage narrative around find → inspect → adapt → ship, with concise human copy and visible paths by buyer intent.
- Upgrade catalogue cards with outcome, audience, category/style/stack signals, real preview and direct demo action.
- Make high-value filters discoverable without empty or noisy taxonomies.
- Verify desktop and narrow mobile layouts, keyboard use, visible focus, empty/no-result states and rendered content.

**Batch 2 — 11 detail-page conversion pass**
- Give every package its own visual composition while retaining shared navigation, accessibility and typography primitives.
- Standardize buyer information: audience/outcome, demo scope, package contents, stack/runtime, dependencies, setup, customization, data handling, limitations, evidence, licence and next action.
- Add precise design-system detail where missing; write instructions as task → action → expected result → troubleshooting.
- Pair each product screenshot/demo with a reproducible test and source version.

**Batch 3 — category breadth and visual quality**
- Convert concepts into runnable experiences before creating near-duplicate cards.
- Add verticals based on the taxonomy gaps above; each new package ships with a real demo, prompt, design spec, manifest, README, tests, responsive evidence and provenance.
- Add same-prompt variants/model comparisons only when outputs are genuinely reproducible and clearly labelled.

**Batch 4 — agent activation**
- Keep Package Schema as the only source of truth.
- Add stable search/get/version/rights operations, then expose them through MCP and CLI with contract tests against Skill, Registry, ZIP and Markdown.
- Add builder handoff links only where prompt/output formats are actually compatible.

**Batch 5 — commercial activation after external gates**
- Finish rights approval, seller/tax/refund/privacy/support readiness.
- Select a payment provider only after seller-country eligibility and total operational cost are known.
- Then add production identity/session provider, account pages, provider webhook verification, D1 binding, private R2 binding, authenticated streaming, cancellation/refund and support flows.
- Do not activate production paths merely because library contracts are tested.

### 7. CI and software-lifecycle decision

The current workflow cadence already matches the requested discipline: one sequential CI verify job on PRs plus manual dispatch; branch/ref concurrency cancels superseded runs; package, source, Registry, Skill, Chromium, responsive detail and comparison checks share one workspace; Preview is separate and scope-aware, skipping non-runtime-only batches. Keep this structure. Do not add a matrix, extra job split, duplicate main-push full suite or manual duplicate run without measured runner/time evidence. Keep one final exact-head CI result for a coherent batch and run remote Preview only when deployed runtime/build inputs change.

Branch-protection settings could not be independently read through the connected GitHub integration (403); therefore this audit does not assert that required-check protection is configured. Do not weaken safeguards based on an unverified assumption.

Automated checks can verify behavior, links, responsive overflow, package installation and screenshots; they cannot certify subjective art direction, legal rights, seller eligibility or market demand. For visual polish, collect desktop/mobile browser screenshots for every release candidate and evaluate them against a documented visual rubric. This audit did not complete a pixel-by-pixel live comparison of the Atlas Worker because the public Worker page could not be rendered through the available browser inspection path; do not label that task visually passed.

### 8. Primary public references reviewed

- VibeFather: https://vibefather.ai/ ; https://vibefather.ai/templates ; https://vibefather.ai/tags
- Representative detail and design handoff: https://vibefather.ai/templates/aquarium ; https://vibefather.ai/templates/3d-globe
- Agent distribution and model comparison: https://vibefather.ai/ai ; https://vibefather.ai/compare ; https://vibefather.ai/benchmark
- Commercial and methodology: https://vibefather.ai/pricing ; https://vibefather.ai/terms ; https://vibefather.ai/how-we-make-templates
- Reference discovery: https://www.shadcn.io/template ; https://www.shadcn.io/awesome/templates ; https://cruip.com/free-templates/ ; https://vercel.com/templates ; https://github.com/zerostaticthemes/square-ui ; https://appsgit.com/templates

Reviewed on 2026-12-06. Re-check prices, counters, plans and terms before any commercial decision.
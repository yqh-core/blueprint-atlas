# Visual and Interaction Benchmark — VibeFather

Research date: 2026-12-02. Scope: homepage, template index, pricing page, AI integrations and public build-process description.

## 1. What is actually being sold

VibeFather's visual shell is a discovery layer over a deeper product. The primary promise is "copy the prompt, get the website", and each template is represented by a live demo plus the prompt/design instructions and, for Pro, downloadable source and commercial rights. The visual experience repeatedly points the visitor toward inspecting a real result rather than buying an abstract idea.

The current public pages expose:
- Homepage search and Featured / Popular / Latest discovery.
- A 346-template index with multi-tag filtering; its page copy says each additional tag must match too (AND semantics).
- Taxonomy dimensions: type, use case, role, style and effect.
- Card-level short functional descriptions, model/tool provenance, category/style tags and Popular/Pro labels.
- A detailed AI integrations page for Skill, remote MCP, CLI and app-builder handoff.
- A pricing comparison separating free personal/non-commercial access from Pro source access and commercial rights.
- Model visual benchmarks and a community AI Picks experience with publicly described voter counts and credits.

Counters and prices vary between page snapshots and locale/toggle state. Use the dated commercial research addendum for exact observations; never hard-code these changing claims.

## 2. Visual hierarchy and composition

Observed functional pattern:
1. One clear, outcome-led headline and a search field near the top.
2. Fast paths into the library through popular categories and filters.
3. A visual-first grid where the preview image carries most of the card's weight.
4. Short, concrete descriptions that explain what the demo does.
5. Compact metadata: model/tool provenance, type, style/effect tags and access status.
6. Clear detail and demo destinations; premium rights are disclosed before the user reaches checkout.
7. Dedicated sections for agent workflow, pricing, model comparisons and community signals.

The template designs themselves are intentionally diverse: cinematic product stories, quiet-luxury commerce, warm editorial SaaS, playful interactive toys, 3D explainers, dashboards, games and lead-generation sites. The product shell should make that variety easy to explore without imposing one generic visual style on every package.

This is an analysis of information hierarchy and interaction, not a claim that we pixel-measured every color or copied a proprietary design system.

## 3. Blueprint Atlas design decision

Keep our own warm editorial field-notes identity: warm paper, dark ink, restrained coral and sage, serif display type, clean sans-serif UI and monospaced technical labels. Do not clone VibeFather's logo, copy, screenshots, exact layout or assets.

Change the way we present package quality:
- Concept records remain clearly labelled Concept and use illustrative preview art only.
- Runnable packages use real screenshots captured from the actual build, with viewport and date recorded.
- Automated verification, human review and user-observed evidence remain separate.
- Show the live demo and source package actions directly in the detail view.
- Use compact evidence chips, not decorative stars or invented Popular badges.
- Keep package-specific art direction independent of the Atlas catalogue shell.

## 4. Target card specification

For a runnable package:
- Real screenshot at a consistent desktop viewport; mobile capture available in detail.
- Status/access label (Concept, Free, Pro only after a real entitlement exists).
- Title and one-sentence user outcome.
- Type/category and a small number of useful tags.
- Stack/model provenance only when it is known and relevant.
- Evidence level with a link to the dated report.
- A direct preview action; no fake usage, popularity or review metrics.

For a concept-only entry:
- Label the preview as illustrative.
- Do not present a mock screenshot as a running demo.
- Keep the card useful for discovery, but avoid a download or verified badge.

## 5. Target detail-page structure

1. Live demo / real preview with mobile and desktop captures.
2. Summary: target buyer, job, primary outcome and revenue model.
3. Package facts: version, stack, dependencies, page count, build date and source commit.
4. Build instructions: prompt, variables, DESIGN.md, README and export.
5. Evidence: test environment, passing/failing checks, screenshots and human-review notes.
6. Rights: personal use, own commercial project, one client, multiple clients, SaaS embedding and redistribution.
7. Limitations, known issues, changelog and compatibility.
8. Agent actions: copy prompt now; later CLI/MCP/Skill and GitHub export.

The page must explain whether a demo is live, whether source is downloadable, what evidence exists and what rights apply before the visitor takes action.

## 6. Discovery model to implement

Adopt VibeFather's useful taxonomy concept but keep our own data model:
- Type: landing page, ecommerce, dashboard, web app, interactive explainer, portfolio, developer utility.
- Use case: lead generation, bookings, product launch, selling online, documentation, waitlist, data and metrics.
- Role: small business, creator, developer, designer, founder, freelancer, educator.
- Style: minimal, editorial, dark, playful, Swiss, luxury, brutalist, glass.
- Effect: micro-interaction, scroll animation, 3D/WebGL, drag/physics, canvas, text animation.

PR #4 merged 12 package-grounded quick tags with multi-select AND semantics, plus an evidence-level filter. GitHub Actions Run #32 passed the unit and browser tests. Selected filters must remain visible and clearable. Future taxonomy facets should use real package metadata and computed counts, never invented popularity.

Search should cover title, outcome, audience, stack, capabilities and tags. Sort options should be honest: Featured is editorial ordering; Newest uses a real added date; Popular requires real usage or voting data and must not be simulated.

## 7. Agent experience

Build a single canonical package schema first. The VibeFather Skill provides a useful interaction pattern: shortlist 2–4 options, let the user choose, collect variable values in one message, build against the exact prompt, then compare the result with the live demo. Expose our workflow in increasing order of complexity:
1. Copy prompt and download Markdown/source package.
2. Machine-readable catalogue index and per-package Markdown.
3. CLI search/add/inspect/verify.
4. MCP search/get/export tools.
5. Agent Skill that explains the package workflow.

Do not claim compatibility with an agent until the exact integration has been tested and documented. A thin read-only integration is preferable to a large account/backend build before demand is proven.

## 8. Implementation priorities

### P0 — current
- Real JSON Workbench demo route and source link.
- Evidence status and package manifest visible in catalogue/detail.
- Browser regression and HTTP smoke coverage.
- Real screenshots after a human visual pass.

### P1 — merged in PR #4
- Multi-tag AND filters grounded in package metadata.
- Evidence filter and clear selected-filter controls.
- Detail page with real preview, version, source, test report and rights.
- Consistent screenshot/evidence generation.

### P2 — after multiple real packages
- Searchable agent-readable index and per-package Markdown.
- Model/tool provenance and matched build comparisons.
- Build output and download package checksum.
- More diverse original packages with distinct art direction.

### P3 — only with real participation and sufficient moderation
- Community picks/voting, user reviews and creator submissions.
- Credits/rewards, popularity rankings and contributor payouts.

Community voting is not an MVP feature: it needs anti-abuse, eligibility, sample-size disclosure, moderation and clear separation from objective quality evidence.


## 2026-12-03 — Fresh VibeFather discovery benchmark

Checked:
- Catalogue: https://vibefather.ai/templates
- Detail/prompt example: https://vibefather.ai/templates/black-hole-interactive-explainer
- Production method: https://vibefather.ai/how-we-make-templates
- Pricing/licence: https://vibefather.ai/pricing

Observed:
- Discovery separates Type, Use case, Role, Style and Effect; tags combine with AND semantics and show counts.
- Cards state a concrete outcome and expose useful tags. Popular/Latest are meaningful only when backed by real usage/editorial data.
- Detail pages connect a real demo to the exact prompt, DESIGN.md, variables, stack/model/tool provenance, page list and FAQ.
- The production method describes building from the published prompt in a clean project, testing desktop/mobile, console errors, external requests and dependency/font licences, then human review.
- Pricing clearly separates free personal use from Pro commercial/client work and disallows reselling source as a competing template pack.

Atlas decisions:
- Adopt five grounded taxonomy facets with counts and AND matching.
- Keep Featured editorial and Recently added date-based; no Popular without measured data.
- Retain Atlas's warm editorial identity; improve hierarchy and scanability without copying VibeFather's dark/lime brand.
- Keep four runnable kits and eight concepts honestly labelled. Do not imply hundreds of live builds.
- Do not expose paid source downloads while All Rights Reserved remains active.


## 2026-12-03 — Adjacent commercial references

### SaaSFrame — screen-level discovery and measured design

Sources:
- https://www.saasframe.io/
- https://www.saasframe.io/docs/getting-started
- https://www.saasframe.io/docs/search-and-filters
- https://www.saasframe.io/for-ai

Observed strengths:
- Separates marketing website pages from in-product screens, then indexes reusable patterns, flows and page sections.
- Search can match actual copy inside captured screens; filters combine type, category, pattern, product, industry and theme.
- Screen detail exposes measured colors, fonts, radii and button dimensions, plus related screens and flow context.
- Desktop/mobile captures and agent/MCP distribution are part of the product, not hidden in a generic feature list.

Atlas application:
- Keep our current five grouped buyer-task facets; future package detail should expose page map and interaction patterns as separate concepts.
- Treat desktop/mobile captures as evidence, with viewport/date and exact source commit.
- A package's DESIGN.md should state real tokens (color, type, spacing, radius, component states) rather than vague adjectives.
- Agent integration must retrieve the same canonical manifest and package version as the website.

### Framer Marketplace — visual browsing and commercial metadata

Sources:
- https://www.framer.com/marketplace/templates/
- https://www.framer.com/community/marketplace/templates/categories/

Observed strengths:
- Strong image-led cards and browse-by-industry/style categories.
- Clear creator attribution, free/paid price, live preview and remix entry points.
- Trending, Best and Recent are separate discovery modes.

Atlas application:
- Continue with real package captures and a concise buyer outcome on each card.
- Add creator/price/remix metadata only when ownership, licence and actual delivery path are established.
- Keep Featured as editorial ordering and Recently added as date ordering. Do not invent Trending/Popular without measured engagement or a transparent editorial rule.
- Keep demo and source actions distinct: preview does not imply source redistribution rights.

### Cruip — template product packaging

Sources:
- https://cruip.com/
- https://cruip.com/docs/

Observed strengths:
- Clear live demo and purchase action on each template.
- Product pages explain framework variants and bundles; documentation supports installation and adaptation.
- A consistent catalogue shell allows different template art directions.

Atlas application:
- Preserve independent art direction per runnable kit.
- Offer additional framework variants only when they are real, tested, versioned packages—not alternate badges over one implementation.
- Build instructions, compatibility and support policy belong on the detail page before purchase.

### Shared commercial design rule

The common winning pattern is not one visual style. It is a coherent chain: clear category → strong visual preview → task-relevant detail → live demo → exact deliverables and compatibility → explicit rights → working next action. Atlas should be more precise than a generic template directory, not simply larger.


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


## 2026-12-03 — Scheduling product research

- Cal.com v6.6 design system and scheduling-link redesign: https://site.cal.com/blog/calcom-v6-6
- Cal.com product scope (booking links, calendar integrations, workflows, API and embeds): https://cal.com/about
- Cal.com availability and booking changelog: https://site.cal.com/changelog
- SaaS calendar and scheduling UX patterns: https://www.saasui.design/blog/saas-calendar-scheduling-ux-patterns

Adopted patterns: make service duration and fee explicit before date selection; show only selectable slots; make the time zone visible; keep a concise session summary; make the confirmation state unambiguous. Production correctness must additionally address UTC storage, IANA time zones, daylight-saving changes, server-side availability revalidation, atomic slot holds, concurrent booking conflicts, reminders, cancellation and rescheduling.

This starter intentionally stops at a local request preview. It does not mimic Cal.com's brand, assets or source code. The reference informs product architecture and interaction expectations only.


## 2026-12-03 — Portfolio design and accessibility references

- Astro Portfolio theme: https://astro.build/themes/details/portfolio/
- SWP Freelancer Portfolio (multi-page case studies, services, journal and contact): https://astro.build/themes/details/swp-freelancer-portfolio/
- Accessible Astro Starter: https://astro.build/themes/details/accessible-astro-starter/
- Nebullii modern portfolio template: https://github.com/nebullii/Portfolio
- Vaibosnikov accessibility-first portfolio: https://github.com/Vaibosnikov/Portfolio

Adopted patterns: a strong first-screen point of view, filterable work grid, structured case studies, services/process, a concise profile, contact CTA, reduced-motion support, semantic landmarks and automated keyboard checks. The sample project data is explicitly fictional; only verified client work and outcomes may be published in a real portfolio.

Do not copy reference code, brand identity, imagery or protected layouts. Use the references for information architecture, content hierarchy and accessibility practices.


## 2026-12-04 — Full VibeFather product and business parity benchmark

Reference checked on 2026-12-04:
- Homepage and live catalogue: https://vibefather.ai/
- Template discovery: https://vibefather.ai/templates
- Pricing and rights: https://vibefather.ai/pricing
- Agent integrations: https://vibefather.ai/ai
- Public integration source: https://github.com/liyupi/vibefather
- Terms: https://vibefather.ai/terms

The public site is a complete template-to-delivery business, not a gallery. Its product loop is: discover a relevant template → inspect a real demo → reuse the exact prompt and design system → build with a coding agent or download source → ship personal/client work under an explicit licence. The catalogue also communicates model/tool provenance and makes the agent workflow available through Skill, MCP and CLI. Pricing separates free personal/non-commercial use from paid commercial/source access and a lifetime option. Counts and prices are volatile snapshots; never hard-code competitor counters or assume their offer is our correct price.

### Capability parity matrix

| Capability | VibeFather reference pattern | Blueprint Atlas current baseline | Required Atlas direction |
|---|---|---|---|
| Discovery | Search, Featured/Popular/Latest, multi-facet taxonomy | Search, grouped filters, tags, evidence, sort | Complete Type / Use case / Role / Style / Effect facets, counts, AND semantics, clearable filters and URL/shareable states |
| Catalogue scale | Hundreds of live demos and source projects | 14 entries: 10 runnable, 4 concepts | Expand by coherent buyer jobs and category coverage; never pad with concepts presented as runnable |
| Cards | Large previews, outcome copy, tags, model/tool and access labels | Real captures for four featured runnable products; other entries have direct-entry cards | Real desktop/mobile capture for all ten runnable products; consistent card metadata, honest evidence/access labels |
| Detail pages | Demo, exact prompt, DESIGN.md, variables, stack, model/tool, page/FAQ and source | Ten generated detail routes, prompt/design/source/evidence/rights | Standard complete product dossier; exact build recipe, variables, page map, integrations, screenshots, compatibility and changelog |
| Reproducibility | Demo claimed to be built from its published prompt | Package tests and build artifacts; reproducibility needs per-release evidence | Clean-room build from the exact published prompt, compare output to demo, record commit/model/tool/versions and deviations |
| Model comparison | Same prompt tested across multiple models, side-by-side results | No complete model comparison matrix | Versioned prompt benchmark runs, side-by-side real outputs, criteria and run metadata; never invent model rankings |
| Agent Skill | Search, shortlist, ask variables once, build and compare | First Skill shipped and clean-consumer validated | Preserve workflow, support all ten packages, improve discovery and build handoff; test supported agent installation targets |
| CLI | Search and add package files to a project | Not shipped | Implement lightweight package search/inspect/add/verify commands over the canonical catalogue and manifests |
| MCP | Remote tools for search and retrieving package content | Not shipped | Implement read-only search/list/get/fetch/export tools over the same versioned catalogue; no separate business logic or auth claims |
| LLM discoverability | Skill, llms.txt, llms-full.txt and Markdown detail endpoints | Machine-readable manifests and package files | Publish stable llms.txt, full index, per-package Markdown and versioned machine-readable API endpoints |
| Source delivery | ZIP source downloads, prompts and design files | ZIP/SHA-256 and Registry install are CI prototypes; no public release asset | Stable versioned public release assets and checksums after rights approval; reproducible package manifests |
| Commercial access | Free / Pro / Lifetime with explicit usage scope | All Rights Reserved; no external reuse rights granted | Design Free / Pro / Lifetime entitlement architecture; publish/activate only after rights owner approval and exact licence text |
| Account/payment | Account, Stripe checkout, downloads, cancellation/refunds | No account, checkout or paid entitlement | Defer complex account backend until release mechanics; then implement entitlement-aware download, billing, cancellation and refund policy |
| Trust and proof | Build method, demo, stated review process, model provenance, rights and refund policy | Automated tests and asset provenance; no external-user proof | Publish evidence reports, build methodology, limits, provenance and clear rights; do not fabricate reviews, usage, revenue or human QA |
| Content operations | Frequent new templates and model variants | Ten runnable packages and four concept briefs | Establish a repeatable package production pipeline: brief → prompt/design → build → clean-room test → captures → manifest → release → catalogue |

### Atlas execution priorities — revised

**P0 — finish the current release batch**
- Pass exact-head CI for PR #60, merge only after all required checks pass, deploy, then verify the exact production SHA and all ten product routes.
- Finish all-ten detail pages and the 16-dimension comparison workspace.
- Ensure product metadata, filters and detail facts come from the canonical package manifest rather than duplicated hard-coded strings.

**P1 — make the library visually and operationally complete**
- Capture real desktop and mobile screenshots for every runnable package; include viewport, date, source commit and test-run metadata.
- Add model/tool provenance, prompt variables, page map, feature list, dependencies, integration requirements, limitations and package changelog to every product dossier.
- Build the five taxonomy facets with real counts, robust AND filtering, useful sort modes and SEO-friendly category/detail routes.
- Add prompt copy, Markdown exports, stable LLM indexes and direct demo/source actions.

**P2 — close agent distribution parity**
- Expand the existing Agent Skill to a polished, package-complete workflow.
- Ship a small dependency-light CLI: search, inspect, add, verify and list.
- Ship a read-only remote MCP surface using the same canonical catalogue and package contract.
- Add agent compatibility setup guides and automated consumer-project smoke tests. Do not duplicate package metadata across integrations.

**P3 — make package quality reproducible**
- Establish a repeatable build pipeline for every new package and every published version.
- Test each published prompt from a clean workspace and compare its output with the corresponding demo.
- Build a model comparison system only when there are multiple actual builds of the same prompt; expose exact model/tool/version and evaluation criteria.
- Keep automated checks, internal visual QA and external-user evidence as separate evidence classes. External interviews are not a prerequisite for product implementation and are not part of the current execution plan.

**P4 — prepare and activate commercial delivery**
- Design Free / Pro / Lifetime product tiers and entitlement rules based on the observed competitor model, but do not copy its prices or terms blindly.
- Complete the rights chain and obtain the publisher's explicit approval of the exact versioned licence before granting any reuse rights.
- After rights approval, publish stable source downloads, account entitlements, checkout, cancellation/refund controls and licence-aware download enforcement.
- No purchase, revenue, customer count or conversion claim without actual records.

### Strategic guardrails

- Match the competitor's customer journey and capability breadth; do not copy its code, prompts, assets, wording, brand or protected expression.
- Do not compete on fabricated catalogue size. Ten working packages are stronger than hundreds of empty concept cards.
- Do not publish fake Popular, Trending, model leaderboards, user reviews, build counts or revenue metrics. Use editorial Featured and date-based Latest until actual usage telemetry exists.
- Commercial parity is a product and delivery target, not proof of equal traffic, conversion, trust or revenue. Those outcomes cannot be guaranteed by feature implementation alone.
- User interviews are explicitly out of the current development plan. Engineering can proceed with competitor analysis, package evidence, automated checks and owner-approved release gates.

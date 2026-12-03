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

# SEO and Distribution Plan — Blueprint Atlas

- **Last updated:** 2026-12-02
- **Status:** strategy and page architecture only; the MVP is currently a single-page static site and has not been deployed or indexed.

## 1. Discovery thesis

A blueprint library has a natural long-tail discovery surface, but only if each indexed page answers a distinct builder task. We should not generate hundreds of thin pages from tags or automatically index every filter combination.

The target is qualified builders searching for an implementation starting point, such as a developer-tool landing page, a SaaS pricing page, a product catalogue with variants, or a local service booking website. Example phrases below are intent hypotheses, not validated search-volume claims.

## 2. Future information architecture

Publish indexable routes only when each has unique and useful content.

- `/blueprints/<slug>/` — complete package page: audience, problem, conversion path, preview, page map, stack, implementation assets, evidence and license.
- `/patterns/<pattern>/` — a reusable UI/product pattern with its context, accessibility/interaction states and links to relevant packages.
- `/use-cases/<job>/` — a specific job-to-be-done guide, with a worked workflow and package recommendations.
- `/stacks/<stack>/` — maintained compatibility notes and relevant packages; avoid thin “stack × industry” combinations.
- `/build-guides/<topic>/` — original tutorials based on actual build experience, including code and tested steps.
- `/compare/<task>/` — controlled model/tool comparisons only when repeatable evidence is available.
- `/docs/` — package schema, CLI/MCP setup, licensing and troubleshooting.

Category filters and free-text search should not create crawlable duplicate URLs by default. Define canonical URL rules and parameter handling before exposing filters to crawlers.

## 3. On-page content contract

Every indexable page should have:

- One primary intent and a clear title/meta description.
- Original explanation of the user problem and why the blueprint fits.
- A concise page map and real preview/capture.
- Unique technical requirements and setup/limitations.
- The relevant conversion path and commercial considerations.
- Internal links to related patterns, guides, stacks and alternative packages.
- A visible evidence status, last verified date and package version.
- Structured data only when it truthfully matches visible content.

Do not auto-generate testimonials, ratings, user counts, case studies, revenue claims or benchmark rankings. Keep author/reviewer details truthful.

## 4. Content strategy

Prioritise three content clusters after the first verified packages exist:

1. **Build intent:** “developer tool website template”, “SaaS product landing page”, “local booking website blueprint”.
2. **Implementation intent:** “AI coding prompt for React dashboard”, “Tailwind landing page structure”, “responsive pricing page implementation”.
3. **Decision intent:** comparisons between specific page patterns, stacks or model outputs, with test evidence and dates.

Each guide must derive from a real build, measured test, documented research or original design/engineering insight. One high-value guide is better than 30 near-duplicate pages.

## 5. Technical SEO and quality

- Stable clean URLs and predictable redirects.
- Unique title/description and canonical URL for every indexable page.
- Crawlable HTML links; do not rely on client-side search for all discovery.
- XML sitemap containing only canonical, indexable, non-redirect URLs.
- `robots.txt`, sensible status codes, noindex for previews/admin/private drafts.
- Breadcrumbs and structured data only where eligible and truthful.
- Optimised real images, dimensions, modern formats and descriptive alt text.
- Fast mobile experience, low third-party request count, tested Core Web Vitals.
- Localised routes only after human-reviewed translation and correct hreflang/canonical rules.

## 6. Distribution without large ad spend

- Search-led landing pages and original tutorials.
- GitHub open examples and repository READMEs that demonstrate a real blueprint package.
- Developer communities with genuinely useful technical write-ups; follow each community's self-promotion rules.
- Build-in-public updates based on actual changes and real test artifacts, not manufactured traction.
- Integrations with coding agents and developer tools once the underlying package schema is stable.
- Email updates only after an explicit opt-in system and unsubscribe flow exist.
- Affiliate links only when relevant and clearly disclosed; editorial rankings must remain independent.

Do not buy traffic until conversion instrumentation, product activation and unit economics can be measured. Do not treat impressions, likes or repository stars as revenue evidence.

## 7. Measurement

Baseline before scaling: Search Console impressions/clicks/CTR/position by query and page; landing channel; blueprint open; prompt copy; brief download; successful build evidence (when users opt in or share it); paid conversion/refund/renewal. Keep internal QA runs separate from public traffic and keep each metric definition documented.

## 8. Release rule

A new SEO route is ready only when it has unique user value, complete metadata, working internal links, a mobile check, accurate evidence and no misleading claims. A sitemap is generated from approved canonical routes, not from the full internal data catalogue.

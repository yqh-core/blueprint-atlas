# Blueprint Atlas — Dedicated Detail Page System

Updated: 2026-12-06

## Purpose

Every blueprint needs a stable, crawlable page that explains the buyer outcome and implementation requirements without relying on a client-side modal. The homepage modal remains a fast preview; the dedicated route is the canonical product-information surface.

## Route and source of truth

- Route: `/blueprint/<id>/`.
- Source: `src/catalog.mjs`; do not hand-maintain duplicate product descriptions in HTML.
- Generator: `scripts/generate-blueprint-pages.mjs`, invoked by `scripts/build.mjs`.
- Prompt: generated from the same `buildBlueprintPrompt(item)` function used by the homepage.
- Package links: generated from the manifest-backed catalogue record and package file list.
- Runnable package pages: `index,follow`.
- Concept-only pages: `noindex,follow` until a real runnable implementation and evidence exist.

## Required page sections

1. Breadcrumb and product identity.
2. Outcome-led title and concise description.
3. Real browser-captured preview or live interactive package embed for runnable products; explicit concept treatment otherwise. Never substitute CSS-drawn fake screenshots for a runnable product preview.
4. Primary outcome, audience, revenue model, stack and evidence status.
5. Conversion path and intended user journey.
6. Core capabilities and page/workflow map.
7. Runtime and technical requirements.
8. Task-oriented getting-started instructions.
9. Full implementation prompt with copy action.
10. Source package file list and direct documentation links where available.
11. Automated evidence, limitations, provenance and licence boundary.
12. Customisation variables, FAQs and related blueprints.
13. Agent Skill installation guidance and shareable page URL.

## SEO and publishing rules

- Every page has a unique title, meta description and Open Graph title/description.
- JSON-LD uses `CreativeWork`; it must not claim a product is published/verified when its evidence level does not support that status.
- Concepts remain noindex until they are actual products; do not use the sitemap to promote concept-only briefs.
- Canonical URLs and `sitemap.xml` require a real absolute `SITE_URL`. The build emits neither if the variable is absent; never invent a production domain.
- After Cloudflare Pages is connected, set `SITE_URL` to the verified production origin, rebuild and verify the canonical tags, sitemap and robots.txt.
- Internal documentation, source control notes and handoff files must not be published.

## Interaction and accessibility rules

- The full prompt is readable without JavaScript; copy actions provide success/failure feedback.
- Share action copies the current canonical page URL.
- Live demo, source and documentation links have descriptive names and open safely.
- Keyboard focus, semantic headings, readable line length, mobile stacking and no horizontal overflow are acceptance requirements.
- A concept page must never show a working demo or source-download CTA.

## Acceptance tests

- Build generates one detail route per catalogue entry.
- All routes return HTTP 200 with unique title, description and JSON-LD.
- Runnable packages are indexable; concepts are noindex.
- Every page includes prompt content, rights disclosure and evidence status.
- Runnable pages link to their real demo and source; concept pages state that no runnable package exists.
- Browser tests verify desktop/mobile layout, prompt copy, share copy, no console/page errors and responsive overflow.
- Sitemap generation is verified when `SITE_URL` is set; no sitemap is emitted when the production origin is unknown.

## Release boundary

A crawlable page is not a licence grant. Public source visibility, prompt copy, Skill installation and package metadata do not permit external source reuse, commercial deployment, client delivery, redistribution or resale. The current All Rights Reserved terms remain in force until a separate written licence is approved and included in the package release.


## Long-page navigation and agent action (2026-12-03)

- Use stable section IDs for the brief, capabilities, structure, implementation, quick start, prompt, package contents and FAQ.
- Provide a labelled "On this page" navigation in the detail sidebar. Keep it sticky on desktop and convert it to a compact responsive grid on tablet/mobile.
- Every navigation link must target a real section and preserve visible keyboard focus.
- The Agent Skill card must offer a one-click copy action for the exact install command and provide visible success/failure feedback.
- Browser acceptance verifies anchor targets, responsive overflow and the copied command payload.

## Product-specific guidance contract — 2026-12-03

Each runnable product record in `src/catalog.mjs` owns its task-specific `quickStartSteps`, `demoWalkthrough`, `technicalBoundaries` and `troubleshooting` content. The static generator renders these into the crawlable product detail page; do not duplicate product-specific instructions in hand-maintained HTML.

- Demo walkthroughs describe the exact visible interactions a visitor can try, in the order they should try them.
- Quick-start steps state the actual local run command and the minimum path to exercise the product.
- Technical boundaries distinguish browser-local simulation from backend services, syntax checks from schema validation, and sample content from live commercial offers.
- Troubleshooting answers address likely failure modes and the next diagnostic action.
- Every generated section must have a stable anchor, useful heading and readable mobile layout.
- HTTP smoke checks assert that each runnable page renders its own first walkthrough, quick-start, boundary and troubleshooting content. Existing Chromium checks continue to cover site-level responsive interactions.


## 2026-12-03 — runnable demo and discovery contract

- Every runnable detail page embeds its own real static demo route in a lazy-loaded iframe, with a visible open-in-new-tab fallback. Do not embed a concept brief or a decorative preview in this slot.
- Display taxonomy tags from the canonical catalogue so users can understand the use-case vocabulary and follow related needs.
- Related blueprints are ranked by shared tags, category and evidence type; show the grounded shared tags as the reason. Do not recommend solely by arbitrary array order.
- The catalogue search supports best-match ranking. Category and tag counts are recalculated against the other active filters; zero-match options are disabled unless already selected.
- Provide explicit clear-search and clear-all controls, including when results are present. Empty states are not the only place where a user can recover from an over-filtered view.
- Browser acceptance must cover search relevance, facet counts, clear controls, the actual iframe route, responsive overflow and the Agent Skill copy button.


## Persistent mobile actions — 2026-12-03

Runnable detail pages render a fixed mobile action bar with two task-oriented actions: Open demo and Quick start. It is hidden at desktop widths, respects safe-area insets, remains visible during scroll and adds bottom content clearance so it does not cover the footer. Concept pages must not render this bar or imply a working demo.

Acceptance requirements:
- Verify the bar is absent/hidden on desktop and visible at mobile widths.
- Verify Open demo points to the item's actual runnable route and opens safely.
- Verify Quick start targets the real quick-start section ID.
- Verify fixed positioning at the viewport bottom, safe-area padding, scroll persistence and no horizontal overflow.
- Verify concept pages have no runnable action bar.


## Automated catalogue completeness gate — 2026-12-03

`scripts/validate-catalog-quality.mjs` validates the canonical catalogue before the site build is accepted. It requires each runnable product to have buyer context, outcome, live-demo/source routes, complete package docs, quick start, walkthrough, implementation boundaries, troubleshooting, evidence and rights disclosure. Concept records are prevented from advertising runnable demos or source packages. Keep this gate aligned with any deliberate catalogue count or evidence-model change.


## Buyer comparison route — 2026-12-03

The generated /compare/ route is the decision layer between catalogue discovery and individual product detail pages. It compares only runnable packages with both a real demo route and a source reference.

The matrix is generated from src/catalog.mjs through src/comparison.mjs; do not maintain a second copy of package facts. It compares buyer fit, stack, runtime, deliverables, working capabilities, customisation and integration scope, functional boundaries, verification evidence and rights. Users may select two or three kits.

Do not invent implementation hours, prices, ratings or winners. Show the integration work documented by each package and explain why cost is context-dependent. Concepts remain excluded until they have a runnable package, demo and source.

Acceptance covers the route, all eight runnable choices, matrix dimensions, two/three-selection limits, rights disclosure, keyboard operation and mobile overflow.

## Live interactive preview mode — 2026-12-04

Two runnable products without committed static preview images (FORMA Modular Desk Configurator and Tracepath) use the actual package route as the detail-page hero preview. The preview itself owns the `#live-demo` anchor, so the user sees and can operate the real product without a duplicate iframe further down the page. The homepage catalogue and quick-detail modal use the same package route in live previews; homepage card frames are lazy-loaded.

Requirements:
- Keep the preview URL sourced from the canonical catalogue `demoUrl`; never hard-code a second route.
- Use a descriptive iframe title, same-origin package route, sandboxed permissions, lazy loading on cards and an explicit open-in-new-tab link.
- Test that the embedded heading comes from the real package page, not placeholder HTML.
- Test the package's own desktop/mobile interaction suite separately; an embedded frame alone is not proof of complete product functionality.


## Guided first-run contract — 2026-12-06

Runnable detail pages place the guided first-run section directly after the real demo and buyer-fit decision, before long-form implementation details.

- Every runnable catalogue record must define `quickStartSteps` and a parallel `quickStartResults` array with the same number of entries.
- Each step states a concrete action; its paired expected result states the observable UI or artifact outcome and preserves important demo boundaries.
- Render each pair as **Action** and **Expected result** in a numbered responsive step card. Do not infer or fabricate completion time.
- Concept pages retain their planning-oriented plain checklist and must not imply a functioning implementation.
- The catalogue validator fails the build when a runnable action has no specific expected result.
- Desktop/mobile Chromium acceptance checks step structure, readable labels, visible content and placement before long-form implementation details.
- Keep product-specific art direction in existing per-package hero themes; the shared guided-step component provides reading rhythm, not a forced visual rebrand.

- The guided first-run heading must remain readable on both light and dark product themes. Use a deliberate local surface or theme-aware foreground; desktop/mobile browser checks include the heading, explanatory copy and kicker in the contrast audit.


## Prompt identity and generation provenance — 2026-12-06

Runnable detail pages expose the package's current published `PROMPT.md` SHA-256 fingerprint and generation-provenance status from the canonical Package Manifest.

- The prompt fingerprint is calculated from the exact packaged file bytes and checked by `npm run audit:prompts`.
- The page must distinguish published prompt identity from a recorded model-generation run.
- When historical generation details are unavailable, display `Not recorded` and state that the fingerprint does not prove the demo was generated from the prompt.
- Do not invent model/provider, coding agent/version, clean-project execution or manual-edit history.
- The same manifest fields travel with source ZIPs and shadcn Registry items; the Agent Skill is instructed to preserve this distinction.
- Desktop/mobile detail acceptance checks the visible hash, status, disclaimer and text contrast.


## Product-specific buyer decision journeys — 2026-12-06

Every runnable package record in `src/catalog.mjs` owns a canonical `decisionPath` model. The static generator renders it in the crawlable detail route. It is intentionally not a generic marketing checklist: every model names the real buyer decision and separates current demo proof from the production integration required.

| Runnable package | Decision model | Decision focus |
|---|---|---|
| `commerce-store` | `commerce-order-path` | Product/SKU truth, server-authoritative cart and hosted checkout/fulfilment |
| `creator-portfolio` | `creator-proof-chain` | Relevant approved work, contribution/service fit and reliable enquiry delivery |
| `local-booking` | `booking-integrity-rail` | Service rules, timezone-safe conflict prevention and confirmation/change lifecycle |
| `analytics-dashboard` | `operations-control-plane` | Signal freshness/meaning, authorised incident action and governed reporting |
| `json-workbench` | `json-transform-pipeline` | Browser-local input, syntax transformation and explicit schema-validation boundary |
| `devtool-launch-kit` | `developer-activation-ladder` | Technical trust, integration clarity and activation/service boundary |
| `micro-saas-marketing-kit` | `subscription-fit` | Product value, illustrative plan fit and absent billing/service implementation |
| `service-agency-leadgen-kit` | `agency-qualification-funnel` | Verified work evidence, engagement scope and qualified enquiry handoff |
| `forma-modular-desk-configurator` | `configurator-constraint-map` | Option compatibility, authoritative price/inventory boundary and specification handoff |
| `tracepath-api-lifecycle-explainer` | `api-trace-path` | Scenario, request/policy explanation and fixture-only trace export |
| `fieldnote-pwa` | `offline-first-lifecycle` | Install/cache readiness, IndexedDB local work and offline recovery/team-sync boundary |

Each model has three stages with four required facts: the buyer's check, what the current demo actually demonstrates, what production would still require, and the stage title. A product-specific note restates the most important limit. The CSS composes these differently (commerce cards, portfolio proof hierarchy, booking rail, operations console, JSON pipeline, activation ladder, subscription-fit panel, agency funnel, configurator matrix, API trace path and offline lifecycle).

Acceptance is enforced at three levels:
- Catalogue quality validation requires eleven distinct model IDs, three complete stages and non-empty decision context for every runnable package.
- Static route audit confirms the generated route carries its matching model ID, exactly three stages, a dedicated composition rule, and a unique model across all eleven runnable routes.
- Desktop/mobile Chromium checks verify the rendered model identity, stage labels/content, navigation anchor, contrast and no horizontal overflow.

The demo/production split must remain factual. Fixture prices, fictional case studies, browser-local forms, sample telemetry, simulated webhook events and local booking requests are never described as production integrations. Automated verification remains distinct from human review and market evidence.

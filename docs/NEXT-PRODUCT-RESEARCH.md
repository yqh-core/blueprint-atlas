## 2026-12-05 — Mobile App / PWA category added

- Added runnable package `fieldnote-pwa`: installable manifest, 192/512 vector icons, Service Worker app-shell cache and offline fallback, IndexedDB worklog, local JSON backup, install help and update UX.
- The package is local-first: no login, cloud sync, remote API, location access or push notifications. An installable PWA does not imply multi-device sync.
- The 16-file package is integrated into catalogue, homepage, detail, comparison, Registry, ZIP/source inventory, provenance, static build, HTTP smoke, deployment smoke and CI.
- Exact-head CI and Preview checks are required before calling the batch validated.

## Next category — Browser Game / Interactive Toy

Study Phaser's game lifecycle and a pinned open-source starter, then create original game mechanics and visual/audio assets. Acceptance: keyboard/touch controls, pause/resume/restart, deterministic state tests, reduced motion, responsive mobile performance and no unlicensed remote assets. A decorative screenshot or inert mock does not qualify as a runnable product.

# Next product research — Interactive Explainer vs Product Configurator

Updated: 2026-12-03

## Decision — 2026-12-04

The Product Configurator was implemented and released as the ninth runnable package in PR #54. The next product is an **Interactive Explainer**, specifically Tracepath — API Request Lifecycle Explorer (GitHub Issue #55).

This choice is based on category signals and buyer fit, not a claim that Blueprint Atlas already has demand. Navattic's 2026 first-party report describes 40,000+ demos created on its platform during the prior year (+43% year over year) and interactive-demo CTAs on 18% of a sampled ~5,000 B2B SaaS websites. It identifies DevTools/cloud infrastructure, data infrastructure, cybersecurity and fintech among common sectors. These are vendor-reported category indicators, not independent market sizing or evidence of Atlas revenue: https://www.navattic.com/report/state-of-the-interactive-product-demo-2026/

The product should not attempt to recreate Navattic, Supademo or a hosted demo-capture platform. Instead, Blueprint Atlas should ship a reusable, self-contained interactive technical explainer blueprint: scenario selection, branching request flow, inspectable system steps, a real SVG architecture visual, illustrative deterministic metrics and a versioned handoff export.

The Configurator and the next Explainer share a standard: meaningful user input must change the underlying state and the visible result. Motion and scroll effects are presentation layers, not substitutes for interaction.

Validate buyer interest through a focused pilot or real conversations before building payment, accounts, hosted analytics or other commercial infrastructure.
## What counts as real interaction

An interactive experience must change its output in response to a meaningful user action. A carousel, hover animation or scroll reveal alone is not a complete interactive product.

For a configurator, users should be able to:
- choose options with visible selected states;
- see dependent options update when compatibility rules change;
- see price, dimensions or other product attributes update from a canonical data model;
- inspect a live preview that reflects the current configuration;
- reset, compare or save a configuration locally;
- export or share a human-readable configuration summary;
- understand which data is sample data and where production commerce integrations begin.

For an explainer, users should be able to:
- change a parameter, step, time range or scenario;
- see a diagram, calculation or data view update from that input;
- move between guided steps without losing context;
- inspect source assumptions and limitations;
- use the core explanation without relying on animation or a high-end GPU.

## Product Configurator acceptance scope

A first release should be a complete, browser-runnable product kit rather than a static showcase:
1. Product catalogue and typed option schema.
2. Dependency/compatibility rules with validation messages.
3. Live price calculation from sample data, with clear currency and tax disclaimers.
4. Responsive preview using original CSS/SVG artwork; add 3D only when it materially improves evaluation.
5. Configuration summary with reset and copy/export.
6. Keyboard and touch operation, visible focus, reduced-motion support and accessible labels.
7. Local-only state and explicit backend boundary; no fake payment or inventory claims.
8. README, PROMPT, DESIGN, manifest, LICENSE, TESTING, CHANGELOG, source provenance and Chromium tests.

## 3D technology choice

Prefer the lightest technology that supports the buyer task:
- DOM/CSS/SVG for simple product states and option-driven illustrations.
- Google model-viewer for standard GLB/glTF model viewing, lazy loading, poster images, descriptive alt text and supported AR handoff.
- Three.js only when custom scene logic, spatial interaction or advanced animation is necessary.

If Three.js is used, resize the renderer to the displayed canvas dimensions, cap drawing-buffer resolution on high-DPI devices, and explicitly dispose of geometries, materials and textures when scenes or models are replaced. Do not ship a 3D dependency merely to make a screenshot look more impressive.

## Competitor and engineering lessons

- Framer requires a live preview for marketplace templates and recommends accurate screenshots, responsive testing, accessibility, performance and asset-rights checks. Blueprint Atlas should let buyers try the actual workflow before they decide.
- Shopify product UX guidance emphasizes clear product information and visible variants; a selected option should be unmistakable and price changes should be shown immediately.
- Shopify's media guidance says 3D viewing needs accessible controls and keyboard operation, and that 3D should not activate unexpectedly on page load.
- Three.js documentation stresses responsive canvas sizing and explicit disposal of GPU resources; model-viewer supports GLB/glTF, lazy loading, poster images and descriptive alternative text.

## Research sources

- Framer live preview: https://www.framer.com/help/articles/adding-a-live-preview-for-your-products/
- Framer template best practices: https://www.framer.com/help/articles/template-best-practices/
- Shopify product page UX: https://www.shopify.com/blog/product-page
- Shopify product media UX: https://shopify.dev/docs/storefronts/themes/product-merchandising/media/media-ux
- Google model-viewer documentation: https://modelviewer.dev/docs/
- Three.js responsive rendering: https://threejs.org/manual/pages/responsive.html
- Three.js resource disposal: https://threejs.org/manual/pages/how-to-dispose-of-objects.html

## Explicit non-goals

- No payment gateway, account system, inventory backend or order API in the first demo.
- No copied competitor code, artwork, brand assets, copy or exact page compositions.
- No unlicensed 3D model or stock image.
- No unsupported performance, sales, conversion or revenue claims.
- No catalogue expansion by template duplication.


## Interactive Explainer research and next product

### Market and buyer signal
- Navattic's 2026 first-party report analysed more than 40,000 demos built on its platform over the prior year and reports 43% year-over-year growth. It also found an interactive-demo CTA on 18% of a ~5,000 B2B SaaS website sample; common sectors include DevTools/cloud infrastructure, data infrastructure, cybersecurity, fintech, logistics and HR tech. Treat this as vendor-published category evidence, not independent market sizing or a guarantee of conversion: https://www.navattic.com/report/state-of-the-interactive-product-demo-2026/
- In Navattic's top-performing cohort, 86% of captures were HTML web captures; common practices include short 5–13-step flows, concise dialog copy, navigation and mobile strategy. This supports real, editable interaction over decorative motion: https://www.navattic.com/report/state-of-the-interactive-product-demo-2026/
- Supademo documents HTML/screenshot capture, hotspots, chapters, branching, embeds and viewer completion/drop-off analytics. These are useful mature-product patterns, but a single Atlas package should not pretend to be a complete demo SaaS: https://supademo.com/features/guided-demos

### Implementation patterns
- Prefer native sticky layout, semantic HTML/SVG and IntersectionObserver. Google's scrollytell documents sticky SVG/canvas charts, panels and progress handlers, with mobile-focused examples: https://google.github.io/scrollytell/
- Scrollama 3.2.0 uses IntersectionObserver, supports resize observers and custom step offsets, and is MIT-licensed. Consider it only if native primitives prove insufficient; record the exact dependency and licence before adoption: https://github.com/russellsamora/scrollama
- Avoid heavy 3D and scroll-jacking. Every explanation must remain understandable as static content and keyboard-operable without animation.

### Chosen package: Tracepath — API Request Lifecycle Explorer
- Buyer: product marketers, developer-relations teams and solution engineers at DevTools, cloud infrastructure, cybersecurity and technical SaaS companies; agencies and AI-assisted developers are secondary.
- Job: explain a complex request path and show how the system behaves across success and failure scenarios without requiring a live backend or sales call.
- Core scenarios: normal request, cache hit, unauthenticated request, rate-limited request and upstream timeout.
- Required stateful interactions: scenario selection updates the active architecture path, step navigation, request/response metadata, explanatory guidance and a deterministic illustrative latency waterfall; direct step selection and free exploration remain available.
- Handoff: versioned JSON and human-readable trace summary, clear sample-data and no-live-telemetry boundaries.
- Release gates: deterministic Node tests for every branch; Chromium acceptance for all scenarios, keyboard/touch, reduced motion, mobile overflow, no console errors and no remote requests; full package documentation, provenance, ZIP/SHA-256, Registry, catalogue/detail/comparison/sitemap and deployed-SHA acceptance.
- Non-goals: screenshot recorder, HTML cloning platform, hosted analytics, CRM integration, lead gating, accounts, payment or live backend.

Implementation brief and acceptance criteria are tracked in [GitHub Issue #55](https://github.com/yqh-core/blueprint-atlas/issues/55).

## Delivery update — 2026-12-04

Tracepath — API Request Lifecycle Explorer has been implemented as the tenth runnable package and released in PR #57 (`850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`). Exact-head CI Run `47234214805` and production acceptance Run `47234463346` passed. The package implements the five branches, scenario-driven SVG route, trace inspector, illustrative waterfall and versioned exports described above. It remains a local deterministic teaching model, not live telemetry or a hosted demo platform. All Rights Reserved; no commercial licence is granted.

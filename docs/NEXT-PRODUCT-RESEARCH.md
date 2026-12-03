# Next product research — Interactive Explainer vs Product Configurator

Updated: 2026-12-03

## Decision

Build a Product Configurator first, then an Interactive Explainer. The configurator extends the existing Commerce package into a higher-value decision tool with a clear buyer task: select a real set of options, understand compatibility and price changes, and produce a configuration summary. The explainer remains a strong second product for education, technical storytelling and data-led content.

This is a product decision hypothesis, not proof of purchase demand. Validate with buyer interviews or a small paid-pilot test before investing in payment infrastructure.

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

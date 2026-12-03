# Build brief — FORMA Modular Desk Configurator

Build a production-quality, browser-only product configurator reference for a premium modular desk. This is a runnable engineering package, not a static product landing page.

## Buyer outcome

A shopper can configure a desk, understand why combinations are incompatible, inspect a live product preview, review an itemised indicative price, save and compare two local variants, and export a versioned specification.

## Required interactions

1. Material, width, depth, frame type, frame finish and accessory selection.
2. Explicit compatibility rules with disabled options and explanatory reasons.
3. Live SVG preview for surface, frame, dimensions and selected accessories.
4. Deterministic price breakdown using integer minor units only.
5. Validation before price/export; do not silently mutate invalid user choices.
6. Save at most two variants in local browser storage and compare differences.
7. Download versioned JSON and human-readable text summary; copy JSON with visible feedback.
8. Reset, keyboard navigation, visible focus, semantic labels, live status announcements and mobile layout.

## Engineering constraints

- Use semantic HTML, CSS, SVG and browser-native JavaScript modules.
- No external runtime dependency, remote font, remote image, icon package, API request or payment service.
- Keep catalogue/rules/price logic in a pure module that is testable under Node.
- Never use eval or dynamic code execution.
- Use integer minor currency units for every calculation.
- Exports include schemaVersion, catalogRevision, productId, reference, selection and itemised price.
- Local storage is explicitly device-local; no account/cloud sync is implied.
- All prices, stock and compatibility data are illustrative fixtures.

## Visual direction

Premium industrial editorial: warm stone canvas, graphite controls, oak/walnut surfaces, restrained copper accents, technical mono labels and generous product-preview space. Use a clear three-stage hierarchy: Configure, Preview, Review. The desktop view should feel like a serious commerce tool; mobile should stack cleanly without horizontal overflow.

## Release gate

Node unit tests, Chromium end-to-end acceptance, accessibility semantics, 390px mobile overflow, package ZIP/source checks, Registry installation, manifest schema, asset provenance audit and production online smoke must all pass. Do not claim real stock, orders, payment, manufacturing or commercial rights.

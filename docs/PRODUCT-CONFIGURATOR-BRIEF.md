# Product Brief — Interactive Product Configurator

Updated: 2026-12-04  
Status: released and production-verified (2026-12-04); acceptance baseline remains authoritative  
Product family: Commerce / Product Configurator  
Proposed package: **FORMA Modular Desk Configurator**  
Scope: Blueprint Atlas only

## Decision

Build a genuinely interactive product configurator as the ninth runnable package. It should demonstrate the core Configure → Validate → Price → Preview → Save/Export journey, not imitate a static product landing page.

The product is a premium modular desk system. This gives the configurator meaningful choices and compatibility constraints without requiring a real inventory, payment provider, account system or manufacturing backend. A buyer can select a tabletop, frame, dimensions and accessories, see a live visual preview and itemised price, receive clear validation feedback, and export a configuration summary.

The first release is a front-end reference implementation with deterministic product data. It must state clearly that prices and availability are illustrative and that no order, stock reservation or payment is created.

## Buyer and job to be done

**Primary buyer:** a small furniture brand, DTC commerce team or agency building a configurable-product storefront.

**Secondary buyer:** an AI-assisted developer who needs a working reference for dependent options, compatibility rules, price calculation and configuration state.

**Job:** let a customer understand the available variants, avoid invalid combinations, see the selected product, and hand off an unambiguous configuration to sales or a future commerce backend.

The package is valuable because it demonstrates a reusable interaction model and a documented integration seam—not because it contains a large number of decorative options.

## Reference patterns and research boundaries

- [VibeFather](https://vibefather.ai/) — benchmark the complete product journey: clear use case, real demo, build brief, source/agent handoff and explicit rights. Do not copy its protected assets, source, prompts or distinctive compositions.
- [Product Configurator reference implementation](https://github.com/afafirmansyah/product-configurator) — study rule-driven option visibility, compatibility validation, integer-cent pricing, configuration snapshots and safe formula evaluation. Its published implementation uses Laravel/Livewire; Atlas should not copy code or adopt its backend stack for this static reference package.
- [Open Configurator](https://github.com/rndaorg/open-configurator) — inspect the user journey around visual feedback, comparison, saved/shareable configurations and responsive storefront patterns. Verify the repository's current licence and dependencies before any reuse; initial research is pattern-level only.
- [Three.js showcase](https://threejsresources.com/showcase) — use as an optional source of visual interaction ideas, not a reason to add WebGL by default.

The first release should use semantic HTML, CSS and SVG. A lightweight SVG product illustration is easier to inspect, test, render on mobile and maintain than a 3D scene. Three.js is justified only if a later buyer task demonstrably requires orbiting or spatial inspection.

## Core interaction model

1. **Choose a configuration:** tabletop material, width, depth, frame finish and accessories.
2. **Evaluate constraints:** incompatible combinations are disabled with an explanation; dependent options update when upstream choices change.
3. **Update the preview:** SVG illustration, labels and dimensions reflect the current valid selection.
4. **Calculate price:** show base price, option adjustments and total in integer minor currency units; never use floating-point arithmetic for money.
5. **Review the configuration:** show selected values, SKU-like reference, dimensions, price breakdown and any validation warnings.
6. **Export:** download a deterministic JSON configuration and a human-readable summary (print-friendly HTML or text). Copy action must provide visible success/failure feedback.
7. **Reset and compare:** restore defaults and compare at most two saved local configurations, with explicit local-only persistence.

## Functional requirements

### Required for v1

- Typed product catalogue: option groups, option values, defaults, price deltas, availability and compatibility rules.
- Deterministic rule evaluator with explicit predicates and outcomes; no `eval`, dynamic code execution or arbitrary user-supplied expressions.
- Dependency handling: e.g. a solid-wood top requires a supported frame; a wide top requires a reinforced frame; accessory compatibility depends on desk width.
- Real-time price breakdown using integer cents/pence (currency label configurable; use one fixed currency in the demo).
- Live SVG preview that updates material, finish, dimensions and selected accessories.
- Invalid-state prevention plus explanatory messages; never silently coerce a user's selection.
- Review panel with configuration summary and export.
- Reset, keyboard operation, visible focus, semantic labels, reduced-motion support and mobile-first layout.
- A small, meaningful local comparison flow (save two variants, compare key differences, remove/reset).
- Deterministic fixtures and unit tests for every rule branch.

### Explicitly out of scope for v1

- Real checkout, payment capture, tax calculation, shipping quotes or fulfilment.
- Live inventory, ERP, PIM, CRM or manufacturing/BOM integration.
- User accounts, cloud save, collaboration or server persistence.
- Claims that the displayed price is a real quote.
- Arbitrary rule scripting, server-side pricing or security-sensitive validation.
- Heavy 3D assets or remote runtime fonts/images.

## Data contract

The package should keep its demo catalogue separate from the UI. Suggested shape:

- `product`: id, title, currency, basePriceMinor, dimensions, optionGroups.
- `optionGroup`: id, label, required, defaultOptionId, options.
- `option`: id, label, description, priceDeltaMinor, availability, visualToken, attributes.
- `rule`: id, severity, when (typed conditions), then (disable / require / warn / price adjustment).
- `configuration`: schemaVersion, productId, selections, calculatedLines, totalMinor, validation, createdAt.
- `configurationSnapshot`: immutable exported selection and calculated values; include catalogue revision so future catalogue changes cannot silently alter an existing export.

Use integer minor currency units. The price engine must be a pure function of product definition + selections. The rule evaluator must be deterministic and side-effect free. Export only validated configurations; if invalid, explain which choices must change.

## UX and visual direction

Give the product its own identity while remaining inside Atlas's technical editorial design language:

- Product-first canvas with a large, legible SVG preview and a compact configuration rail.
- Clear step hierarchy: Build, Preview, Review.
- Option groups use labelled swatches/cards with selected, unavailable and recommended states; do not rely on colour alone.
- Sticky price summary on desktop; a compact total and review action on mobile.
- Use concise, buyer-facing copy. Explain the consequence of a choice, not internal implementation jargon.
- Show the price breakdown next to the total; avoid fake scarcity, fake stock counts, ratings or urgency.
- The initial state must be useful without interaction; all controls must work with touch, mouse and keyboard.

## Engineering deliverables

The runnable package must include:

- `index.html`, `styles.css`, `app.js` and isolated product/rule data modules where appropriate.
- `README.md`: audience, value, prerequisites, local run instructions, expected result and troubleshooting.
- `PROMPT.md`: reproducible build brief and explicit constraints.
- `DESIGN.md`: tokens, type scale, layout, responsive behaviour, component states and interaction rationale.
- `manifest.json`: package id/version, stack, runtime, entry points, capabilities, boundaries, dependencies, licence/provenance and evidence.
- `LICENSE` / notices: preserve the repository's actual rights boundary; do not imply third-party assets are sublicensable.
- `TESTING.md` and `CHANGELOG.md`.
- Dedicated Playwright Chromium acceptance and pure Node unit tests.
- ZIP/SHA-256 and Registry validation through the existing package pipeline.

## Acceptance matrix

| Area | Required evidence |
|---|---|
| Option selection | Each option updates state and preview |
| Compatibility | Every declared incompatibility is blocked with a reason |
| Dependencies | Dependent choices update predictably |
| Price | Base + deltas = total; integer arithmetic; deterministic fixtures |
| Preview | SVG state reflects selected material, dimensions and accessories |
| Review | Summary matches the active configuration |
| Export | JSON parses, schema/version is present, totals match |
| Comparison | Two saved local variants compare correctly |
| Accessibility | Keyboard-only journey, labels, focus, contrast, reduced motion |
| Responsive | 390×844, 768×1024 and 1440×900 without horizontal page overflow |
| Runtime | No console errors, no unapproved external requests, no remote font/media dependency |
| Boundaries | UI and docs explicitly disclaim real stock, orders, payment and live quote |
| Package | Manifest, README, prompt, design, licence notice, tests, ZIP and checksum |

## Release gates

1. Research and data model reviewed against the actual buyer task.
2. UI, copy, responsive states and all interactions complete before pushing the branch.
3. Pure rule/price tests and Chromium end-to-end suite pass.
4. Existing `npm run check`, Registry, package, source-audit and full-site browser checks pass on the exact PR head.
5. Merge only after exact-head CI is green.
6. Production release only after deployed SHA and live route/assets are independently verified.
7. The package remains All Rights Reserved until provenance and rights approval explicitly change that boundary.

## Definition of done

A buyer can configure a valid desk, see why invalid combinations are unavailable, understand the exact demo price calculation, inspect the live visual result, save/compare two local configurations and export a versioned summary. A developer can run the package from its README, understand every dependency and integration boundary, and reproduce the automated tests.

A beautiful product image with non-functional controls does not meet this brief.


## Implementation progress — 2026-12-04

The ninth package is being implemented as a browser-only FORMA Modular Desk Configurator. The first engineering slice uses a pure rule/price core, explicit incompatibility feedback, integer-cent arithmetic, a live SVG preview, local-only two-variant comparison and versioned JSON/text export. No external source code or runtime dependencies are being introduced. The package will not be marked released until the complete Node, Chromium, packaging, Registry and online deployment gates pass.


## Current implementation status — 2026-12-04

Implemented in the development branch:
- pure JavaScript core for option definitions, compatibility rules, integer-minor-unit pricing, deterministic versioned snapshots and comparison;
- browser interface with live SVG material/dimension/frame/accessory updates, invalid-state handling, itemised price, local two-variant save/compare and JSON/text export;
- package README, build prompt, design specification, testing notes, changelog, manifest and rights notice;
- seven deterministic Node unit tests.

Still required before release:
- complete the Chromium journey and responsive/accessibility acceptance;
- generate and commit actual browser-captured desktop/mobile previews;
- pass package ZIP, SHA-256, Registry clean-consumer install, full-site browser and deployment smoke;
- verify the exact deployed merge SHA and all new public routes.

No stock, supplier quote, order, payment, manufacturing or commercial-use claim is made.


## Release record — 2026-12-04

FORMA Modular Desk Configurator shipped as the ninth runnable package in PR #54 (merge SHA `8c7ad594770b0f304701c275b8d68d4f022b8ce6`). Exact-head CI Run `47158422903` and production online acceptance Run `47226486300` passed; the deployed source SHA was verified across 61 routes. The product remains a local reference: compatibility rules, price and availability are illustrative, with no supplier inventory, order or payment backend. All Rights Reserved; no external-use or commercial licence is granted.

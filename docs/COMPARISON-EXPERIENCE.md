# Blueprint Atlas — Buyer comparison experience

Updated: 2026-12-05

## Purpose

\`/compare/\` is a decision workspace for buyers choosing between runnable packages. It is not a popularity ranking, recommendation engine, price calculator or implementation estimate.

## Selection and decision model

- All ten automated-verified packages with both a live demo and source reference are eligible.
- Select two or three packages; concept briefs are excluded.
- Selection summaries show each package's best-fit buyer and explicit non-fit.
- A side-by-side matrix groups 18 decision dimensions into buyer decision, build requirements, included package, production integration, and evidence/rights.
- A "differences only" control hides rows whose documented values are identical across the current selection.
- The table remains keyboard-scrollable and usable on mobile.

## Canonical data and field precedence

The comparison is generated from \`src/catalog.mjs\` and each selected package's \`manifest.json\`. Catalogue records supply buyer-facing descriptions, buyer fit, capabilities, walkthrough, production handoff and post-launch operational ownership. Package manifests supply declared dependencies, data handling, limitations and commercial permission.

If a manifest field is absent, the interface says it is not documented. An empty dependency list is rendered as "None declared in package manifest"; it is not described as proof that the complete deployment environment has no dependencies.

## Cost and evidence policy

Do not invent implementation hours, integration prices, user demand, ratings or product rankings. Show product-specific integration cost drivers separately from concrete production handoff tasks, and name the roles responsible for ongoing operation. The drivers describe scope factors, not implementation-hour or vendor-cost estimates. Actual cost depends on the buyer's existing stack, providers, data model, security requirements and delivery scope.

Automated verification means the named CI and browser checks passed. It does not establish human visual review, production integrations, legal ownership, user adoption or revenue.

## Rights policy

All ten current package manifests declare \`commercialLicense: not granted\`. The comparison explains that public demos, source visibility, ZIP packaging and Registry installation do not grant source-reuse rights. No download or purchase CTA may imply otherwise.

## Acceptance gates

- Ten runnable products appear once; four concepts are excluded.
- Two or three selections render; a fourth selection is rejected.
- Every matrix row is generated from canonical catalogue/manifest data.
- Ongoing ownership is a distinct, package-specific operational responsibility; it does not imply managed maintenance or a service-level agreement.
- Difference-only mode hides identical rows and restores them when disabled.
- Empty selection, one-selection and comparison states are clear.
- Rights and missing data are explicit.
- Keyboard operation, labels, CSP, mobile overflow and browser errors are tested.
- \`/compare/\` remains in sitemap and production online acceptance.

## Production acceptance markers — 2026-12-04

The generated comparison page uses the eyebrow `BUYER DECISION WORKSPACE`, the results heading `Check fit before features`, and loads its matrix from `/compare/comparison.json` through `/compare/comparison.js`. Production smoke must assert these generated markers and the actual JSON request rather than older copy or removed implementation identifiers.

The production smoke also checks `/src/app.js` for the live card/modal preview renderers and `/src/catalog.mjs` for the `live-embed` catalogue records used by FORMA and Tracepath. This verifies the deployed buyer path, not only the comparison HTML shell.

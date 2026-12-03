# Blueprint Atlas — Buyer comparison experience

Updated: 2026-12-03

## Purpose

The comparison route (/compare/) helps a buyer choose between runnable packages before committing to an implementation. It is not a popularity ranking, product recommendation model or cost calculator.

## Compared dimensions

1. **Buyer fit:** intended audience and primary outcome.
2. **Technology stack:** documented frameworks and implementation technologies.
3. **Runtime and setup:** actual local prerequisites and run instructions.
4. **Included deliverables:** the package documentation files and manifest.
5. **Working capabilities:** behaviours implemented in the runnable demo.
6. **Customisation and integration scope:** systems and variables that must be connected or replaced.
7. **Current functional boundaries:** simulations, missing backends and non-production behaviours.
8. **Verification evidence:** exact scope of automated checks and remaining evidence gaps.
9. **Usage rights:** current licence boundary, not an inferred permission.

Users can select two or three packages. The page uses canonical catalogue records and a shared comparison matrix helper; it does not duplicate product facts in a second data store.

## Cost and evidence policy

Do not invent implementation hours, integration prices, user demand, ratings or product rankings. Integration scope is shown as documented work to plan. Actual cost depends on the buyer's existing stack, provider choices, data model, security requirements and delivery scope.

The comparison only includes entries marked automated-verified that have both a runnable demo and source reference. Automated evidence is not human review, production deployment or real-user validation.

## Quality gates

- All eight runnable products appear once; concepts never appear as runnable choices.
- At least two and no more than three products can be compared.
- Every matrix column is generated from the canonical catalogue.
- Every row has a stable decision dimension and grounded source fields.
- Rights remain explicit; comparison does not grant source reuse.
- Keyboard operation, accessible labels, responsive overflow and empty-selection states are tested.
- /compare/ is included in the production sitemap and online route acceptance.


## CSP and accessibility hardening — 2026-12-03

The comparison page must not depend on inline executable JavaScript because the production Content Security Policy is intentionally strict (script-src 'self'). Its interaction code is emitted as /compare/comparison.js and loaded from the same origin. The comparison data is served from a same-origin JSON endpoint; no inline executable script or event handler is used.

Each product choice uses a label containing only its checkbox and descriptive text. The demo link is a sibling anchor, never nested inside the label. The integration row is named "Customisation and integration scope" because catalogue variables are not all production integrations and must not be misrepresented as priced engineering effort.

The Chromium acceptance serves the built site over localhost with a same-origin CSP header and checks that the page loads, the script runs, all eight choices render, selection limits work, links remain separate and mobile layout has no page-level overflow.

# Stage A — buyer-job first homepage and catalogue discovery

**Date:** 2026-12-06  
**Repository:** `yqh-core/blueprint-atlas`  
**Base:** `82e1e59cb35fb3145158bd04964787856a4d311d`  
**Tracking:** [Issue #98](https://github.com/yqh-core/blueprint-atlas/issues/98)

## Why this batch

The catalogue already supports multi-term AND search, best-match sorting, category/evidence filters, seven grouped facets and contextual counts. The homepage nevertheless repeated four fixed product shortcuts above the directory. Those duplicated items already appeared in the catalogue and made visitors recognise product categories before choosing their intended outcome.

This first Stage A slice improves the existing taxonomy rather than adding another overlapping filter system.

## Delivered

- Replaced the repeated commerce/operations/booking/portfolio shortcut cards with six buyer-job paths: launch a product, generate qualified leads, sell online, take bookings, explain a workflow and work offline.
- Each path is mapped to an existing canonical Use case tag. Counts are computed from the catalogue at render time; they are not hand-entered marketing metrics.
- Selecting a path resets conflicting search/category/evidence/sort state, applies that exact use-case tag, updates `aria-pressed`, reveals the matching result count and scrolls to the results. Existing filters and clear-all remain available.
- Reframed the hero and library introduction around buyer outcomes, inspectable demos and implementation decisions.
- Added a compact card-level build-base field. Runnable kits are labelled `BUILD BASE`; concept briefs are labelled `PROPOSED STACK` so a suggested technical foundation is not misrepresented as a built package.
- Kept the existing catalogue card demo actions and concept-only labels. Four screenshot-led previews remain on their product cards with paired desktop/mobile captures; interactive demos remain actual package iframes.
- Updated the isolated browser fixture so desktop and mobile catalogue captures are embedded as data URLs and tested without external network dependencies.
- Added catalogue unit tests for curated intent mappings and browser acceptance for all six paths, exact result counts, reset behaviour, responsive capture loading and mobile overflow.

## Explicit non-changes

- Catalogue inventory remains 15 entries: 11 runnable and 4 concepts. No new package or inflated count.
- Per-product detail-page redesign and comparison-workspace visual redesign remain separate next batches.
- Package Schema, Agent Skill, MCP/CLI, rights approvals and commerce implementation are unchanged.
- All 11 runnable products remain All Rights Reserved. No purchase CTA, checkout, external-use licence or paid source delivery is introduced.
- No Worker route or Wrangler configuration change. Preview is required because `index.html`, `src/` and `styles.css` are deployed inputs; production deployment follows only after merge and exact-source gates.

## Acceptance

One exact-head full CI run must pass syntax, Node tests, build/HTTP smoke, catalogue/rights/asset audits, ZIP and Registry consumer checks, Agent Skill clean install, all 11 product Chromium suites, site Chromium, 11 desktop/mobile detail layouts and comparison interactions. Exact-SHA remote Preview is required for this runtime-input batch. Do not call the work production-verified until the merged runtime SHA is confirmed on both production hosts.

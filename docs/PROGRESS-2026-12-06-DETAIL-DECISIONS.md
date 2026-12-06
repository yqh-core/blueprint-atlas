# Stage 2 — eleven individual buyer-decision journeys

**Date:** 2026-12-06  
**Repository:** `yqh-core/blueprint-atlas`  
**Base:** `dbee79cf449e321b067cd98c53380190ecc67471`  
**Tracking:** [Issue #100](https://github.com/yqh-core/blueprint-atlas/issues/100)  
**Previous stage:** [Issue #98 / PR #99 — homepage buyer intent](https://github.com/yqh-core/blueprint-atlas/pull/99)

## Why this batch

The first homepage stage is complete: buyers can start from six catalogue-backed jobs rather than repeated category shortcuts. The next conversion step is understanding whether a specific implementation is a fit. The current detail generator already has individual art-direction themes, live demos, walkthroughs and production caveats, but the overall reading sequence still makes all products feel like the same kind of offer.

This batch adds a distinct decision model to each of the 11 runnable products. Each model uses canonical catalogue data and separates:
- the question a buyer needs to resolve;
- the behaviour visible in the current real demo;
- the additional production systems and ownership required.

## The eleven decision models

| Product | Model | Buying decision |
|---|---|---|
| Commerce Storefront | `commerce-order-path` | Catalogue/SKU truth → cart/price authority → checkout and fulfilment |
| Creator Portfolio | `creator-proof-chain` | Relevant work → contribution/service fit → enquiry delivery |
| Appointment Booking | `booking-integrity-rail` | Service rules → timezone-safe slot integrity → confirmation and changes |
| Operations Dashboard | `operations-control-plane` | Metric meaning/freshness → authorised incident action → governed reporting |
| JSON Workbench | `json-transform-pipeline` | Local input → syntax transform → output and schema boundary |
| Developer Tool Launch Kit | `developer-activation-ladder` | Technical trust → integration clarity → activation/service boundary |
| Micro-SaaS Marketing Kit | `subscription-fit` | Product value → plan fit → signup/billing readiness |
| Service & Agency Lead Generation | `agency-qualification-funnel` | Evidence → scope/commercial fit → lead handoff |
| FORMA Modular Desk Configurator | `configurator-constraint-map` | Compatibility → authoritative price/availability → exportable specification |
| Tracepath API Lifecycle Explorer | `api-trace-path` | Scenario → policy path → explanatory trace/export |
| Fieldnote Offline Worklog | `offline-first-lifecycle` | Install/cache → local records → offline recovery and sync boundary |

The shared visual vocabulary remains accessible, but the decision composition differs by model. Booking uses a vertical integrity rail; the configurator uses a constraint matrix; the agency page narrows the decision through a qualification funnel; Fieldnote treats install, local data and recovery as a lifecycle.

## Evidence and technical truth rules

- Data belongs in `src/catalog.mjs`; generated HTML must not duplicate product facts manually.
- Actual package README and manifest remain authoritative for runtime dependencies and data handling.
- No demo claims to create an order, appointment, account, payment, webhook, live metric, production trace or remote sync when it does not.
- Sample prices, sample event payloads, fictional case studies and deterministic telemetry remain labelled as fixtures.
- JSON syntax parsing is not JSON Schema/OpenAPI contract validation.
- Fieldnote's IndexedDB and service worker are local browser capabilities; they do not imply team sharing, guaranteed background sync or a server backup.
- Rights disclosure remains All Rights Reserved; no purchase, licence or download action is introduced.

## Implementation and acceptance

A generated decision section is inserted into each runnable detail route. The “On this page” navigation exposes a stable anchor. Eleven separate CSS compositions support distinct information hierarchy and narrow-screen stacking.

Static tests require eleven unique decision model IDs, exactly three stages per product, and complete buyer-check/demo-proof/production-need details. The generated-route audit checks rendered HTML and matching composition rules. Playwright desktop/mobile checks assert unique model IDs, labels, content, text contrast, the valid section anchor and absence of overflow on all eleven routes.

## Out of scope

No new catalogue entry; no concept counted as runnable; no new runtime service; no comparison-workspace redesign; no MCP/CLI work; no account, payment, private download or commercial authorisation activation. Stage 3 comparison workspace follows after this issue is accepted.


## Final merge and production acceptance

- PR [#101](https://github.com/yqh-core/blueprint-atlas/pull/101) merged to `main` on 2026-12-06. Merge commit: `90450ff81603f5d13cfebc2180850598600b7d56`; final PR head: `df0b3a2bae6c57808c978abf3b9409c958dbed67`.
- Exact-head full CI: [Run 47670342814](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342814) — success. Includes 191 Node tests, all eleven product-specific Chromium suites, whole-site Chromium, all eleven detail routes at desktop/mobile, comparison interaction regression and uploaded screenshots.
- Exact-SHA Cloudflare Preview: [Run 47670342825](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342825) — success. The Preview resolver now reads the exact successful Workers Build details route and derives a candidate under Cloudflare's documented Workers Preview hostname convention; the remote smoke then verifies exact `BUILD-INFO.txt` source SHA, routes, CSP and Preview SEO isolation. Preview gate helper changes themselves are included in remote-preview scope.
- Production online acceptance: [Run 47670748780](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670748780) — success. Main and deployed build source both equal `90450ff81603f5d13cfebc2180850598600b7d56`. Canonical host `https://blueprint.digdevbox.com`: 81 routes passed plus canonical/sitemap/robots/frame policy. Rollback alias `https://blueprint-atlas.yqhgry.workers.dev`: same 81 routes passed with canonical origin set to the custom domain.
- [Issue #100](https://github.com/yqh-core/blueprint-atlas/issues/100) is closed as completed. Stage 3 comparison-workspace refinement is next.
- Commercial boundaries unchanged: 11 runnable packages remain All Rights Reserved; Issue #61 is not resolved; Issue #79 remains open. No production D1/R2, login, checkout, payment, entitlement or paid downloads were activated.

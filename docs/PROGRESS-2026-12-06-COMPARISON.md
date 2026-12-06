# Stage 3 — comparison workspace buyer decision flow

**Date:** 2026-12-06  
**Repository:** `yqh-core/blueprint-atlas`  
**Base main:** `067abddbd2941c845c97f2fab9f2eae6f9c2270d`  
**Tracking:** [Issue #102](https://github.com/yqh-core/blueprint-atlas/issues/102)  
**Prior production runtime:** `90450ff81603f5d13cfebc2180850598600b7d56`

## Audit findings

The comparison generator already reads all eleven runnable packages and package manifests, and the matrix contains eighteen dimensions across five grounded groups. The main defects were buyer-facing:
- static copy still claimed ten packages although the source dataset contained eleven;
- the first three catalogue entries were preselected without checking whether those products solve a comparable buyer task;
- the summary omitted the primary business outcome and did not expose package files/source links or integration drivers as separate decisions;
- difference-only filtering provided no live count or explicit zero-difference state;
- long matrix content and three-product comparison needed stronger reading context at desktop and mobile.

## Implementation in this batch

- Public count and rights copy are derived from `comparablePackages(blueprints)`; no hard-coded total.
- Start with zero selected products. Ask the buyer to choose two relevant packages first; allow a third only after that.
- Summary makes primary outcome, best-fit buyer, not-fit case, included package contents, demo/source/detail links, declared dependencies, external prerequisites, production handoff and ongoing ownership visible.
- Integration cost drivers, package files and production handoff have separate disclosures. Their contents are grounded in canonical package/manifest data; no invented time or money estimates.
- Difference-only state provides an accessible live count and explicit zero-difference message. Eighteen matrix factors remain grouped; cells retain product/factor context and readable full-detail disclosures.
- Desktop table gains sticky header/first-column context. Mobile retains card-like cells and adds product labels without page-level horizontal overflow.

## Acceptance evidence to record

- Exact-head CI and exact-SHA Cloudflare Preview must pass on the same PR head.
- Browser acceptance exercises initial zero-selection, 2-product and 3-product comparisons, max-selection rejection, show-all/some/all/zero differences states, full-detail disclosures, source/demo links, keyboard/touch and 390px overflow checks.
- After merge, Online Deployment Acceptance verifies actual deployed source SHA and both canonical/rollback hosts.
- Do not interpret passing tests as evidence of commercial demand or rights clearance.

## Commercial boundary

No new products or pricing are added. All eleven runnable packages remain All Rights Reserved. Issue #61 is not resolved. Issue #79 remains open. No account, payment, entitlement, private download or production D1/R2 activation is included.

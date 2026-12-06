# Private source delivery resolver and withdrawal recheck

**Date:** 2026-12-06  
**Repository:** `yqh-core/blueprint-atlas`  
**Base:** `bb381677b6781f3f22089132487eefcb96f4055a`  
**Verification status:** implementation and regression tests are included in this batch; accept only after the exact-head GitHub Actions result is green.

## Why this batch

PR #91 introduced an immutable private artifact registry with `staged → available → withdrawn` lifecycle and a `getAvailablePrivateSourceArtifact()` read model. PR #90 introduced a route-ready but unmounted download handler. The remaining connection between them was a trusted resolver, plus a final registry recheck before bytes are read.

The handler previously revalidated order and grant state before object access but reused the first artifact snapshot. That left a stale-snapshot window if an artifact was withdrawn after initial resolution.

## Delivered in this batch

- Added `createPrivateSourceDeliveryScopeResolver()`, which accepts only a database and trusted package-manifest loader; it does not accept request URLs, paths, object keys or client-supplied rights.
- Added an available-record read model exposing the immutable registry rights needed to compare package-manifest rights exactly; retained the existing artifact-only lookup API for compatibility.
- The resolver requires exact package ID, package version, licence version, external-use status and commercial-licence match before returning a scope.
- The download handler resolves again after owner-scoped order/grant revalidation and immediately before the private bucket read. Missing/withdrawn artifacts are denied; registry or manifest failures return 503 and fail closed.
- Added registry tests for staged denial, approved promotion, exact manifest/rights match, mismatched rights/version and withdrawal.
- Added handler regression coverage proving a changed/withdrawn delivery scope is resolved twice, denied before authorization and never read from R2.
- Corrected README's state split: current main SHA `bb381677…` is documentation-only; deployed Worker runtime SHA remains `26d54ef1…`, accepted on both production hostnames in Run `47659998913`, Attempt 2.
- Updated the current continuity handoff and commercial entitlement architecture.

## Verification and deployment boundary

This batch changes only `lib/`, `test/` and documentation. It does not change `worker.js`, Wrangler configuration, static build inputs, catalogue assets or public routes. Per `scripts/preview-scope.mjs`, remote Preview is not applicable unless the final diff includes a deployed runtime/build path. No production deployment or online production smoke is expected.

The full CI workflow remains the acceptance authority for syntax, unit tests, build, HTTP smoke, package archive/Registry/Agent Skill consumers, Chromium package suites and site browser regressions. Do not describe the batch as accepted until the exact final PR head has passed.

## Explicitly not activated

- No production D1 migration (0001 or 0002).
- No production R2 bucket/binding or real private artifact.
- No production identity/session provider or secret.
- No mounted Worker download/webhook route.
- No real rights owner approval, external-use licence, seller authority, payment processor, checkout, grant issuance or paid download.

All 11 runnable packages remain All Rights Reserved. Issue #61's publisher attestation, exact-scope rights approvals and seller/legal readiness remain external blockers.

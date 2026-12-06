# Current authoritative handoff — 2026-12-06 after PR #96 production closeout

- Repository/scope: `yqh-core/blueprint-atlas` only.
- Main before the current private-delivery resolver batch: `bb381677b6781f3f22089132487eefcb96f4055a` (PR #96; documentation-only).
- Deployed production Worker source SHA: `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9`. Do not confuse this runtime SHA with the newer docs-only main SHA.
- Canonical host: https://blueprint.digdevbox.com. Rollback/diagnostic alias: https://blueprint-atlas.yqhgry.workers.dev. Both passed **81/81** public routes and exact-source checks against the same runtime SHA in Online Deployment Acceptance [Run 47659998913, Attempt 2](https://github.com/yqh-core/blueprint-atlas/actions/runs/47659998913). Canonical tags and sitemap on both hosts point to the custom domain.
- PR #94 restored `workers_dev`, Preview URL support and Fieldnote clean URLs; PR #95 closed exact-SHA dual-host acceptance and corrected Preview trigger scope; PR #96 synchronized README, migration notes and handoff. PR #96 changed no Worker runtime input and did not trigger a new production deployment.
- Latest main CI evidence before this batch: PR #95 [Run 47659682109](https://github.com/yqh-core/blueprint-atlas/actions/runs/47659682109) and PR #96 [Run 47660398157](https://github.com/yqh-core/blueprint-atlas/actions/runs/47660398157) succeeded. The corresponding Preview-scope workflow correctly does not deploy remote Preview for documentation-only changes.
- Product baseline: 15 catalogue entries (11 genuinely runnable packages + 4 concepts). PR #93 is the latest product-preview/parity implementation; homepage and detail previews use real captures or real interactive iframes, with desktop/mobile browser acceptance. Do not count concepts or recolours as runnable packages.
- Commercial engineering baseline: PRs #88–#91 established provider-neutral webhook ingress, verified event dispatch, route-ready private delivery and an immutable staged/available/withdrawn private artifact registry. The delivery handler remains unmounted by `worker.js`.
- **Current engineering batch (based on the main SHA above):** connect the handler's injected scope resolver to the immutable registry read model; require exact package/version/licence and registry-rights agreement with the trusted package manifest; re-resolve the scope after account/grant rechecks and immediately before R2 read so withdrawn artifacts cannot be served from a stale lookup. See [the batch checkpoint](docs/PROGRESS-2026-12-06-PRIVATE-DELIVERY-RESOLVER.md). This batch changes unmounted libraries/tests/docs only; it must not change Worker routing or activate production services.
- The complete commercial delivery architecture is documented in [COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md](docs/COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md). The handler, resolver and migration are engineering contracts/test fixtures only; production D1/R2, login/session provider, webhook/download routes, promoted real artifact and paid fulfilment remain disabled.
- Rights/seller blockers remain external evidence, not code tasks: Issue [#61](https://github.com/yqh-core/blueprint-atlas/issues/61) tracks publisher attestation and package-specific signed approvals. All 11 packages remain All Rights Reserved; the keyring and approval registry are empty. Seller legal entity, payout jurisdiction, tax/consumer/refund/privacy/support readiness remain unverified. Do not select or activate a payment processor, issue live grants, publish paid assets or expose purchase/download CTAs.
- Other open planning gates at this checkpoint: [#9](https://github.com/yqh-core/blueprint-atlas/issues/9) reproducible source distribution (rights-gated public release), [#10](https://github.com/yqh-core/blueprint-atlas/issues/10) PR-only CI after branch protection is confirmed, and [#79](https://github.com/yqh-core/blueprint-atlas/issues/79) account/refund/private-delivery engineering completion.
- Operating method remains: one consolidated implementation batch; full tests/docs/GitHub progress first; one exact-head CI run; Preview only when deployed runtime/build paths change; deploy and production-smoke only when the merged Worker runtime changes. Never turn a skipped Preview or successful unit test into a production/commercial claim.
- Next product-supply priority after this delivery integration: expand from 11 to 20 distinct runnable packages across missing business verticals, each with unique design, real workflow, live demo, source/asset provenance, responsive evidence and package-specific browser tests. Then deepen same-package model/build-variant evidence and MCP distribution against the existing Package Schema before CLI. Preserve the shared schema and Agent Skill compatibility.
- No production DNS changes, manual production deployment, checkout enablement, public stable release or paid-download activation is part of this batch.

---

## Historical continuity records





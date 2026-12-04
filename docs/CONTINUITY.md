> **Current update — 2026-12-04:** PR #65 product release `03961259bc674dbba07d264f4f75d1ba9e18f890` is deployed and passed production online acceptance Run #34 (70 routes). PR #66 acceptance-tooling correction merged as `5216abe9fe05a848ff89e44928a4e6220f3689a8` after CI Run #327; it did not change product code.
>
> Use the root [CONTINUITY-NEXT.md](../CONTINUITY-NEXT.md) as the authoritative next-session handoff; this file retains the prior project snapshot.
>
> **Current update — 2026-12-04:** PR #64 merged as `c584ad6ed8b161e50954d2f7717f098d466005a1` after exact-head CI Run #321 passed. It changes only the online acceptance workflow; production product source remains PR #57 merge `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`. The active feature slice is `feat/complete-interactive-kit-previews`; it is not merged or deployed.
>
> For the next session, use the root [CONTINUITY-NEXT.md](../CONTINUITY-NEXT.md) as the authoritative handoff; this document preserves the previous project snapshot.
>
# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-04  
Repository: https://github.com/yqh-core/blueprint-atlas  
Scope: Blueprint Atlas only.

## Production baseline

- Production URL: https://blueprint-atlas.yqhgry.workers.dev
- Latest merged release: PR #57, merge SHA `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310` (Tracepath).
- Exact-head full CI Run `47234214805` passed.
- Production online acceptance Run `47234463346` verified the deployed SHA across 68 routes, canonical URLs, sitemap, robots and same-origin demo framing.
- Catalogue: 14 entries — 10 runnable packages and 4 concept briefs.
- All ten runnable packages have dedicated detail journeys, demos, package manifests, ZIP/SHA-256 and Registry validation paths. These are technical/automated evidence, not human usability or buyer-demand evidence.
- The production release remains All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale rights are granted.

## Current development batch — PR #60

PR: https://github.com/yqh-core/blueprint-atlas/pull/60  
Branch: `feat/buyer-comparison-agent-handoff`

The batch upgrades all ten runnable detail pages with manifest-backed dependencies, data handling and schema version; extends buyer-facing comparison to five decision groups and 16 documented dimensions; adds buyer-fit summaries and a differences-only filter; improves the Agent Skill's discovery, rights and evidence workflow; and prepares an 8–12 interview buyer-validation protocol.

### CI incident and correction

- Earlier exact head `7a91599d335ecb0af881b5126d3f676b9b301ec1` passed 41 Node tests but failed the build because the catalogue route ID `commerce-store` was incorrectly assumed to equal the package source directory `commerce-storefront`.
- Corrected the detail-page generator to resolve the package directory from the canonical package source URL.
- Fix commit: `cf059d2c3b31ff9ff14a0276451495fd9da33952`.
- The fix commit is on the PR branch. A full CI run for this exact SHA has not yet been observed. Do not merge until exact-head CI passes.
- Production deployment and online acceptance are separate post-merge gates.

## Product and distribution facts

- The ten runnable packages are JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking, Creative Portfolio, FORMA Modular Desk Configurator and Tracepath API Request Lifecycle Explorer.
- The comparison workspace is a buyer decision aid, not a price calculator or ranking. It must show documented engineering/integration differences and evidence without inventing hours, costs, ratings or adoption.
- Canonical package contract: `schemas/package-manifest.schema.v1.json`, schema version `1.0.0`.
- The first Agent Skill is shipped and CI-validated in a clean consumer project. It consumes package manifests and must fail closed when `commercial.commercialLicense` is `not granted`.
- MCP and standalone CLI are deferred until repeated real workflows demonstrate a need. Do not build adapters speculatively.
- ZIP/SHA-256 and shadcn Registry are technical distribution mechanisms. Public source visibility, successful installation or a Skill does not grant reuse rights.
- No public paid download, checkout, paid entitlement, purchase or revenue is evidenced.

## Rights and buyer-validation gates

- The source/third-party asset inventory is recorded in `docs/ASSET-PROVENANCE.md` and `assets/provenance.json`.
- Technical inventory found no declared package runtime dependencies, bundled web-font files, third-party icon packages, package-local third-party raster images or remote package runtime calls.
- This inventory is not a legal opinion or proof of authorship. Publisher authorship attestation remains pending.
- Root and all ten package licences remain All Rights Reserved; every package manifest keeps `commercialLicense: not granted`.
- Buyer interview protocol: `docs/BUYER-VALIDATION-PLAN.md`. It requires 8–12 target-role interviews based on recent comparable work, an observed demo task and an evidence log. Interviews have not been conducted.
- Owner/rights and buyer-evidence gates are tracked in Issue #61: https://github.com/yqh-core/blueprint-atlas/issues/61.
- Do not enable paid checkout, paid downloads or commercial-use promises until the rights owner confirms the rights chain, approves exact versioned licence terms and qualified legal review is complete. Buyer opinions or stated willingness are not purchases.

## Delivery discipline

- Keep the existing single-job CI topology; do not add matrices or duplicate main-branch full CI.
- Batch related changes into a coherent PR and run full verification once on the final exact head.
- Do not poll repeatedly. Inspect the failed job logs once, fix the root cause, and verify the exact corrected SHA.
- Keep production online smoke separate from PR CI.
- Do not report a feature, release, deployment, rights grant or buyer validation as complete without its corresponding evidence.

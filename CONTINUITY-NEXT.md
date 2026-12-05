# Blueprint Atlas — continuity handoff


## Latest verified checkpoint — 2026-12-05

- Scope: this repository only. Production remains on PR #67 merge `8f4005f4016b0c0a85ae6eabbe1d4b38b2dc4e4f`; PR #69 remains open, unmerged and not deployed.
- PR #69 branch: `feat/detail-structure-comparison-supply-chain`; base `5663b9dfada0e62646c991adc0f1761d053eb6e8`.
- Previous exact PR head `f358cf5e5eedc61ddc7da738d361f91a503c2a33`: CI Run #388 passed its single verify job; Preview acceptance Run #3 passed and confirmed the exact deployed source SHA plus 70 routes, Preview canonical/sitemap/robots and frame/CSP policy.
- Product catalogue: 14 entries (10 runnable packages, 4 concepts). Comparison includes 18 manifest/catalogue-backed buyer dimensions. Package Manifest Schema v1.0.0 and the Agent Skill remain unchanged; MCP/CLI are deferred.
- This batch extends the catalogue's five primary discovery facets with Industry and Stack. The new tags are grounded in existing catalogue metadata, counts remain contextual, AND semantics are preserved, and the two deeper facets are collapsed by default.
- Before treating this taxonomy batch as complete, require full exact-head CI and the separate Cloudflare Preview smoke. Do not merge, deploy production, dispatch releases or change rights.
- Rights: all ten packages remain All Rights Reserved; publisher authorship attestation is pending; there is no real signed approval record or trusted key. Do not enable source downloads, commercial/client-use entitlements or checkout.

## Operating rules

- Implement one buyer-facing vertical slice with metadata, UI, responsive layout, unit/Chromium tests and durable project docs in one consolidated change.
- Keep the existing single verify job. Full CI and Preview smoke are separate necessary gates, not duplicates. Batch branch updates so one final exact head triggers each gate once; do not manually dispatch a duplicate.
- Do not split jobs/matrices or add broad path filters without new measured evidence. The historical waste came primarily from repeated partial pushes and superseded heads, not demonstrated queue saturation.
- Record only tested SHA/run IDs and distinguish CI, Preview, Production and legal-rights evidence.

Updated: 2026-12-05

## Scope and operating rules

- Work only in `yqh-core/blueprint-atlas`; do not switch to other projects.
- Keep PR #69 open and unmerged. The maintainer explicitly instructed: no merge and no production change for now.
- Do not grant commercial rights, publish downloadable source, enable checkout or imply client-delivery/resale rights. All ten runnable packages remain All Rights Reserved; `commercialLicense: not granted`; publisher attestation remains pending.
- Keep Package Manifest Schema v1.0.0 and the Blueprint Atlas Agent Skill compatible. MCP/CLI remain deferred.
- Batch coherent vertical slices, update docs and tests together, push once, inspect one exact-head CI result. Do not run duplicate Actions for an unchanged head or poll continuously.

## Production baseline

- Production URL: https://blueprint-atlas.yqhgry.workers.dev
- Last verified product release: PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- Production online acceptance Run `47325603095` verified 70 routes against the deployed PR #67 product SHA, including canonical, sitemap, robots and frame policy.
- Current main head at the PR #69 base: `5663b9dfada0e62646c991adc0f1761d053eb6e8` (follow-up documentation checkpoint).
- Never describe PR #69 as part of production until a later approved merge and a matching production BUILD-INFO/online acceptance.

## PR #69

- PR: https://github.com/yqh-core/blueprint-atlas/pull/69
- Branch: `feat/detail-structure-comparison-supply-chain`.
- PR base: `5663b9dfada0e62646c991adc0f1761d053eb6e8`.
- The earlier Preview functional acceptance was run by the maintainer against `6924288ea477e13eb5fde8a0fcd5a15a891951df`: exact BUILD-INFO, 69/70 route/content assertions, Demo/CSP/iframe/methodology route checks passed. The one reported `/robots.txt` mismatch and canonical/sitemap warnings represented correct Preview noindex/disallow isolation, not product defects.
- The Preview acceptance interpretation is documented in PR discussion. Do not reopen the old Cloudflare Preview failure investigation; `wrangler.jsonc` `previews: {}` resolved it.
- Previous Smoke-tool-only code head `7c0228e5b14ada6ddae24c0b27a1c8fa05e46656` passed full GitHub Actions CI Run #364 (`47478396823`) and Cloudflare Preview build `cfe82f62-d946-4813-b193-16aa30293489`, preview URL `https://57414ab7-blueprint-atlas.yqhgry.workers.dev`.
- On head `56291712059d826d6865bc39e43b40a8ebc2caf6`, Run #366 (`47479039557`) passed npm checks, Registry, package tests and all ten package Chromium suites but failed the full-site browser test because its detail TOC still expected 13 rather than 14 links. The test is now updated to require the “Ongoing ownership” anchor and section text. The next exact head must pass before this buyer batch is considered green.
- Exact buyer-ownership/TOC validation head `321107c42e9dcccf2eaccd48cdd43c94dbbbf818` passed CI Run #367 (`47479270074`) and Cloudflare Preview Build `bf5dac5b-1cb0-4eba-b635-96de710fc562`; current Preview `https://c5bb9ca3-blueprint-atlas.yqhgry.workers.dev`.
- The next asset-integrity batch adds reproducible `gitBlobSha1` values for all 11 shared media files; CI recalculates them from raw bytes. This records Git object identity, not authorship or permission.
- Run #370 (`47480087301`) passed on `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef`; Run #371 (`47481239204`) passed on `4e2818279810244966197a6213171a6673bf93fb`, including the 123-file package inventory audit and all browser gates. Cloudflare Preview Build `4667c219-6e75-4dff-ad3d-dffafb648654` succeeded.
- The package source manifest's actual tree identifier is `176ad3816ddbfa93522be0b4259e05f9cb76ee47`, distinct from source commit `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef`.
- The current verified head `8a10e6071528c4161fbc42747855e3bbdf09a0e3` passed Run #372 (`47481517400`) and Cloudflare Preview Build `ed479cc6-e127-4208-b915-44fc01734d1e`. It adds source-manifest structural tests and release-authorization fail-closed fixture tests. Passing an isolated fixture does not grant rights to real packages.
- The next batch binds package ZIP contents to the 123-file source inventory before packaging and after extraction, and adds global/per-package source inventory digests to release-manifest records; this is technical integrity, not a licence grant.
- The current PR head is the commit containing this handoff. Always read PR #69 metadata before assuming its exact SHA or CI result.

## Smoke gate semantics

- `DEPLOY_SMOKE_MODE=preview`: exact deployed SHA, route/content, redirect, same-origin Demo framing/CSP; production-origin canonical/sitemap URLs; `noindex,follow`; `Disallow: /`.
- `DEPLOY_SMOKE_MODE=production` (default): exact deployed SHA, route/content, redirect, same-origin canonical/sitemap URLs, indexable page metadata and `Allow: /`.
- Sitemap is tested separately at `/sitemap.xml`; a `Sitemap:` directive inside `robots.txt` is optional.
- The mode-aware Node fixture tests passed in the PR #69 Run #364 head. The assistant environment cannot resolve the public Preview hostname, so do not claim an assistant-executed remote HTTP Smoke. The maintainer's 6924288 Preview result remains the accepted prior remote functional evidence.

Example for a current Preview (replace the values with the newest PR check's exact SHA and URL):
```powershell
$env:EXPECTED_DEPLOY_COMMIT="<exact-preview-source-sha>"
$env:DEPLOY_SMOKE_MODE="preview"
$env:PRODUCTION_ORIGIN="https://blueprint-atlas.yqhgry.workers.dev"
npm run smoke:deployed -- https://<current-pr-preview-host>
```

## Product baseline

- 14 catalogue entries: 10 runnable packages and 4 concept briefs.
- Ten runnable packages: JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking, Creative Portfolio, FORMA Modular Desk Configurator and Tracepath API Request Lifecycle Explorer.
- Each runnable package has a real demo, source package, README/PROMPT/DESIGN/manifest/license/testing docs, buyer fit/non-fit, prerequisites, walkthrough, technical boundaries, production handoff and rights disclosure.
- Comparison workspace selects up to three runnable packages; it now compares 18 grounded dimensions across five decision groups, including ongoing operational ownership. No popularity, price or implementation-hour estimates are invented.
- Each of the ten runnable package records has a distinct operationalOwnership statement. Product detail pages and generated Markdown show this post-launch ownership alongside the initial production handoff.
- Detail pages show ten product-specific hero compositions. PR #69 also refines long values and mobile comparison cards.
- Provenance ledger covers all ten packages and shared visual assets. All 11 shared media records now pin their Git blob SHA-1 for reproducible byte-level change detection. The current package inventory has no declared runtime dependencies or third-party assets, but publisher attestation is pending; static inspection and hashes are not proof of authorship.

## Current development priorities

1. Continue product-specific buyer onboarding and clarity: runtime prerequisites, real Demo walkthrough, functional boundary, integration tasks and ongoing owner.
2. Improve source and third-party provenance where factual records exist: exact upstream URL, commit/version, file paths, licence text, notices, modification history, hash and review state. Never invent upstream origins or treat MIT repo licence as covering bundled assets automatically.
3. Keep workflow/tool supply-chain controls: action full-SHA pins, explicit top-level npx versions, Python/Playwright pinning; document transient npx dependency graph as residual risk.
4. Maintain Smoke preview/production separation and test against the actual current Preview source when remote access is available. Production Smoke only after a future explicitly approved deployment.
5. Only after author rights and third-party licences are cleared, define precise Free/Paid/Client/Agency/Resale entitlements and consider paid download/payment plumbing. No premature checkout.



## Rights-owner approval gate — current state

- Release authorization requires `BLUEPRINT_RIGHTS_APPROVAL_REFERENCE=rights/approvals/<id>.json` pointing to an existing approved regular file. Arbitrary text and symlink references are rejected.
- Schema: `schemas/rights-owner-approval.schema.v1.json`; template: `docs/RIGHTS-OWNER-APPROVAL-TEMPLATE.md`.
- Approval must match source commit/tree/inventory SHA-256, root licence, all ten package licences, shared media hashes, exact package IDs and each package entitlement.
- `rights/approvals/README.md` states no real approval record exists; no real record was created. Pending/revoked/stale records fail closed.
- Approval schemaVersion 1.1.0 requires an Ed25519 signature checked against a trusted public-key ring and signed revocation registry. Signature verification proves record integrity/key possession, not the signer's identity or legal authority; verify that out of band before registering a key. Keyring and revocation registry remain empty; actual author attestation and rights remain pending/not granted.


## Release-manifest approval binding

- The formal release workflows pass licence version and repository-local rights approval path to `write-release-manifest.mjs` only after `validate-release-authorization.mjs` passes.
- The manifest captures approval ID/path/date/version, verified Ed25519 signer key/fingerprint, revocation registry hash, approval JSON SHA-256 and Git blob SHA-1 plus source commit/tree/inventory binding.
- Routine CI without approval input writes `rightsApproval: null`; it is not a paid/approved release.
- Node tests verify no-approval CI, exact approved metadata, and rejection of pending/mismatched approval records. No actual approval file exists and no release workflow has been dispatched.


## Current release manifest test correction

- Run #378 (`47483419420`) found a JavaScript temporal-dead-zone issue in the approved-record branch of `write-release-manifest.mjs`: `expectedPackageIds` was referenced before declaration. Routine no-approval CI manifest test passed; approved-record fixture caught it.
- Fixed by defining package IDs immediately after loading the source inventory and reusing them. Next exact head must pass the approved-record test and full CI.


## 2026-12-05 next consolidated batch after Run #380

- Run #380 (`47485292327`) passed on exact head `64a753c6fbdf3ffdecab36f2b0467a2905a583c1`, including site/Worker runtime asset audit expansion.
- The next exact head adds per-run npm/Python dependency SBOM evidence, Ed25519 approval and revocation verification, and product-specific integration cost drivers on all ten detail pages plus an 18th comparison dimension. Run full exact-head CI once after this batch.
- The npm npx dependency snapshot is evidence from the CI cache, not an immutable committed lock. Keep that remaining supply-chain risk explicit.
- PR #69 remains open and unmerged; no production change. Do not add trusted keys, create a real approval, dispatch release workflows or activate paid downloads without genuine rights-owner action.

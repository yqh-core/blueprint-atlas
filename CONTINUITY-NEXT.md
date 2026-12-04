# Blueprint Atlas — authoritative continuity handoff

Updated: 2026-12-04
Repository: https://github.com/yqh-core/blueprint-atlas
Scope: Blueprint Atlas only.

## Current source and production deployment

- Latest main and deployed product source: PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- Production: https://blueprint-atlas.yqhgry.workers.dev.
- PR #67 exact-head CI Run #47325297482 passed all syntax, Node, build, package ZIP/SHA, Registry, schema, catalogue, provenance, Worker dry-run and Chromium acceptance checks.
- Production online acceptance Run #47325603095 passed 70 routes plus canonical URLs, sitemap, robots and frame policy; tested deployed source SHA exactly matches `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- PR #64 repaired online smoke workflow (merge `c584ad6ed8b161e50954d2f7717f098d466005a1`, CI Run #321). PR #66 aligned comparison smoke assertions and added deployed client-bundle checks (merge `5216abe9fe05a848ff89e44928a4e6220f3689a8`, CI Run #327); production Run #34 (`47303800935`) passed 70 routes.
- Catalogue: 14 entries — 10 runnable packages, 4 concept briefs. All ten runnable packages have dedicated buyer journeys, real demos, package manifests, ZIP/SHA-256 and Registry validation. Comparison workspace retains 16 grounded dimensions across five groups.
- PR #67 adds ten distinct product-level detail art directions, delivery profiles in comparison summaries, and continuous package-manifest-to-provenance-ledger consistency checks.
- Package Schema v1.0.0 and Agent Skill are shipped. MCP/CLI remain deferred.
- Rights: all ten packages remain All Rights Reserved; `commercialLicense: not granted`. Publisher authorship attestation remains pending. No commercial reuse, client delivery, paid downloads or checkout are authorised.

## Product and competitive strategy

- Compete with VibeFather on the complete buyer path: discovery → real demo → prompt/design/source → reproducible verification → agent handoff → explicit rights.
- Differentiation: Build → Verify → Ship. Explain what works, what is illustrative, how to run, how to integrate, what remains and what rights are not granted.
- FORMA already covers Product Configurator; Tracepath already covers Interactive Explainer. Do not add near-duplicates or inflate catalogue count. Expand only where a distinct buyer task is not served by the current ten packages.
- Agent Skill is active. Defer MCP/CLI until repeated workflows demonstrate value beyond the website and Skill.
- External interviews are not an active development or release prerequisite. Automated tests are the engineering gate; they are not proof of user adoption, purchase intent or revenue.
- No traffic, user, conversion or revenue claims without measured evidence.

## Completed second-pass batch

- PR #67: `feat/second-pass-product-art-direction`, merged as `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- Ten runnable detail pages use product-specific visual systems; buyer demos, content, boundaries and rights remain intact.
- Comparison summaries surface runtime, dependencies, production handoff count and data handling; full 16-dimension matrix is preserved.
- Provenance CI cross-checks manifest source origin, attestation, dependencies and third-party asset inventory against the central ledger.
- Exact-head CI Run #47325297482 passed; production acceptance Run #47325603095 passed 70 routes against the exact deployed SHA.
- No rights or checkout activation. All Rights Reserved remains active; publisher attestation is pending.

## Next development batch

1. Refine product-specific first-screen compositions and actual demo framing using the new art-direction themes; check contrast and responsive reading order across all ten pages.
2. Improve comparison matrix scanability and mobile ergonomics, especially long handoff and limitations cells; keep all 16 grounded dimensions.
3. Continue rights-chain review and CI supply-chain hardening (including pinned GitHub Action SHAs and transitive CI tool inventories).
4. Keep Package Schema v1.0.0 and Agent Skill stable; consider MCP only after a repeated workflow demonstrates value beyond the website and Skill.
5. Do not add duplicate Configurator/Explainer products, grant commercial rights, or enable checkout before explicit owner approval.

## Delivery discipline

1. Read this handoff, `docs/ROADMAP.md`, `docs/PROGRESS.md`, the current open PR and the exact current workflow before editing.
2. Ship one coherent buyer-facing vertical slice with UI, responsive behaviour, copy, tests and docs together.
3. Before opening a PR, preflight changed JavaScript, Python, YAML and shell syntax plus local tests/build where the runtime is available.
4. Push the finished batch once; let PR synchronization trigger full CI. Do not manually dispatch a duplicate run for the same head.
5. Inspect one exact-head result. If it fails, inspect the failing step once, fix the root cause in one consolidated update, and validate the new exact head.
6. Merge only after green exact-head CI. Product changes require Cloudflare deployment and the self-triggered online smoke against the deployed source SHA. Acceptance-tool-only changes trigger smoke against the current deployed source.
7. Keep the single-job CI topology; avoid matrices, repeated polling and duplicate runs.
8. Update README, ROADMAP, PROGRESS, continuity and reusable playbooks with verified SHAs and run IDs.



## Current follow-up batch — structural UX and CI supply-chain hardening

- Active branch: `feat/structural-detail-and-comparison-ux`, based on main `5663b9dfada0e62646c991adc0f1761d053eb6e8`.
- Added product-specific structural compositions for all ten runnable detail pages: each has a distinct hero grid, demo proportion/placement, reading hierarchy and product-specific visual treatment. Responsive breakpoints restore a predictable copy → demo reading order; real iframe demos remain real package routes.
- Improved comparison ergonomics without deleting or summarising away any of the 16 dimensions: sticky row labels/header, safer long-text wrapping, zebra scan lines, differences emphasis, scroll containment and mobile horizontal scroll snapping.
- Pinned external GitHub Actions in all five workflows to full commit SHAs; added `scripts/audit-workflow-pins.mjs`, package script and CI gate. Provenance ledger now records the exact upstream action commits.
- **Not yet complete:** exact-head CI and production smoke have not yet been run for this branch. Do not claim this batch shipped until checks pass and PR is merged.
- **Transitive CI tools:** root package lock remains empty; `npx` tools have exact top-level versions, but their full transitive dependency/SBOM and licence closure is not yet captured. This is an explicit remaining audit task, not a completed audit.
- Package Schema v1.0.0 and Agent Skill remain unchanged. MCP/CLI deferred. All ten packages remain All Rights Reserved; `commercialLicense: not granted`; publisher authorship attestation pending; no checkout or paid distribution authorised.

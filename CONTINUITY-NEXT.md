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


## 2026-12-04 — PR #69 buyer decision batch: exact-head CI passed, Cloudflare build blocked

- Active PR: https://github.com/yqh-core/blueprint-atlas/pull/69; branch `feat/detail-structure-comparison-supply-chain`; exact head `743b200c66d2cff5395e0506cac1b02720b45e0b`.
- GitHub Actions CI Run #352 (`47346701068`) completed successfully. Its single `verify` job passed syntax/tests/build/HTTP smoke, schema/catalogue/provenance/workflow audits, Worker dry-run, all ten package Chromium suites, the full-site browser suite, ten product detail desktop/mobile layout checks, buyer-comparison CSP/interaction checks, ZIP/SHA-256 packaging, clean Registry consumer installation and evidence upload (78 files).
- Detail layout audit: ten distinct product identities, eight computed desktop grid compositions and 20 responsive screenshots. The full-site Chromium suite reported ten buyer-fit/production-handoff detail journeys and no horizontal overflow or page errors. The comparison browser suite asserts 10 selectable kits, 16 comparison dimensions, 3 selected-product summaries and separate package dependencies, buyer prerequisites and production integration fields; differences-only, selection limits, empty state and 390px layout are exercised.
- **Cloudflare gate is not green:** Cloudflare Workers Builds check run `145088523403` for this exact head failed (build ID `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`). The check has no annotations or diagnostic text and produced no preview/deployment URL. The earlier Cloudflare PR comment refers to an older commit and is not evidence for this head. Do not merge or claim online acceptance.
- The CI Wrangler dry-run succeeded but does not test Cloudflare's remote Workers Builds configuration, credentials, Preview command or actual deployment. The current production baseline remains PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; production online acceptance Run `47325603095` verified that exact deployed SHA across 70 routes. It does not validate PR #69.
- Next gate: inspect Cloudflare Workers > blueprint-atlas > Deployments > View Build History for build `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`; resolve the actual remote build/preview failure, rerun against the unchanged exact PR head where possible, verify a preview URL and run the deployed smoke against its exact source SHA. If the Cloudflare project is configured for production-branch-only builds, enable and configure Worker Previews / `npx wrangler preview` before treating the PR preview gate as satisfied. This account-level setting cannot be inspected or changed through the connected GitHub repository tools.
- No production deploy, merge, public release or commercial authorization was performed. Package Schema v1.0.0 and Agent Skill remain unchanged; all ten packages remain All Rights Reserved and `commercialLicense: not granted`.

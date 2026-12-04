# Execution direction override — 2026-12-04

Scope: `yqh-core/blueprint-atlas` only.

This document supersedes older roadmap language that makes interviews, external recruitment or human user testing a prerequisite for implementation. The active strategy is to build full capability and business-model parity with the public VibeFather product, using its public website, documentation, repository, demos and published commercial structure as the benchmark.

## Operating decisions

1. **No interviews or user-test recruitment.** Do not schedule, request, wait for or make releases conditional on buyer interviews, external recruitment or live-user testing. Use public competitor evidence, package contracts, deterministic fixtures, automated browser tests and engineering review to decide and verify work.
2. **Build complete capabilities, not imitation claims.** Reproduce the useful workflow categories with original code, design, content and assets. Do not copy competitor source, prompts, visual assets, branding or proprietary text.
3. **Ten products are the current catalogue baseline.** Improve all ten buyer journeys, real demos, complete package documentation, guided tutorials, taxonomy, search, comparison and source handoff before expanding catalogue count.
4. **One package contract.** The v1.0.0 package manifest remains canonical for identity, version, runtime, dependencies, data handling, evidence, provenance, limitations and rights. Catalogue, ZIP, Registry and Agent Skill must consume the same facts.
5. **Agent Skill first.** Improve discovery, candidate selection, manifest inspection, rights checks, variable collection, implementation instructions and traceable handoff. Keep Markdown/LLM exports and reproducible ZIP/source releases aligned to the same package contract.
6. **Defer MCP and CLI.** Do not build or ship MCP/CLI merely to match a competitor's checklist. Reconsider only when a repeated workflow is demonstrated that the website, Agent Skill and package downloads cannot serve efficiently. Any future adapter must reuse the canonical manifest and fail closed on ungranted rights.
7. **Commercial architecture may proceed; commercial promises may not.** Prepare Free/Pro/Lifetime entitlement concepts and versioned entitlement boundaries as disabled architecture. Do not activate checkout, paid source downloads, commercial-use claims or purchase CTAs while authorship attestation, exact licence approval and rights-owner permission remain unresolved.
8. **No fabricated evidence.** Never invent users, traffic, rankings, popularity, model comparisons, customer outcomes, conversion, purchases or revenue. Automated verification must be labelled as automated verification, not human review or adoption.
9. **Originality and rights remain mandatory.** Competitor parity means equivalent customer jobs and workflow coverage, not copying protected implementation or granting rights that the project does not own.

## Execution sequence

- **Batch A — buyer experience:** complete the ten product detail journeys and deepen the comparison workspace with buyer fit/non-fit, prerequisites, dependencies, data handling, deliverables, production handoff, limitations, evidence and rights.
- **Batch B — discovery and proof:** refine taxonomy and visual catalogue, ensure every runnable kit has a real current demo and useful preview evidence, and make browse-to-demo-to-package navigation direct.
- **Batch C — reproducible build assets:** standardise prompt, DESIGN.md, README, setup/tutorial, manifest, tests, changelog, licence and source provenance for every package. Validate packages after ZIP extraction and keep checksums/version metadata.
- **Batch D — agent handoff:** finish the Agent Skill and machine-readable catalogue endpoints. Do not add MCP/CLI absent repeated workflow evidence.
- **Batch E — commercial readiness:** complete provenance/rights-owner confirmation and exact versioned licence design; prepare disabled entitlement architecture. Activate paid flows only after explicit rights approval.
- **Release discipline:** one coherent batch, one PR, one exact-head CI run, then production deployment and exact-SHA online acceptance. Do not poll repeatedly or dispatch duplicate workflows.

## Current hard boundaries

- Production catalogue: 14 entries, comprising 10 runnable kits and 4 concept briefs.
- Current deployed product release: PR #57, merge SHA `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- PR #60 is the active buyer-experience, comparison and Agent Skill batch; it is not complete until exact-head CI and production acceptance pass.
- All ten runnable packages remain All Rights Reserved with `commercial.commercialLicense: not granted`.
- Publisher authorship attestation and exact versioned licence approval remain pending.
- No external-use licence, commercial-use grant, paid download, checkout, purchase, customer or revenue claim is currently authorised or evidenced.

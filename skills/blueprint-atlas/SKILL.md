---
name: blueprint-atlas
description: Discover and evaluate Blueprint Atlas website blueprint packages, compare buyer fit and engineering requirements, inspect evidence and rights, and prepare a traceable implementation handoff. Use when an agent needs to select or assess a Blueprint Atlas kit.
---

# Blueprint Atlas — agent handoff

The canonical package manifest is the source of truth for package identity, version, runtime, dependencies, evidence, data handling, limitations, provenance and rights. Catalogue copy helps buyers discover a package; it must not override the manifest.

## 1. Establish the current package set

Repository: https://github.com/yqh-core/blueprint-atlas  
Catalogue: `src/catalog.mjs`  
Manifest contract: `schemas/package-manifest.schema.v1.json`  
Runnable package source: `blueprints/<package-id>/`  
Skill and distribution policy: `docs/AGENT-SKILL.md`

1. Read the current repository README and `CONTINUITY-NEXT.md` for the active release baseline.
2. Treat concept briefs and runnable packages as different states. A concept has no runnable source package.
3. For each candidate, inspect `manifest.json` first, then README, PROMPT, DESIGN, TESTING, CHANGELOG and LICENSE.
4. Confirm ID, semantic version, schema version, evidence level, runtime, dependencies, data handling, limitations, provenance and commercial rights.
5. Validate the manifest against schema v1.0.0. If the schema version is unknown or required fields conflict, stop and report the incompatibility.

## 2. Select by buyer task — never by invented ranking

Before selecting a package, identify:
- The buyer and the person who will operate the result.
- The job to complete and the measurable business outcome.
- Required routes, workflows and integrations.
- Runtime constraints and the buyer's existing stack.
- Data sensitivity, authentication and operational requirements.
- The source-use rights needed for the intended deployment.

Compare two or three plausible packages using buyer fit, non-fit, working capabilities, prerequisites, dependencies, production handoff, evidence and rights. Explain trade-offs in plain language. Do not invent ratings, popularity, implementation hours, cost estimates, customer results or a universal "best" package.

A runnable demo proves only the behaviours exercised by its current implementation and tests. Read the limitations and production handoff before recommending it.

## 3. Rights gate — fail closed

The current repository and all ten runnable packages are All Rights Reserved. Their manifests declare `commercial.commercialLicense: not granted`.

- Public visibility, a demo, ZIP checksum, Registry item or Skill installation is not a licence.
- You may describe package metadata and explain the published rights boundary.
- Do not copy, adapt, redistribute, deploy or deliver package source for a new project unless the user provides a separate written licence that explicitly covers the package ID, version and intended use.
- If a licence is supplied, check personal/commercial use, project count, client delivery, agency seats, SaaS embedding, redistribution, resale, attribution, third-party assets, updates, expiry and termination.
- If any permission is unclear, stop before source reuse. Do not infer consent from repository ownership, public access or a payment receipt.
- Do not give legal advice or claim that the repository owner has completed authorship attestation. That attestation is pending.

## 4. Prepare a buyer-ready implementation brief

Only after the rights gate is satisfied, prepare:
1. Buyer, audience, business outcome and primary conversion action.
2. Required pages and end-to-end user workflow.
3. Visual direction, design tokens, typography and responsive behaviour.
4. Functional requirements and empty, invalid, loading, success and error states.
5. Runtime, dependencies, integrations, data flows and secrets boundary.
6. Assets/content the buyer must supply and their usage rights.
7. Production handoff tasks, acceptance criteria and explicit exclusions.
8. Package ID/version, manifest schema version and applicable licence reference.

Do not assume a sample form sends email, a local cart creates orders, a sample dashboard reads telemetry, or a checkout handoff processes payment.

## 5. Implement and verify only within granted scope

When source use is authorised:
- Preserve package provenance and required notices.
- Keep the implementation dependency-light; justify each new dependency.
- Use semantic, keyboard-operable controls, visible focus and reduced-motion support.
- Verify responsive layouts at narrow mobile, tablet and desktop widths.
- Test primary workflows plus empty/error states, links, forms and exports.
- Check console errors, unexpected network calls, secrets and data leakage.
- Run the package checks and the host project's complete test suite.
- Capture screenshots from the running implementation; never substitute CSS-only mockups for real product evidence.

Do not label automated verification as human review, production readiness or user validation.

## 6. Return a traceable handoff

Report:
- Package ID and version; source commit or release.
- Manifest schema version and evidence level.
- Licence/entitlement reference and exact scope.
- Files changed, commands run and test results.
- Screenshots, known limitations and production integration tasks.
- Deployment URL only when the exact deployed revision has been checked.

Separate facts, assumptions and unresolved questions. Never claim sales, adoption, performance or rights without direct evidence.


## Prompt fingerprint and generation record

For every runnable package, inspect `manifest.evidence.prompt` and verify that its SHA-256 fingerprint corresponds to the packaged `PROMPT.md`. Read `manifest.evidence.generation` separately. A `not-recorded` generation status means the model/provider, agent tool/version, clean-project conditions or manual changes are not evidenced. Never claim the published prompt generated the current demo based only on a matching file hash. Only compare model/tool outputs when prompt, initial files, runtime, acceptance tests and run metadata are controlled and recorded.

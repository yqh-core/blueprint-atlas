---
name: blueprint-atlas
description: Discover, evaluate, install, adapt and verify Blueprint Atlas website blueprint packages. Use when an agent needs to select a kit, inspect its source and rights, produce a tailored implementation plan, or verify a generated website against the package's manifest and acceptance criteria.
---

# Blueprint Atlas

Use this skill to turn a Blueprint Atlas package into a reproducible implementation task. The package manifest is the source of truth; do not infer capabilities from screenshots or marketing copy.

## 1. Discover the package

1. Read the repository README and the selected package's `manifest.json`.
2. Read its `README.md`, `PROMPT.md`, `DESIGN.md`, `TESTING.md`, `CHANGELOG.md` and `LICENSE.md`.
3. Confirm the package ID, semantic version, runtime, dependencies, page map, data handling, evidence level and limitations.
4. Validate the manifest against `schemas/package-manifest.schema.v1.json` (schema version 1.0.0). If a package declares an unknown schema version, stop and explain the compatibility issue.

## 2. Check rights before copying or adapting

The repository's current default is All Rights Reserved. A public repository, demo, ZIP, registry entry or this Skill does not itself grant permission to copy, modify, deploy, deliver to clients, redistribute or resell package source.

- If the manifest says `commercial.commercialLicense: not granted`, do not copy package source into a new project or generate a derivative implementation. You may inspect the package metadata and explain the rights restriction.
- If the user supplies a separate written licence or entitlement, verify its scope, package ID, version, permitted project count, client-delivery rights, redistribution rules and expiry before proceeding.
- Never interpret a paid receipt, public URL or successful registry installation as a licence unless the entitlement explicitly identifies the applicable licence.
- Do not provide legal advice or invent rights absent from the supplied licence.

## 3. Prepare an implementation brief

When rights permit implementation, ask only for missing project-specific inputs. Produce a concise brief covering:

- Business outcome and primary conversion action.
- Target audience and positioning.
- Required routes and page-level content.
- Visual direction, design tokens, typography and responsive behaviour.
- Functional requirements and interaction states.
- Runtime, dependencies, integrations and data flows.
- Content/assets the user must supply.
- Acceptance criteria and known limitations.

Reuse the package's existing design system and interaction patterns where appropriate. Do not copy unrelated brand identities, customer claims, testimonials, metrics or proprietary assets.

## 4. Implement in a controlled sequence

1. Inspect the full package before editing.
2. Preserve its declared runtime and avoid adding dependencies without a concrete need.
3. Build the smallest complete user journey first.
4. Implement semantic HTML, keyboard-operable controls, visible focus states and responsive layouts.
5. Keep sample/local-only behaviour clearly distinct from real backend, email, analytics, authentication, payment or AI integrations.
6. Never invent credentials, customer evidence, legal claims, prices or production integrations.

## 5. Verify the result

Run the package's documented checks and the host project's complete test suite. At minimum verify:

- Clean install and reproducible build.
- Every declared route and primary interaction.
- Empty, invalid, loading and success states where relevant.
- Keyboard navigation and visible focus.
- Narrow mobile viewport without horizontal overflow.
- No unexpected console errors or external network calls.
- Links, forms and downloads behave as documented.
- Actual screenshots are captured from the running implementation, not CSS-only mock previews.

Report automated results separately from human review and real-user evidence. A green test suite does not prove visual quality, production deployment, legal compliance or market demand.

## 6. Return a traceable handoff

Include the package ID/version, manifest schema version, source commit or release, licence/entitlement reference, files changed, commands run, test results, screenshots, known limitations and deployment URL (only if actually verified).

Do not claim production deployment or commercial rights without direct evidence.

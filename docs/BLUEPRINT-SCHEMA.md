# Blueprint Atlas Package Manifest — v1.0.0

**Status:** active canonical interchange contract  
**Schema:** `schemas/package-manifest.schema.v1.json`  
**Used by:** package validator, catalogue projection, ZIP packaging, shadcn Registry and Agent Skill

## 1. Two data layers, one package identity

Blueprint Atlas separates buyer-facing catalogue content from portable package metadata:

- **Catalogue projection** (`src/catalog.mjs`) owns discovery and conversion content: category, audience, buyer fit, feature summaries, demo walkthrough, quick-start steps, troubleshooting, comparison dimensions and production handoff.
- **Package manifest** (`blueprints/<id>/manifest.json`) owns portable package facts: immutable identity, semantic version, runtime, dependencies, evidence, data handling, commercial rights and asset provenance.

The catalogue may enrich and present these facts, but it must not contradict the manifest on identity, version, runtime, evidence, dependencies or rights. ZIP and Registry generation read the package folder and manifest; the Agent Skill reads the same manifest and never invents entitlements.

Current production baseline: **10 runnable packages**, each with a v1.0.0 manifest and package documentation. Four additional catalogue entries remain concept briefs and are not represented as runnable source packages.

## 2. Canonical manifest contract

| Field | Required | Contract |
|---|---:|---|
| `$schema` | Optional | JSON Schema reference |
| `schemaVersion` | Recommended | Must be `1.0.0` for this schema |
| `id` | Yes | Immutable lowercase kebab-case package ID |
| `version` | Yes | Semantic version of package contents |
| `title` | Yes | Human-readable package title |
| `summary` | Yes | Concise, factual value proposition |
| `status` | Yes | `concept`, `built`, `automated-verified`, `human-reviewed` or `user-observed` |
| `evidence` | Yes | Evidence level plus optional test, run, browser and review details |
| `runtime` | Yes | Exact run/build model and prerequisites |
| `dependencies` | Yes | Declared runtime dependencies; empty array means none declared |
| `pages` | Optional | Package route/page inventory |
| `dataHandling` | Optional | What data is local, stored, transmitted or collected |
| `license` | Optional | Human-readable licence reference |
| `commercial` | Yes | Commercial permission and checkout/form capability flags |
| `limitations` | Yes | Known functional and evidence boundaries |
| `provenance` | Yes | Source, font, icon, image, dependency and rights inventory |

### Evidence object

`evidence.level` uses the same controlled vocabulary as `status`. Optional fields include `automatedTests`, `runUrl`, `integrationRunUrl`, `browser`, `humanReview` and `userObserved`.

- `concept`: specification only; no runnable package claim.
- `built`: source executes/builds, but the defined automated release gates have not all passed.
- `automated-verified`: the named deterministic automated gates passed. This is not a human design review or user validation.
- `human-reviewed`: a dated reviewer completed a recorded visual/functional checklist.
- `user-observed`: real user behaviour was collected with a disclosed method and sample window.

Never upgrade evidence from a passing CI run alone to human-reviewed or user-observed.

### Commercial permission object

`commercial.commercialLicense` is one of `not granted`, `personal`, `commercial`, `client`, `agency` or `custom`. The other booleans (`samplePricing`, `checkout`, `formBackend`) describe actual package capabilities; they are not permission grants.

**Current production state:** all ten runnable packages remain All Rights Reserved and set `commercialLicense: "not granted"`. Public GitHub visibility, a demo, a ZIP, a checksum or Registry installation grants no external-use, client-delivery, redistribution or resale rights.

### Provenance object

Every manifest records:
- `source`: origin, external-source-code statement and publisher attestation (`pending` or `confirmed`).
- `fonts`: bundled/remote font inventory and strategy.
- `icons`: third-party icon packages and strategy.
- `images`: bundled/remote image inventory and strategy.
- `runtimeDependencies`: third-party runtime packages.
- `rights`: repository licence and external-use state (`not granted` or `granted`).

A static inventory is not a legal opinion or authorship certificate. Publisher attestation remains pending until explicitly confirmed with evidence.

## 3. Package layout and distribution

A runnable package is a self-contained directory:

```text
blueprints/<package-id>/
  manifest.json
  README.md
  PROMPT.md
  DESIGN.md
  TESTING.md
  CHANGELOG.md
  LICENSE.md
  ...runtime source and browser acceptance...
```

- **ZIP:** packages the declared package folder, preserves the rights notice and emits a SHA-256 checksum.
- **shadcn Registry:** exposes the same package files and manifest-derived metadata for clean-consumer installation.
- **Agent Skill:** gives an agent progressive instructions to inspect a package, verify evidence and stop when rights are not granted. It is not a remote package API and does not override the licence.
- **MCP/CLI:** intentionally deferred. Add an adapter only when real repeated workflows show that the website, ZIP and Skill cannot meet user needs; adapters must consume this same manifest and never maintain separate rights logic.

## 4. Validation and release gates

CI validates JSON Schema compatibility, package identity, required documentation, evidence fields, rights notices, provenance inventory, source syntax, deterministic Node tests, package ZIP/SHA-256, Registry clean-consumer installation, Chromium interactions and Worker dry-run. Production deployment is separately checked against the exact merge SHA and public routes.

Automated verification does not prove human visual quality, production integrations, actual adoption, commercial demand or legal ownership. Keep those evidence classes separate.

## 5. Versioning and migration

- Increment `schemaVersion` only for contract changes; package `version` tracks the individual package release.
- Add optional fields before making them required.
- Breaking schema changes require a new schema file, migration guidance and validator support for an explicit transition window.
- Never silently reinterpret an existing field or infer commercial permission from a missing value.
- Unknown schema versions must fail closed for source-reuse workflows.
- Catalogue, ZIP, Registry and Agent Skill must consume the same canonical package identity and rights fields.

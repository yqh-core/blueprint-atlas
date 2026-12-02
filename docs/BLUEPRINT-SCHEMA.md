# Blueprint Package Schema (conceptual v1)

This document describes the target data contract. The current eight examples are intentionally a lightweight starter subset in `src/catalog.mjs`; they are not yet full downloadable packages.

## Stable identity

- `id`: immutable slug; do not reuse after deletion.
- `version`: semantic version for package changes.
- `status`: `concept`, `draft`, `verified`, `maintained`, `deprecated` or `withdrawn`.
- `updatedAt`: ISO timestamp.
- `sourceCommit`: source revision for the exact package version.

## Required content

| Field | Type | Purpose |
|---|---|---|
| `title` | string | Human-readable package name |
| `summary` | string | Unique value proposition |
| `category` | string | Main catalogue family |
| `audience` | string[] | Intended users/buyers |
| `problem` | string | User need and situation |
| `goal` | string | Primary outcome/action |
| `revenueModel` | string | How the website/business earns |
| `conversionPath` | string[] | Steps from entry to desired action |
| `pages` | Page[] | Sitemap, page purpose, section map |
| `designSystem` | object | Original tokens, typography and component rules |
| `features` | Feature[] | User-facing capabilities and states |
| `stack` | object | Runtime, framework, dependencies and versions |
| `prompt` | object | Prompt content, variables and content hash |
| `source` | object | Download artifact, size, checksum and repository reference |
| `quality` | object | Test suite, environment, run metadata and results |
| `rights` | object | Asset provenance, dependency licenses and permitted use |
| `limitations` | string[] | Known issues and unverified assumptions |
| `changelog` | Entry[] | Version-by-version changes |

## Evidence status

A product package must not move from `concept` to `verified` unless it has a runnable source package, an identified source commit, reproducible installation/build steps, recorded test output, responsive screenshots and a rights record. Human review must be dated and identify what was inspected.

Suggested evidence labels:

- `concept`: idea/specification and illustrative preview only.
- `built`: source runs and a production build completes; no claim of complete quality.
- `automated-verified`: defined automated gates pass in the recorded environment.
- `reviewed`: additionally checked by a human against a documented checklist.
- `user-observed`: has real usage evidence with a disclosed collection method and sample window.

These labels are not additive marketing badges. The detail page should state the exact evidence available and date.

## Benchmark metadata

If multiple AI models/tools are compared, record:

- Task/prompt hash and exact prompt revision.
- Model name, model version/endpoint and generation settings where available.
- Coding tool/version, agent instructions and date.
- Empty-project starting commit, dependency/runtime version and environment.
- Run number; repeat count and failed runs must be retained.
- Generated source revision, build/test results, measured token/time/cost if available.
- Human rubric and reviewer; machine results and human opinions stored separately.

A ranking must never be based on cherry-picked best runs. Report sample size, median, spread and test date. Votes or preference surveys do not replace build-performance measurements.

## Rights contract

Record the source and license for every third-party font, image, icon, code package and sample dataset. Distinguish personal use, client work, SaaS embedding, source redistribution and resale. A marketplace contributor must affirm ownership/permission and accept a takedown process.

## Data evolution

- Version the schema independently from package content.
- Add optional fields before making them required.
- Provide migration code for breaking changes.
- Never silently reinterpret a field already used in published manifests.
- Validate manifests in CI before publication.

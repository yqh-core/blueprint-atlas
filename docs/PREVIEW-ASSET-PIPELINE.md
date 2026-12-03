# Browser preview asset pipeline

Updated: 2026-12-03

## Purpose

This manual workflow preserves selected clean initial-state browser captures as optimized, versioned WebP assets. It is not part of routine main-branch CI.

## Run only when new preview evidence needs promotion

1. Complete a successful CI run that uploaded `blueprint-atlas-browser-evidence`.
2. Open Actions → Promote browser preview assets → Run workflow.
3. Enter the successful CI run's numeric ID as `source_run_id`.
4. The workflow validates the source run, checks exactly one desktop and mobile capture for each of the four products, converts eight images and records source run ID, dimensions, byte sizes and alt text in the manifest.
5. Open a PR from the branch reported in the job summary. Normal full CI remains the merge gate.

Do not dispatch for ordinary code changes. The current preview assets are already committed under `assets/previews/`; no further promotion is required for this release.

## Guardrails

- Only clean initial-state screenshots are eligible.
- Never hotlink temporary Actions artifacts.
- Preserve provenance and dimensions in `assets/previews/browser-captures-manifest.json`.
- Preserve each product's distinct visual identity; do not replace real captures with simulated CSS previews.
- Screenshots show tested UI states, not real-user adoption, conversion or revenue.

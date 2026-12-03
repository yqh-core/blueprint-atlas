# Browser preview asset pipeline

Updated: 2026-12-03

## Purpose

The full CI browser suite captures real product interfaces. This workflow is a manual, reproducible promotion utility for preserving selected clean initial-state screenshots as optimized, versioned WebP assets. It is not part of every routine main-branch build.

## Run only when new preview evidence needs promotion

1. Complete a successful CI run that uploaded `blueprint-atlas-browser-evidence`.
2. Open Actions → Promote browser preview assets → Run workflow.
3. Enter that successful CI run's numeric ID as `source_run_id`.
4. The workflow verifies the run and artifact, requires exactly one expected desktop/mobile capture for each of the four products, converts all eight captures and records source run ID, dimensions, byte sizes and alt text in the manifest.
5. Open a PR from the reported branch. The normal full CI suite remains the merge gate.
6. Integrate the manifest paths in homepage and generated detail pages; verify image loading, alt text, responsive presentation and deployed same-origin asset URLs.

Do not dispatch this workflow for ordinary code changes. The currently promoted assets are already committed under `assets/previews/`; no further promotion is required for the current release.

## Guardrails

- Only clean initial-state screenshots are eligible for product previews.
- Never hotlink temporary Actions artifact URLs.
- Preserve source run ID, pixel dimensions and byte sizes in `assets/previews/browser-captures-manifest.json`.
- Keep each product's distinct visual identity; do not use simulated CSS previews.
- A browser capture proves what rendered at the tested commit and viewport; it does not prove demand, conversion or revenue.

## Initial source evidence

- CI run: https://github.com/yqh-core/blueprint-atlas/actions/runs/47102743691
- Artifact: `blueprint-atlas-browser-evidence` (ID 15716516484; expires 2026-12-17)
- Capture commit: `85b27dd96f1d97e1c03e40b4ff7d79020403410b`

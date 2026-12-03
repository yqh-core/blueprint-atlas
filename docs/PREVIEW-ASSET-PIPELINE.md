# Browser preview asset pipeline

Updated: 2026-12-03

## Automatic promotion

A successful CI run on `main` triggers this workflow after the CI workflow completes. It verifies the exact triggering run, downloads that run's `blueprint-atlas-browser-evidence` artifact, checks all eight clean desktop/mobile captures, converts them to optimized WebP, records source run ID/dimensions/bytes/alt text, then opens an asset-only PR automatically. The normal full CI suite remains the merge gate. No manual dispatch, hotlinked temporary artifacts, product-code changes or direct deployment are involved.

If CI does not upload the expected artifact, promotion fails visibly and no PR is opened. Unique branch names include both source run and promotion run IDs so retries do not collide.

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

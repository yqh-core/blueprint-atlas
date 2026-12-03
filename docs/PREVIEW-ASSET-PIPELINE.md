# Browser preview asset pipeline

Updated: 2026-12-03

## Why this exists

Browser screenshots are produced by the full CI acceptance run. They are evidence first; a temporary Actions artifact is not a durable website asset. The promotion workflow turns selected clean initial-state captures into version-controlled, optimized WebP files without hand-redrawing or simulating product interfaces.

## Promotion procedure

1. Find a successful CI run that contains the blueprint-atlas-browser-evidence artifact.
2. Run Actions → Promote browser preview assets → Run workflow.
3. Supply that successful run's numeric ID as source_run_id.
4. The workflow verifies the source run succeeded, downloads the artifact, checks that exactly one expected desktop/mobile capture exists per product, converts the eight captures to WebP and pushes a dedicated branch.
5. Open a PR from the reported branch. The normal full CI suite remains the merge gate.
6. After merge, use the committed manifest paths in homepage and detail-page markup; retain meaningful alt text, responsive sizing, lazy loading below the fold and explicit fallback behavior.

## Guardrails

- Only clean initial-state screenshots are eligible for product previews. Do not use post-interaction or full-page evidence as a card thumbnail.
- Never hotlink temporary Actions artifact URLs.
- Preserve the source run ID, pixel dimensions and byte sizes in assets/previews/browser-captures-manifest.json.
- Keep each product's distinct visual identity. Do not crop away primary product context or force all previews into one simulated design.
- The promotion workflow is manual and narrowly scoped. It does not deploy the site or bypass the normal PR checks.
- A browser capture proves what rendered at the tested commit and viewport; it does not prove production readiness, real user demand or conversion.

## Current source evidence

- CI run: https://github.com/yqh-core/blueprint-atlas/actions/runs/47102743691
- Artifact: blueprint-atlas-browser-evidence (ID 15716516484)
- Source capture commit: 85b27dd96f1d97e1c03e40b4ff7d79020403410b
- Source artifact expiry: 2026-12-17

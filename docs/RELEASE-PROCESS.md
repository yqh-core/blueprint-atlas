# Blueprint Atlas — versioned package release process

Updated: 2026-12-06

## Current state
CI packages all versioned ZIPs, verifies each archive by extracting it, checks the embedded manifest and writes a SHA-256 sidecar. CI artifacts are temporary evidence, not a stable public release. No public source-download CTA or commercial-use grant is active.

## Stable release assets
When rights are approved, the manual-only workflow .github/workflows/release-packages.yml publishes:
- One ZIP per runnable package, named <package-id>-v<package-version>.zip.
- One .sha256 sidecar per ZIP and a consolidated SHA256SUMS.txt.
- release-manifest.json with source commit, package IDs/versions, byte sizes, checksums and rights/licence state.
- A date-based Atlas release tag identifying the coherent source snapshot.

The canonical package set is derived from `assets/package-source-manifest.json` (`packageSummaries`) and must match the `blueprints/` directory exactly. Package versions come from each canonical `blueprints/<id>/manifest.json`. Never silently replace an existing tag or asset set; issue a new tag for corrections.

## Reproducibility
1. Pin the source commit used by the workflow.
2. Run full CI and package:blueprints from that commit.
3. Verify all runnable-package ZIPs, embedded manifests and SHA-256 sidecars.
4. Generate release-manifest.json and SHA256SUMS.txt from actual archive bytes.
5. Record source commit and exact package versions in the release.
6. Verify downloaded archives against checksums before extraction.

## Rights safety
The release workflow must stop unless every runnable package manifest have confirmed publisher attestation, external-use rights granted, an approved licence class and the exact approved licence version bundled in LICENSE.md. A rights approval reference and manual dispatch are mandatory. A ZIP, checksum or release page is not a licence. The approval schema accepts package slugs generically, while the release validator binds the approval to the exact package IDs, files, licence hashes and entitlements in the canonical source inventory. Until approval, keep the workflow dormant and all purchase/download CTAs disabled.

## Workflow ownership
`.github/workflows/release-packages.yml` is the single canonical source-release workflow. It is manual-only, main-branch-only, and requires the signed rights approval gate before creating an immutable GitHub Release. Do not maintain parallel release workflows with overlapping tags/assets.
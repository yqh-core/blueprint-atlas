# CI and dependency supply-chain review

Review date: 2026-12-04  
Repository: yqh-core/blueprint-atlas  
Scope: GitHub Actions, CI-only command-line tools, Python browser tooling, package lockfiles, shared assets and release authorization.

## Immutable GitHub Actions references

Every workflow action is pinned to a full 40-character commit SHA rather than a movable version tag. The reviewed references and upstream licence sources are:

| Action | Tag used | Immutable commit | Licence source |
|---|---|---|---|
| actions/checkout | v7 | 3d3c42e5aac5ba805825da76410c181273ba90b1 | https://github.com/actions/checkout/blob/3d3c42e5aac5ba805825da76410c181273ba90b1/LICENSE |
| actions/setup-node | v7 | 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce | https://github.com/actions/setup-node/blob/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/LICENSE |
| actions/cache | v6 | 55cc8345863c7cc4c66a329aec7e433d2d1c52a9 | https://github.com/actions/cache/blob/55cc8345863c7cc4c66a329aec7e433d2d1c52a9/LICENSE |
| actions/setup-python | v7 | 6d4fd22b20465ccc0f7354476588e8df7c9ca0e0 | https://github.com/actions/setup-python/blob/6d4fd22b20465ccc0f7354476588e8df7c9ca0e0/LICENSE |
| actions/upload-artifact | v6 | b7c566a772e6b6bfb58ed0dc250532a479d7789f | https://github.com/actions/upload-artifact/blob/b7c566a772e6b6bfb58ed0dc250532a479d7789f/LICENSE |

The CI audit rejects action references that are not full commit SHAs.

## CI-only tools and licence provenance

| Tool | Exact version | Declared licence | Version-specific source |
|---|---:|---|---|
| skills CLI | 1.10.0 | MIT | https://www.npmjs.com/package/skills/v/1.10.0 · https://github.com/vercel-labs/skills/tree/v1.10.0 · https://github.com/vercel-labs/skills/blob/v1.10.0/package.json |
| Wrangler | 4.160.0 | MIT | https://github.com/cloudflare/workers-sdk/tree/wrangler%404.160.0/packages/wrangler · https://github.com/cloudflare/workers-sdk/blob/wrangler%404.160.0/packages/wrangler/package.json |
| shadcn CLI | 4.23.1 | MIT | https://github.com/shadcn-ui/ui/tree/shadcn%404.23.1/packages/shadcn · https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/package.json |
| Playwright Python | 1.56.0 | Apache-2.0 | https://github.com/microsoft/playwright-python/tree/v1.56.0 · https://github.com/microsoft/playwright-python/blob/v1.56.0/LICENSE |
| Pillow | 12.0.0 | HPND | https://github.com/python-pillow/Pillow/tree/12.0.0 · https://github.com/python-pillow/Pillow/blob/12.0.0/LICENSE |

These are CI or asset-maintenance tools, not dependencies shipped in the ten runnable product packages. The workflow audit enforces the exact npx allowlist: skills 1.10.0, Wrangler 4.160.0 and shadcn 4.23.1. Python package installs must use exact versions.

The listed licence is the upstream package's declared licence. It is not a completed legal review of every transitive dependency or a claim that all third-party obligations have been independently discharged.

## Transitive dependency limitation

Exact top-level CLI versions do not make their complete transitive dependency graphs immutable. The root package-lock.json intentionally contains no npm dependencies and therefore does not lock transient npx installations. The CI cache improves repeatability and speed but is not a lockfile or integrity guarantee.

This remains an explicit residual supply-chain risk. Do not describe the CLI dependency graph as fully reproducible. Before adding a runtime dependency or promoting a CI tool into the product build, record its full transitive graph, licence notices, integrity hashes and update policy in a dedicated lockfile-backed tool environment. Avoid adding a second dependency tree merely to make the audit look complete.

Python browser packages are version-pinned in CI. Chromium is cached by an explicit Playwright cache key and installed only on a cache miss; revisit that key whenever Playwright or the browser version changes.

## Product asset and rights review

The existing asset audit inventories all ten package folders, package manifests, shared image/font/icon assets, local references and direct remote asset/network references. The reviewed package manifests declare no runtime dependencies, bundled/remote fonts, third-party icon packages, bundled/remote images or third-party assets. Shared brand artwork and preview captures are inventoried in assets/provenance.json with their repository or CI-artifact origin.

This is a repository-level source inventory, not independent proof of copyright ownership. Publisher authorship attestation remains pending for every package. Do not convert an inventory result into a legal ownership claim.

## Release authorization remains fail-closed

Both source-release workflows require execution from main, a versioned release tag, an exact licence version and a non-empty rights-owner approval reference. The validator additionally requires all ten package manifests to record confirmed publisher authorship attestation and external-use rights as granted, and requires every package licence file to contain the exact approved licence version. Full package/schema/provenance/browser checks must pass before packaging.

A workflow input is only an approval reference, not proof of approval. The owner must ensure it points to an actual signed record. Public repository visibility, a green CI run, ZIP checksums, Registry installation and Agent Skill compatibility do not grant package-use rights.

## Repeatable checks

- npm run audit:workflows checks immutable Action references and the exact top-level CI tool allowlist.
- npm run detail:layout:check checks ten unique product layout identities and real preview surfaces.
- scripts/detail-layout-browser-check.py checks desktop/mobile geometry, overflow and preview loading for all ten product detail pages, and captures twenty screenshots.
- npm run check includes the workflow and detail-layout source audits.
- The CI workflow runs the responsive detail-layout browser audit and the buyer-comparison interaction audit under a restrictive CSP.

Package Schema v1.0.0 and the existing Agent Skill remain unchanged. MCP/CLI product distribution remains deferred.

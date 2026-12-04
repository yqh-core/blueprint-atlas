# CI and dependency supply-chain review

**Review date:** 2026-12-04  
**Repository:** yqh-core/blueprint-atlas  
**Scope:** GitHub Actions, CI-only command-line tools, Python browser tooling, package lockfiles and release authorization.

## Immutable GitHub Actions references

All workflow action references are pinned to full 40-character commit SHAs, resolved from upstream GitHub tag refs during this review.

| Action | Release tag | Immutable commit | Licence source |
|---|---|---|---|
| actions/checkout | v7 | \`3d3c42e5aac5ba805825da76410c181273ba90b1\` | https://github.com/actions/checkout/blob/3d3c42e5aac5ba805825da76410c181273ba90b1/LICENSE |
| actions/setup-node | v7 | \`8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce\` | https://github.com/actions/setup-node/blob/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/LICENSE |
| actions/cache | v6 | \`55cc8345863c7cc4c66a329aec7e433d2d1c52a9\` | https://github.com/actions/cache/blob/55cc8345863c7cc4c66a329aec7e433d2d1c52a9/LICENSE |
| actions/setup-python | v7 | \`6d4fd22b20465ccc0f7354476588e8df7c9ca0e0\` | https://github.com/actions/setup-python/blob/6d4fd22b20465ccc0f7354476588e8df7c9ca0e0/LICENSE |
| actions/upload-artifact | v6 | \`b7c566a772e6b6bfb58ed0dc250532a479d7789f\` | https://github.com/actions/upload-artifact/blob/b7c566a772e6b6bfb58ed0dc250532a479d7789f/LICENSE |

The workflow audit fails if an action is added with a movable tag or branch, or if an npx tool differs from the reviewed allowlist (skills 1.10.0, Wrangler 4.160.0, shadcn 4.23.1). The Python install audit requires exact versions. Version-specific package manifests and upstream licence files are linked above. These references establish the declared project licence, not a legal review of every transitive dependency.

## CI-only package tools and licence references

| Tool | Exact version | Licence reference |
|---|---:|---|
| skills CLI | 1.10.0 | https://www.npmjs.com/package/skills/v/1.10.0 |
| Wrangler | 4.160.0 | https://github.com/cloudflare/workers-sdk/tree/wrangler%404.160.0/packages/wrangler |
| shadcn CLI | 4.23.1 | https://github.com/shadcn-ui/ui/tree/shadcn%404.23.1 |
| Playwright Python | 1.56.0 | https://github.com/microsoft/playwright-python/tree/v1.56.0 |
| Pillow | 12.0.0 | https://github.com/python-pillow/Pillow/tree/12.0.0 |

These tools are CI or asset-maintenance tools, not dependencies shipped in the ten runnable packages. The audit rejects unversioned npx packages and unpinned Python package installs.

## Transitive dependency limitation

Exact top-level CLI versions do **not** make their complete transitive dependency graphs immutable. The root \`package-lock.json\` intentionally contains no npm dependencies and therefore does not lock transient \`npx\` installations. The CI cache improves repeatability and speed but is not a lockfile or integrity guarantee.

This remains an explicit residual supply-chain risk. Do not describe the CLI dependency graph as fully reproducible. Before adding a runtime dependency or promoting a CI tool into the product build, record its full transitive graph, licence notices, integrity hashes and update policy in a dedicated lockfile-backed tool environment. Avoid adding a second dependency tree merely to make the audit look complete.

Python browser packages are version-pinned in CI. The Chromium build is cached by an explicit Playwright cache key and installed only on a cache miss; revisit that key whenever Playwright or the browser version changes.

## Release authorization remains fail-closed

Both source-release workflows now require execution from \`main\`, a versioned release tag, an exact licence version and a non-empty rights-owner approval reference. The validator additionally requires all ten package manifests to record confirmed publisher authorship attestation and external-use rights as granted, and requires every package licence file to contain the exact approved licence version. Full package/schema/provenance/browser checks must pass before packaging.

A workflow input is only an approval reference, not proof of approval. The owner must ensure it points to an actual signed record. Public repository visibility, a green CI run, ZIP checksums, Registry installation and Agent Skill compatibility do not grant package-use rights.

## Repeatable checks

- \`npm run audit:workflows\`: all actions use full SHAs; top-level npx and pip tools are exactly versioned.
- \`npm run detail:layout:check\`: all ten runnable detail pages have unique hero composition rules, retain individual art direction and expose a real preview.
- \`npm run check\`: includes both new audits and the existing full verification.

Package Schema v1.0.0 and the existing Agent Skill remain unchanged. MCP/CLI product distribution remains deferred.

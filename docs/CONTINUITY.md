# Continuity Handoff — read first

Updated: 2026-12-02

## Project identity
- Product: Blueprint Atlas
- Repository: https://github.com/yqh-core/blueprint-atlas
- Default branch: main
- Product thesis: evidence-led build-to-ship blueprint library for AI-assisted websites.
- Competitor reference: https://vibefather.ai/
- Hosting direction: Cloudflare-first; no production deployment is confirmed.

## Verified remote state
- Public repository exists; GitHub connection has admin/push permission.
- Main source import commit: 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- PR #2 (operating system, commercial strategy, competitor research and corrected continuity docs) merged; merge commit 2f9b5b719570fdda5a26a019e241239f815e0623. Its GitHub Actions CI passed.
- PR #1 (JSON Workbench source kit) merged; merge commit e9b1d930bd4439285a0bdd350429672caeef4de5.
- Dedicated JSON Workbench Chromium acceptance test passed in GitHub Actions Run #11 on Ubuntu 24.04: https://github.com/yqh-core/blueprint-atlas/actions/runs/46872910113.
- Package automated evidence is recorded in blueprints/json-workbench/manifest.json. Human review and real-user evidence remain pending.
- Current active branch: feat/first-live-blueprint-experience. It integrates the real package into the catalogue and static build. Its PR and final CI result are pending.

## Current product state
- Eight catalogue entries remain concept-level starter specifications.
- JSON Workbench is the first runnable package with automated-verified status.
- The feature branch adds its catalogue card, evidence label, detail-page live demo/source links, a static demo route at /blueprints/json-workbench/, build inclusion and HTTP smoke checks.
- Search, category filters, sorting, prompt copy and local Markdown brief generation remain.
- No account, database, AI inference, checkout, paid download entitlement, CLI, MCP or production deployment exists.
- No real-user usage, conversion or revenue evidence is available.
- Commercial use rights are not granted by the current JSON Workbench license note.

## Current branch implementation
- Branch: feat/first-live-blueprint-experience.
- Changes include src/catalog.mjs, src/app.js, index.html, styles.css, scripts/build.mjs, scripts/smoke.mjs, scripts/structure.mjs, scripts/browser-check.py, test/catalog.test.js, README and project docs.
- Before opening/merging its PR, run GitHub Actions and fix all failures. The package's own browser suite has already passed; the full site integration suite must now pass.

## Next best task
1. Open PR for feat/first-live-blueprint-experience and run the full CI suite.
2. Confirm catalogue discovery, detail actions, package static route, manifest and browser checks.
3. Merge only when checks are green.
4. Perform one human visual pass on desktop and phone; record any defects.
5. Configure Cloudflare Pages preview/deployment only when the target project is available; verify live URL, routes and headers after release.
6. Build the next commercial-quality developer-tool launch kit, then micro-SaaS kit.

## Product and engineering rules
- Keep main releasable; use short-lived branches and coherent commits.
- Do not copy competitor code, text, brand, screenshots, images or distinctive layouts.
- Distinguish concept, built, automated-verified, human-reviewed and user-observed evidence.
- Do not claim revenue, users, rankings, performance or compatibility without traceable evidence.
- Automate routine checks; human review remains necessary for design, originality, rights and buyer fit.
- No paid offer until license, seller jurisdiction, payment provider, refund/support and entitlement flow are ready.
- A green GitHub Action is not a production deployment. Verify the target URL after release.

## Research and operating documents
- docs/COMPETITIVE-RESEARCH.md
- docs/COMPETITIVE-RESEARCH-ADDENDUM.md
- docs/VISUAL-BENCHMARK.md
- docs/PRODUCT-STRATEGY.md
- docs/COMMERCIAL-STRATEGY.md
- docs/OPERATING-SYSTEM.md
- docs/ROADMAP.md
- docs/PROGRESS.md

## Start a new session
Read README.md, this file, docs/ROADMAP.md and docs/PROGRESS.md. Then inspect open PRs and current GitHub Actions before changing code. Treat GitHub as the source of truth.

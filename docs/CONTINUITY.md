# Continuity Handoff — read first

Updated: 2026-12-02

## Project identity
- Product: Blueprint Atlas
- Repository: https://github.com/yqh-core/blueprint-atlas
- Default branch: main
- Product thesis: evidence-led build-to-ship blueprint library for AI-assisted websites.
- Competitor reference: https://vibefather.ai/
- Hosting direction: Cloudflare-first; deployment is not yet verified.

## Verified remote state
- Repository exists and is public; GitHub connector has admin/push permission.
- Main source import commit: 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- Main branch includes src, scripts, tests, assets, evidence and GitHub Actions CI.
- Owner reported GitHub Actions Run #1 completed successfully.
- PR #1: https://github.com/yqh-core/blueprint-atlas/pull/1
  - Title: first runnable JSON Workbench blueprint kit.
  - Base: main; head branch: feat/first-runnable-blueprint-kit.
  - Head SHA: 17589311f609fae4538a7094f57bac2f6ea64816.
  - State: open, Draft, not merged.
  - Six files, approximately 200 additions.
  - Includes index.html, README, PROMPT, DESIGN, manifest and LICENSE.
  - Evidence: source package exists; dedicated browser test, independent human review and real-user evidence remain pending.
- Current strategy/documentation work is on branch feat/atlas-commercial-operating-system. It adds operating system, commercial strategy and competitor research addendum; its PR is to be created after document updates are complete.

## Product state
- Static MVP currently has eight concept-level catalogue specifications, search/category filters, detail view, prompt copy and local Markdown brief generation.
- These eight records are not eight complete verified website packages.
- JSON Workbench is the first actual runnable kit but remains pending browser verification and merge.
- No account system, database, AI inference, checkout, paid download entitlement, CLI, MCP or production deployment is confirmed.
- No real-user usage, conversion or revenue evidence is available.

## Active work and next task
1. Finish documentation branch and open PR with accurate status.
2. Add dedicated browser acceptance checks for JSON Workbench and run them in CI.
3. Review privacy, accessibility, source quality, rights and mobile behaviour.
4. Merge PR #1 only after the dedicated test is green.
5. Integrate the real kit into the catalogue with a live preview and versioned package download.
6. Build the developer-tool launch kit as the next commercial-quality package.

## Product and engineering rules
- Keep main releasable; use short-lived branches and coherent commits.
- Do not copy competitor code, text, brand, screenshots, images or distinctive layouts.
- Distinguish concept, built, automated-verified, human-reviewed and user-observed evidence.
- Do not claim revenue, users, rankings, performance or compatibility without traceable evidence.
- Automate routine checks; human review remains necessary for design, originality, rights and buyer fit.
- No payment offer until license, seller jurisdiction, payment provider, refund/support and entitlement flow are ready.
- A green GitHub Action is not a production deployment. Verify target URL after release.
- Do not overwrite unrelated user work or force-push.

## Research documents
- docs/COMPETITIVE-RESEARCH.md
- docs/COMPETITIVE-RESEARCH-ADDENDUM.md
- docs/PRODUCT-STRATEGY.md
- docs/COMMERCIAL-STRATEGY.md
- docs/OPERATING-SYSTEM.md
- docs/ROADMAP.md

## Start here in a new conversation
Read README.md, this file, docs/ROADMAP.md and docs/PROGRESS.md. Then inspect open PRs and current GitHub Actions before changing code. Treat GitHub as the source of truth, not an old local ZIP or a previous conversation summary.

# Continuity handoff — 2026-12-02 (latest)

## Repository and latest confirmed state

- Repository: https://github.com/yqh-core/blueprint-atlas
- Branch: `main`
- Last confirmed main commit: `9800f2581f93b09bb9541afb1c43a64ed581ff44`
- GitHub connector identity has admin/push permission.
- Strategy docs are committed under `docs/`.
- The source ZIP was reopened directly: 42 files, ~2.17 MB uncompressed. It contains the application, test/build scripts, docs, workflow and evidence captures.
- Clean extraction to `/mnt/data/atlas-rebuild/blueprint-atlas` passed `npm run check` (6/6 tests, 33 structure checks, build, 8 HTTP smoke checks) and `npm run build`.

## Critical distinction

The ZIP is validated locally but has NOT yet been imported to GitHub. The current GitHub tree still contains only bootstrap/docs files. Do not describe GitHub as fully integrated. The current runtime boundary prevents directly passing archive file bytes from the container to the GitHub connector. Earlier direct Git push failed due github.com DNS resolution. The next session should solve the transfer bridge or request one minimal user action only if technically unavoidable; do not ask for GitHub reauthorization because permission is already confirmed.

## Product direction

Build a trustworthy, agent-native website blueprint platform. Compete with VibeFather's discovery/demo/prompt/source/agent integration loop, but differentiate through evidence-backed packages, conversion/business logic, functional acceptance journeys, provenance, explicit commercial rights, deployment/SEO/accessibility/security/maintenance handoff and version compatibility.

## Next tasks, in order

1. Transfer all required text/source files and CI workflow to GitHub; upload binary screenshots separately or omit if necessary. Preserve current docs and commit history.
2. Verify the GitHub Actions workflow runs on the imported commit.
3. Improve the Atlas public discovery and package detail experience based on current VibeFather patterns, without copying protected assets or design.
4. Build one complete developer-tool flagship package, clean-clone tested and labelled honestly.
5. Stabilise package manifest/evidence schema; then add ZIP and GitHub export.
6. Add API/CLI/Skill/MCP only after a stable schema exists.
7. Validate paid demand before accounts, payment and subscription infrastructure.

## Rules

- No changes to other user repositories.
- Do not invent real users, revenue, test results or deployments.
- Move quickly on low-risk implementation; stop only for irreversible, payment, privacy or legal decisions.
- Keep future handoffs and decisions in this repository.

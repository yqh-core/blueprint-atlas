# Continuity handoff — 2026-12-02

## Repository

- GitHub: https://github.com/yqh-core/blueprint-atlas
- Default branch: `main`
- Latest verified documentation commit: `e91df9b72226aafaa4f130193836d63b51a133bd`
- Connected GitHub identity has admin/push permission.
- New strategy documents:
  - `docs/COMPETITOR-RESEARCH-2026-12-02-REFRESH.md`
  - `docs/COMPETITIVE-ADVANTAGE-PLAN.md`
  - `docs/BUILD-METHODOLOGY.md`
  - `docs/PROGRESS-2026-12-02.md`

## Immediate issue

The GitHub repository currently has the previous small documentation/bootstrap tree. The complete runnable source ZIP exists in the working environment at `/mnt/data/blueprint-atlas-source.zip`, but the current mounted folder `/mnt/data/blueprint-atlas` has no Git metadata and is not a complete source checkout. Do not assume the whole application is in GitHub yet. Do not overwrite the repo with a reconstructed partial folder.

The earlier environment's direct `git push` failed because it could not resolve `github.com`; the current connector can create Git blobs/trees/commits and update refs. This Git Data API route may allow the full source import, including binary evidence assets, if the archive can be read and its files uploaded as blobs. For binary files, use base64 blob encoding; preserve exact paths and modes. Exclude generated `dist/` unless deliberately publishing a deploy artifact. Verify the final tree and fetch key files after commit.

## Product strategy

Blueprint Atlas competes with VibeFather on the same user job: help a person move from website idea to a shippable result with less guesswork. The intended advantage is a trustworthy, reproducible website system: business logic + visual system + agent prompt + source + functional checks + deployment/maintenance guidance + explicit rights + versioned evidence.

Do not compete on raw catalogue count. First create one genuinely useful developer-tool website package, test it from a clean clone and label its evidence honestly. Then extend to micro-SaaS, local booking, e-commerce and creator portfolio.

## Working rules

- Continue autonomously on low-risk product and documentation work.
- No changes to unrelated `dev-tools`, `digimg` or other user projects.
- No deployment, payment activation, legal commitments or irreversible account changes without appropriate explicit approval.
- Keep decisions, progress, evidence and next actions in GitHub.
- Avoid repetitive audits; use a repeatable automated release gate and spend effort on real product value.

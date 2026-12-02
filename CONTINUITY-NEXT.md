# Continuity handoff — 2026-12-02 (refreshed)

## Repository and authority
- Repository: https://github.com/yqh-core/blueprint-atlas
- Default branch: main
- GitHub identity has admin/push permission; do not ask for reauthorization.
- Latest documentation commit: 8d9458defa7b3878415d2a2e34c8af2c8eb170ff
- Latest product strategy: `docs/COMPETITIVE-STRATEGY-2026-12-02.md`
- Latest verified execution state: `docs/EXECUTION-STATUS-2026-12-02.md`

## Immediate blocker: complete source import
The full runnable source package is at `/mnt/data/blueprint-atlas-source.zip` (52 files, 2,167,139 bytes). Fresh local checks on a clean extraction pass:
- 6/6 unit tests
- syntax checks
- 33 unique HTML IDs/selectors
- production build
- HTTP smoke across 8 routes

The GitHub tree still contains documentation only; the full website source tree and binary screenshots have not been imported. GitHub connector supports text Git blobs but does not expose a direct local-file/binary ZIP bridge. Container direct GitHub access has failed DNS resolution. Do not claim source import, Actions success or deployment. Exhaust transfer mechanisms before requesting a single user action.

## Product direction
Blueprint Atlas helps users move from idea to a website that can be built, run, tested, deployed, maintained and commercially used. Compete on reproducibility, functional quality, evidence transparency, rights clarity and operations—not catalogue count or imitation.

VibeFather benchmark: discovery facets + live demos + prompt/DESIGN.md + model attribution/comparisons + Skill/MCP/CLI + source downloads + free/Pro commercial licensing + recurring catalogue additions. Its pages currently show inconsistent catalogue counts/prices by locale/page/time; treat each as a dated snapshot. Study the product journey and quality process, never copy its protected code, prompts, visual compositions, copy or assets.

## Execution sequence
1. Complete source-tree import and verify paths/hashes against the ZIP.
2. Run GitHub Actions on the real source tree; fix failures.
3. Deploy static MVP after CI passes and production artifact is checked.
4. Upgrade one flagship blueprint end-to-end: detail page, live demo, prompt, DESIGN.md, runnable source, manifest, license/provenance, clean-clone verification.
5. Improve search/filter/detail conversion and add guided brief-to-blueprint.
6. Add Agent Skill and read-only MCP once schema/export are stable.
7. Add checkout/entitlements only after one paid kit and its license/refund/support policy are real.
8. Add recurring/team/creator models only after actual demand and unit economics support them.

## Scope discipline
- This project only. Do not modify DigDevBox, digimg, ArrowLab, OpsProof or unrelated repos.
- Low-risk product, research, docs and automated tests can proceed autonomously.
- Do not activate payments, make legal guarantees or perform irreversible account changes without explicit approval.
- Keep this file, execution status, decisions, roadmap and evidence current for seamless continuation.

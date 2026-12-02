# Decision Log

Accepted decisions are recorded here. Revisit only when evidence or constraints change.

## D-001 — Build an independent blueprint platform, not a VibeFather clone

- **Date:** 2026-12-02
- **Decision:** Create Blueprint Atlas as a separate product with original brand, data, prompts and design.
- **Reason:** Competitor learning is useful, copying protected expression is not. The defensible opportunity is linking business context, runnable source and inspectable quality evidence.
- **Consequences:** Original catalog and illustration system; no competitor assets or copied prompt corpus.

## D-002 — Product wedge is evidence-led website blueprints

- **Date:** 2026-12-02
- **Decision:** A blueprint package includes business outcome, audience, conversion path, page map, design system, implementation prompt, source, verification and license.
- **Reason:** Prompt volume and screenshots alone are easy to commoditise.

## D-003 — Start with a static, zero-runtime-dependency MVP

- **Date:** 2026-12-02
- **Decision:** Use browser ES modules, HTML/CSS and Node built-in scripts/tests for the current slice.
- **Reason:** Fast feedback, low infrastructure cost, portable to Cloudflare Pages/Workers, minimal supply-chain dependencies.
- **Tradeoff:** No authentication, server state, AI generation or checkout yet.

## D-004 — No live payment or active price claim in MVP

- **Date:** 2026-12-02
- **Decision:** Show $9/month and $24/month only as hypotheses marked “not yet for sale”.
- **Reason:** No payment-provider, jurisdiction, rights, refund or demand validation has been completed.

## D-005 — Do not claim the starter catalog is verified inventory

- **Date:** 2026-12-02
- **Decision:** The first eight catalog entries are starter specifications and illustrative previews. Detail pages explicitly disclose that no production build or user conversion is claimed.
- **Reason:** Prevent concept visuals being mistaken for working source templates or benchmark evidence.

## D-006 — CI checks deterministic tests/build/smoke before introducing browser tooling

- **Date:** 2026-12-02
- **Decision:** Use Node's built-in test runner and HTTP smoke test as first automated gate; add Playwright and accessibility scanning in Phase 1 when real runnable blueprint packages are built.
- **Reason:** Avoid external dependency and browser-install cost in the zero-dependency first slice. This is an intentional staged quality plan, not a claim that current UI has passed browser E2E or accessibility audit.

## D-007 — GitHub mutation blocked by current connector visibility/capability

- **Date:** 2026-12-02
- **Decision:** Do not claim a remote GitHub repository was created. Prepare a complete local source tree and docs; record exact connector blocker.
- **Reason:** Authenticated GitHub identity is `helloLincoln-cell`; no org or repository is visible to the connector; prior known `yqh-core/dev-tools` and `yqh-core/digimg` lookups returned 404; available GitHub actions do not include repository creation.
- **Next resolution:** Ensure the desired GitHub account/organisation is connected and visible, create the empty `blueprint-atlas` repository using GitHub's normal repository creation UI, then push/import this package and enable CI. Never assume this app connection is the same account as the user's historical `yqh-core` organisation.

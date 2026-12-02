# Roadmap — Blueprint Atlas

- **Last updated:** 2026-12-02
- **Planning horizon:** rolling 12 months, reprioritised by evidence
- **Rule:** deliver a working vertical slice at each stage; do not let infrastructure work outrun user value.

## Phase 0 — foundation and concept validation (current)

**Deliver:** independent brand, product thesis, competitive research, initial schema, 8 starter blueprints, responsive library experience, local brief composer, quality gates, Node tests, build and HTTP smoke test, decision and continuity documents.

**Exit criteria:**
- Clean build and tests pass locally and on GitHub CI.
- Core discovery and brief generation work without external services.
- All concepts labelled accurately; no fake usage, revenue or verification statistics.
- README and handoff notes make a new session productive.

**Current status:** source work exists in `/mnt/data/blueprint-atlas`; remote GitHub repository was not created in this session because the authenticated GitHub connection exposes no repositories and has no repository-creation action. See `CONTINUITY.md`.

## Phase 1 — prove the first five blueprint packages

**Priority:** highest after repository/preview pipeline is available.

Build five commercially meaningful packages, beginning with developer tool, micro-SaaS, e-commerce, local service booking and creator portfolio. Each should be created from an empty project using its own written brief and tested as a real website, not a static mock.

Deliverables per package:
- Buyer/problem research and competitor pattern notes.
- Sitemap and section map.
- Original design system and interaction states.
- Prompt and variable schema.
- Source project and lockfile.
- `README`, setup and environment variable sample.
- Responsive screenshots at 390×844, 768×1024 and 1440×900.
- Unit/build/E2E/accessibility/performance checks as appropriate.
- Dependency and asset provenance/license inventory.
- Build manifest with source SHA, tested versions, timestamps and outcome.

Exit criteria: five packages pass repeatable automated gates and human review. Publish defects and limitations rather than hiding failures. Do not publish a comparative model ranking from a single run.

## Phase 2 — catalogue backend and evidence pipeline

Implement only after the static product is useful and the first package schema stabilises.

- Static catalogue or small API backed by Cloudflare D1; R2 for source packages and evidence images where appropriate.
- Versioned package manifests and public evidence pages.
- Automated preview builds from pull requests.
- Search and filters generated from metadata; add a search service only if the catalogue size justifies it.
- Private draft status for contributors; published assets must have a complete quality and rights record.
- Rate limits and abuse prevention for downloads and public APIs.

Exit criteria: release/update/rollback a package from versioned source, with metadata and artifacts reproducible.

## Phase 3 — developer workflow distribution

Order of work:
1. Well-documented Markdown/ZIP export.
2. GitHub template/repository export with explicit user authorisation.
3. Read-only search and package API.
4. CLI for search/add/update/verify.
5. MCP server exposing search, package detail and safe export tools.
6. Agent-specific skill/setup guides.

All integrations should call the same package API and enforce the same license entitlements. Never put secret tokens in public prompts or source packages.

Exit criteria: a developer can discover and apply a blueprint without manually browsing the full site, and the result includes version/license/evidence metadata.

## Phase 4 — paid product

Before accepting payment:
- Test user willingness to pay with real interviews and a paid pilot.
- Confirm merchant-of-record/payment provider and payout support for the business's real jurisdiction.
- Publish privacy, terms, refund, renewal, cancellation, commercial license and support policies.
- Implement provider-hosted checkout, verified webhook processing, idempotent entitlement updates, download limits and abuse controls.
- Add account recovery, customer portal and support flow.

Initial pricing hypotheses to test: individual Pro around $9/month; small Studio around $24/month; annual option only after retention data. Do not treat these values as fixed or as proof of demand.

Exit criteria: successful real transactions, refunds/renewals tested in sandbox and production, clear entitlement enforcement, known gross margin and customer support capacity.

## Phase 5 — contributors, marketplace and benchmark system

- Contributor submissions with ownership/rights declaration, originality checks and review checklist.
- Revenue sharing only after legal, tax, fraud and payout design.
- Model comparison runs with matched prompts, same clean environment, recorded model/tool/version and multiple repetitions.
- Public votes and editorial scores are separate datasets from machine tests.
- Publish median and spread as well as sample count and test date; never rank on cherry-picked best screenshots.
- Takedown/contact process for copyright or license claims.

Exit criteria: contributor quality and marketplace supply grow without reducing the trust level of the catalogue.

## Phase 6 — sustainable scale

Potential extensions, only when supported by customer evidence:
- Private libraries and client workspaces for agencies.
- Design token and brand system profiles.
- Change detection and update notices for dependency/API drift.
- SEO, analytics, accessibility and performance improvement blueprints.
- Education/team licensing and partner integrations.

Do not pursue all opportunities at once. Prioritise by value delivered, expected revenue, implementation cost, support burden and strategic fit.

## Operating cadence

- Update `PROGRESS.md` after meaningful shipped work, not every minor thought.
- Update `DECISIONS.md` when scope, architecture, pricing or legal boundaries change.
- Update `CONTINUITY.md` at the end of every substantial work session.
- Keep roadmap items small and demonstrable; maintain a single “next best slice”.
- Use automated checks for routine verification and reserve human effort for usability, originality, rights and product judgement.

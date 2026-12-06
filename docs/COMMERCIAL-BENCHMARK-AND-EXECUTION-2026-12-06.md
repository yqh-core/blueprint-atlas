# Commercial benchmark and execution plan — 2026-12-06

## Scope and evidence boundary

This document records a dated public-surface benchmark of VibeFather and the next Blueprint Atlas product work. It is a competitive product analysis, not a claim that Atlas has feature parity or permission to reuse third-party assets. Reproduce the underlying customer value with original design, original copy, independently authored packages and verified rights.

Primary references reviewed on 2026-12-06:
- https://vibefather.ai/
- https://vibefather.ai/templates
- https://vibefather.ai/tags
- https://vibefather.ai/pricing
- https://vibefather.ai/ai
- https://vibefather.ai/how-we-make-templates
- https://vibefather.ai/terms
- https://github.com/liyupi/vibefather
- https://www.shadcn.io/template
- https://www.shadcn.io/awesome/templates
- https://github.com/zerostaticthemes/square-ui
- https://appsgit.com/templates

Counts and prices on competitor pages are volatile snapshots, not durable facts. The VibeFather homepage and pricing page currently show different catalogue/source-project counts and different displayed entry prices; never hard-code those values into Atlas or use them as evidence of Atlas demand.

## What the competitor actually sells

VibeFather combines six connected layers:

1. **Discovery:** full-text search, multi-dimensional tags, AND-combined filters, category counts, model attribution, curated collections and comparison entry points.
2. **Evaluation:** live demos, exact build prompts, DESIGN.md, stack and model metadata, style/effect tags and explanatory template pages.
3. **Activation:** copy prompt, deep links into AI builders, Agent Skill, remote MCP and CLI workflows.
4. **Delivery:** versioned source ZIPs, documented package contents and downloadable artifacts.
5. **Rights and entitlement:** free personal/non-commercial tier, paid commercial-use rights, subscription and lifetime purchase, account-bound access, download limits and refund rules.
6. **Supply and trust:** frequent catalogue additions, explicit creation methodology, inspiration attribution, dependency/font/image licence checks, desktop/mobile validation and takedown process.

The strategic lesson is not “make more cards”. It is to shorten the path from buyer intent to a verified starting point, then make the handoff into the buyer's own agent and project predictable.

## Atlas baseline verified from repository main

At the time this note was prepared, README identifies main as `5663b9dfada0e62646c991adc0f1761d053eb6e8`, production as the PR #67 release, and PR #69 as a separate unmerged candidate. The candidate inventory is 15 entries (11 runnable packages and 4 concepts); production is 14 entries (10 runnable packages and 4 concepts). Do not describe candidate features as production features.

Already present in the repository:
- Multi-axis discovery with query, facets, evidence filters, sorting and contextual counts.
- Dedicated detail journeys, embedded real demos, prompt/brief composition and related-kit discovery.
- An 18-dimension comparison workspace separating package dependencies, buyer prerequisites and production integration.
- Package Schema v1, Agent Skill, generated Markdown catalogue endpoints and shadcn-compatible Registry prototype.
- ZIP/SHA-256 packaging, clean Registry consumer checks, per-package Chromium tests and asset/rights audits.
- Rights governance and signed approval scaffolding; trusted signer registry remains empty and no package commercial rights are granted.
- Exact-head CI and independent Cloudflare Preview/production acceptance gates.

## Gap assessment and decisions

| Capability | Current evidence | Next decision |
|---|---|---|
| Discovery | Strong multi-axis filters; candidate has expanded industry/stack facets | Improve intent-led entry points and filter discoverability; do not add redundant facets without catalogue coverage |
| Catalogue breadth | 11 runnable packages in PR #69 candidate | Grow by distinct buyer jobs, not volume; next candidates: browser game/interactive toy, slide deck, hospitality/event, directory/marketplace |
| Preview quality | Real captures and live interactive package routes | Require real package output; no CSS-only simulated product previews |
| Buyer evaluation | 18 comparison dimensions | Improve scan hierarchy and mobile decision flow; keep evidence and ownership boundaries explicit |
| Agent handoff | Agent Skill and generated Markdown endpoints | Keep Package Schema canonical; implement MCP/CLI only after the same query/get contract is stable |
| Source delivery | ZIP/hash and Registry consumer verification in CI | Publish immutable release assets only after rights approval and release manifest verification |
| Licensing | Signed approval infrastructure, empty trust root | Keep all packages All Rights Reserved; no external/commercial/client-work licence implied |
| Monetization | Competitor model researched; Atlas has no checkout/accounts | Validate rights and delivery first; only then implement entitlement, checkout, cancellation/refund and audit trail |
| Reliability | CI, package browser checks, Preview and production gates | Keep CI and remote deployment acceptance separate; exact-SHA preview must fail closed |

## Open-source reference intake policy

Use upstream repositories as **reference candidates**, not as assets to copy or automatically ingest. A reference enters Atlas only after checking repository activity, release/commit pin, exact licence text, notices, dependency graph, security posture, demo availability, responsive behavior, accessibility and whether its use is compatible with the package's intended distribution.

Useful discovery sources:
- shadcn.io template directory: broad curated React/shadcn starter discovery, with author/repository and licence boundaries.
- shadcn.io awesome templates: starter/boilerplate taxonomy and technology-oriented discovery.
- Square UI: open-source dashboard layout patterns and distinct dashboard page compositions.
- appsgit: repository-level discovery with stated activity/licence filters; independently verify every record at its source.

Do not bulk import a template directory. Create a reference register with fields: source URL, upstream commit/tag, author, exact licence and SPDX identifier (if unambiguous), files/assets included, attribution/notice obligations, dependency licence snapshot, last activity, security advisories, demo verification date, responsive evidence, adaptation notes, approval status and reviewer.

## Product execution sequence

### Batch A — close current candidate accurately
1. Reconcile PR #69's exact head, latest CI result and exact-SHA Cloudflare Preview result.
2. Fix browser assertions to derive counts from rendered/canonical inventory rather than hard-coded catalogue totals.
3. Treat a missing Preview URL as a blocked remote acceptance gate, not as a successful deploy and not as a product regression.
4. Merge/deploy only after exact-head CI and exact-SHA Preview smoke pass; verify deployed BUILD-INFO source SHA and production routes.
5. Update README, roadmap and progress with one authoritative state block; remove stale conflicting status only when preserving historical notes.

### Batch B — buyer experience
1. Review every runnable detail page against the same buyer task: intended audience, outcome, what works in demo, what is included, prerequisites, integration work, data handling, verification evidence, limitations, licence and next action.
2. Give each page its own visual composition and demo presentation while retaining shared navigation, typography tokens, spacing and accessibility behavior.
3. Rewrite instructional copy as task → action → expected result → troubleshooting. Use precise engineering terms and short sentences.
4. Comparison: make decision-critical differences visible first; retain all 18 grounded dimensions, responsive layout and differences-only mode.

### Batch C — original catalogue growth
1. Add one complete package at a time from distinct demand categories: browser game/interactive toy, slide deck, hospitality/event, directory/marketplace/community.
2. Require runnable demo, prompt, DESIGN.md, README, package manifest, dependencies, data-handling statement, rights record, browser acceptance and responsive evidence.
3. Prefer original visual directions and original assets; record inspirations without copying source expression.
4. Do not publish a concept brief as a runnable package or inflate counts with near-duplicates.

### Batch D — agent distribution and source release
1. Keep Package Schema as the single source of truth for website, Markdown endpoints, Registry, ZIP, Skill, MCP and CLI.
2. Add contract tests that compare all generated representations to the same package version and rights status.
3. Ship MCP and CLI only when search/get/version/rights behavior can be tested against the same contract.
4. Public release assets must be immutable, checksum-verified and bound to a release manifest and approved rights record.

### Batch E — commercial readiness
1. Define licence scope by package version, permitted personal/commercial/client work, redistribution restrictions, seats, duration and termination.
2. Only activate tiers after rights-owner approval and legal text review. Competitor pricing is not an Atlas price recommendation.
3. Implement accounts, entitlement checks, download limits, payment webhooks, cancellation, refunds and audit logging as one coherent system.
4. Keep checkout disabled until the rights chain, support process, privacy/security controls and release artifact lifecycle are verified.

## Engineering and CI operating rules

- Batch related product, content, schema and test changes into one reviewable PR; avoid one-commit/one-workflow churn.
- Keep concurrency grouped by workflow and branch; cancel superseded PR runs.
- Keep one primary CI job where tasks share the same workspace/artifacts. Split jobs only for genuinely independent parallel work or distinct trust boundaries.
- Cache npm, Playwright and pinned CLI dependencies with keys that include runtime/tool versions.
- Pin third-party Actions to full commit SHAs; audit permissions and action updates in batches.
- Run fast syntax/unit/structure/build/smoke checks locally or in one CI chain before expensive browser suites.
- Run package browser suites from extracted release archives, not only source folders.
- Keep Preview and production acceptance separate from code CI. Both must resolve and verify the exact source SHA; never use stale preview URLs.
- Upload browser screenshots, package ZIPs, checksums, release manifest and dependency/licence snapshots once per full validation.
- Rerun failed jobs only when the failure is transient; fix deterministic test/product failures and run the exact new head once.
- Automated checks can establish repeatable technical behavior, not subjective visual quality, legal ownership, real-user adoption or production integration. Keep those claims explicitly bounded.

## Definition of done

A batch is complete only when:
- the buyer-facing flow works at desktop and mobile breakpoints;
- content accurately describes observed functionality and requirements;
- each runnable package has a real demo and reproducible source archive;
- schema, registry, generated pages, skill and rights metadata agree;
- automated tests cover the changed behavior and package extraction path;
- CI passes on the exact PR head;
- Preview/production acceptance verifies the same SHA where deployment is involved;
- documentation, roadmap and continuity handoff are updated in the same batch;
- no unapproved commercial rights or unsupported customer/revenue claims are introduced.

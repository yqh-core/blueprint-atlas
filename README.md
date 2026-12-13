# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> **Portfolio decision — 2026-12-13:** Every Blueprint Atlas user-facing product and feature is free. Google organic Search is the primary discovery/acquisition channel; Search itself is not publisher revenue. No subscriptions, Pro/Team tiers, paid source packages, paywalls, checkout, paid account or paid entitlement are part of the roadmap. Any AdSense use requires this property's own approval/policy/consent evidence and is not assumed active.
>
> **Current GitHub / production baseline:** Main docs checkpoint before this all-free policy branch is `067abddbd2941c845c97f2fab9f2eae6f9c2270d`; deployed application source remains `90450ff81603f5d13cfebc2180850598600b7d56`. Stage 1 buyer-job homepage and Stage 2 eleven product-specific detail journeys remain complete. Catalogue: 15 entries (11 runnable + 4 concepts). Stage 3 comparison workspace remains the next free product-quality slice. All 11 runnable packages remain All Rights Reserved; Issue #61 still blocks public source distribution until rights-holder attestation, provenance and an approved free-use licence exist. The paid account/refund/private-delivery program is retired; its already merged D1/R2/auth code remains inactive and is not to be deleted or activated by this decision. See [all-free Search model](docs/ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md), [current handoff](CONTINUITY-NEXT.md), [Stage 2 evidence](docs/PROGRESS-2026-12-06-DETAIL-DECISIONS.md) and [Issue #61](https://github.com/yqh-core/blueprint-atlas/issues/61).

## All-free product and Google Search model

All catalogue discovery, demos, blueprint details, comparison, prompts, briefs, Agent Skill resources and future user-facing features are free. Google organic Search is the primary acquisition channel; SEO does not itself pay publishers. No paid tiers, subscriptions, paid source packages or checkout are being built. Public source distribution remains RIGHTS-HELD until Issue #61 confirms ownership, third-party asset permissions and a versioned licence that explicitly permits the intended free use. Read the [all-free product and Search model](docs/ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md).

## Current product

- Buyer-job entry paths for product launch, qualified leads, commerce, booking, technical explanation and offline work; each maps to a canonical Use case tag and renders a catalogue-derived result count. Cards surface buyer fit, intended outcome, evidence, build base and the correct next action (real demo or concept brief).
- Search with best-match ranking, live category counts, grouped Type / Use case / Audience / Style / Interaction facets, plus progressive-disclosure Industry and Stack filters, contextual counts, AND-combined filters, evidence-level filtering, sorting and clear-all controls.
- Crawlable product detail pages with embedded runnable demos, package/evidence/rights disclosure, related-kit discovery, copyable implementation prompts and a local Markdown brief composer.
- The buyer comparison workspace at `/compare/` compares two or three runnable kits across 18 grounded dimensions, including buyer fit, setup, deliverables, production handoff and ongoing operational ownership, alongside manifest-backed dependencies, data handling, verification evidence and rights. A differences-only control helps buyers focus on meaningful trade-offs.
- The source and third-party asset audit is recorded in [ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md) and assets/provenance.json; CI checks manifests, dependencies, fonts, icons, images, local references, remote runtime calls, rights notices and screenshot evidence.
- JSON Workbench is published at `/blueprints/json-workbench/` with source, manifest and documentation. Its browser runtime uses same-origin `styles.css` and `app.js` so the real iframe demo works under the site's strict Content Security Policy; a CSP-backed Chromium test verifies styling and interactive formatting.
- Research, commercial strategy, quality gates and long-term operating method stored in this repository, including the [commercial entitlement and private-delivery architecture](docs/COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md) and [licensing matrix](docs/LICENSING-MATRIX.md). See also the [VibeFather commercial benchmark and execution plan](docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md).
- No account system, database, AI inference, payment checkout or paid download entitlement. One Agent Skill and generated text-first catalogue endpoints are available; MCP and CLI are not yet shipped. The fail-closed entitlement evaluator and grant schema validate server-issued records only; the private source artifact contract and download authorization return an opaque object key only. The D1 ledger migration is not applied. These modules do not process payments, authenticate users, query R2, mint download URLs or issue grants.

## Machine-readable catalogue

The static build generates `/llms.txt`, `/llms-full.txt` and `/blueprint/<id>.md` endpoints from the canonical catalogue for AI agents and text-first tools. Each entry distinguishes runnable, automated-verified packages from concept briefs and repeats the current rights boundary.

## Run locally

Requires Node.js 22 or later.

```bash
npm run dev
```

Open http://127.0.0.1:4173.

## Verify and build

```bash
npm run check
npm run preview
```

The check chain runs syntax checks, unit tests, HTML/selector structure validation, static build and HTTP smoke checks.

## Repository layout

```text
assets/                 Brand, social artwork and browser-captured demo previews
src/                    Catalogue data and browser application
blueprints/             Runnable, versioned website packages
scripts/                Build, server, smoke and optional browser checks
test/                   Node built-in tests
evidence/               Preview and verification artifacts
docs/                   Strategy, research, roadmap and continuity notes
.github/workflows/      GitHub Actions CI
```

## Operating documents

- [Project charter](docs/PROJECT-CHARTER.md)
- [Competitive research](docs/COMPETITIVE-RESEARCH.md)
- [Competitive research addendum](docs/COMPETITIVE-RESEARCH-ADDENDUM.md)
- [Competitive gap and execution plan](docs/COMPETITIVE-GAP-AND-EXECUTION-PLAN.md)
- [Structured build pack builder](docs/BUILD-PACK-BUILDER.md)
- [Visual and interaction benchmark](docs/VISUAL-BENCHMARK.md)
- [Delivery efficiency and CI policy](docs/DELIVERY-EFFICIENCY.md)
- [Product strategy](docs/PRODUCT-STRATEGY.md)
- [All-free Google Search strategy](docs/ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md)
- [Historical commercial strategy — superseded](docs/COMMERCIAL-STRATEGY.md)
- [Operating system and reusable methodology](docs/OPERATING-SYSTEM.md)
- [Commercial website delivery method](docs/COMMERCIAL-WEBSITE-DELIVERY-METHOD.md)
- [Product quality and presentation playbook](docs/PRODUCT-QUALITY-PLAYBOOK.md)
- [Licensing and rights matrix](docs/LICENSING-MATRIX.md)
- [Proposed licence tiers](docs/LICENCE-TIERS-PROPOSAL.md)
- [Agent Skill and shared package contract](docs/AGENT-SKILL.md)
- [Agent Skill operational instructions](skills/blueprint-atlas/SKILL.md)
- [Commercial site benchmark and product gap plan](docs/COMMERCIAL-SITE-BENCHMARK.md)
- [Dedicated detail page system](docs/DETAIL-PAGE-SYSTEM.md)
- [Buyer comparison experience](docs/COMPARISON-EXPERIENCE.md)
- [Execution direction override](docs/EXECUTION-DIRECTION-OVERRIDE.md)
- [Source and third-party asset audit](docs/SOURCE-PROVENANCE-AUDIT.md)
- [Next product research](docs/NEXT-PRODUCT-RESEARCH.md)
- [Versioned package manifest schema](schemas/package-manifest.schema.v1.json)
- [Agent Skill source](skills/blueprint-atlas/SKILL.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Blueprint package schema](docs/BLUEPRINT-SCHEMA.md)
- [Quality gates](docs/QUALITY-GATES.md)
- [SEO and distribution](docs/SEO-AND-DISTRIBUTION.md)
- [VibeFather detailed benchmark and execution plan](docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md)
- [Long-term commercial delivery roadmap](docs/COMMERCIAL-DELIVERY-ROADMAP-2026-12.md)
- [Roadmap](docs/ROADMAP.md)
- [Engineering playbook](docs/ENGINEERING-PLAYBOOK.md)
- [Cloudflare Pages release setup](docs/CLOUDFLARE-PAGES-SETUP.md)
- [Decision log](docs/DECISIONS.md)
- [Progress log](docs/PROGRESS.md)
- [Continuity handoff](docs/CONTINUITY.md)

## Product principles

1. Build assets people can use, not a gallery of claims.
2. Publish original work with provenance and clear rights.
3. Distinguish concept, automated test, human review and real-user evidence.
4. Sell saved effort and reliable outcomes; keep discovery useful.
5. Ship thin vertical slices with reproducible tests and recorded release evidence.
6. Preserve a durable decision log and continuity note for every new session.

## Deployment

See [Custom-domain migration runbook](docs/CUSTOM-DOMAIN-MIGRATION.md) for the canonical hostname, Cloudflare prerequisites, rollout and rollback checks. Post-build dual-host Online Deployment Acceptance Run 47659998913 (attempt 2) confirmed the canonical host and legacy `workers.dev` alias serve the same exact production source SHA; the alias is available for rollback/diagnosis, while all canonical tags and sitemap URLs remain on `blueprint.digdevbox.com`.

The current production target is a Cloudflare Worker serving generated dist assets through a root Worker entrypoint and ASSETS binding. Production URL: https://blueprint.digdevbox.com. The deployed source revision is recorded in BUILD-INFO.txt; the online smoke workflow validates routes, canonical URLs, sitemap, robots and same-origin demo framing.

For local production acceptance:

```bash
npm run smoke:deployed -- https://blueprint.digdevbox.com
```

Historical Pages deployment notes are retained for reference; the live project is a Cloudflare Worker deployed with Wrangler.


## Source distribution (prototype)

The root `registry.json` is generated from the canonical runnable-package inventory and uses the shadcn GitHub registry format. CI validates the registry, builds it with a pinned shadcn CLI, installs a package into a clean temporary project, and packages every kit as a ZIP with a SHA-256 checksum before running browser tests against the extracted archives. Public GitHub Release assets are not published yet; do not treat the temporary CI artifacts as permanent downloads.


## Real product previews

The homepage and runnable detail pages use real browser captures for screenshot-backed kits. FORMA Modular Desk Configurator and Tracepath use live interactive embeds of their actual package routes in homepage cards, the quick-detail modal and the dedicated detail-page hero, so visitors can test meaningful controls directly rather than seeing CSS-simulated preview art. Static capture provenance is recorded under `assets/previews/`; the live embeds are covered by Chromium browser checks. Screenshots and automated checks are engineering evidence, not claims of real-user adoption or production integrations.


Preview files are tested in the isolated Chromium fixture with embedded WebP data, so the browser checks validate actual image decoding rather than merely checking that a path exists.


> **Commercial and delivery boundary — 2026-12-06:** PRs #78 and #80 are merged as tested engineering foundations for atomic payment settlement, owner-scoped entitlements, refund/dispute/chargeback lifecycle, audit/recovery and private-source integrity. PR #83 is deployed and production-accepted. These contracts do not activate production login, D1/R2 bindings, checkout, payment processing or paid downloads. All 11 runnable packages remain All Rights Reserved until publisher attestation and rights approval are complete.
## Mobile App / PWA

The eleventh runnable package, `fieldnote-pwa`, demonstrates an installable offline-first worklog using native Web App Manifest, Service Worker and IndexedDB APIs. See [the template intake and PWA research playbook](docs/OPEN-SOURCE-TEMPLATE-REFERENCE-PLAYBOOK.md) for pinned upstream references, installability checks and rights controls.

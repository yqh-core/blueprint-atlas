# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> **Last verified production product release:** 14 catalogue entries (10 runnable kits, 4 concept briefs). Production Cloudflare Worker: https://blueprint-atlas.yqhgry.workers.dev. PR #67 product merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f` passed exact-head CI Run `47325297482`; production acceptance Run `47325603095` verified 70 routes against that deployed product SHA. Current `main` is `5663b9dfada0e62646c991adc0f1761d053eb6e8`. PR #69 remains open and unmerged; its candidate branch now contains 15 catalogue entries (11 runnable packages + 4 concepts), including the Fieldnote offline-first PWA and an 18-dimension buyer comparison. The candidate is not production until exact-head CI, Cloudflare Preview acceptance, merge and deployed-SHA verification all pass. All package rights remain All Rights Reserved; no external-use or commercial licence is granted. See [continuity handoff](CONTINUITY-NEXT.md).

## Current product

- Search with best-match ranking, live category counts, grouped Type / Use case / Audience / Style / Interaction facets, plus progressive-disclosure Industry and Stack filters, contextual counts, AND-combined filters, evidence-level filtering, sorting and clear-all controls.
- Crawlable product detail pages with embedded runnable demos, package/evidence/rights disclosure, related-kit discovery, copyable implementation prompts and a local Markdown brief composer.
- The buyer comparison workspace at `/compare/` compares two or three runnable kits across 18 grounded dimensions, including buyer fit, setup, deliverables, production handoff and ongoing operational ownership, alongside manifest-backed dependencies, data handling, verification evidence and rights. A differences-only control helps buyers focus on meaningful trade-offs.
- The source and third-party asset audit is recorded in [ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md) and assets/provenance.json; CI checks manifests, dependencies, fonts, icons, images, local references, remote runtime calls, rights notices and screenshot evidence.
- JSON Workbench is published at the static route /blueprints/json-workbench/ with source, manifest, documentation and browser acceptance test.
- Research, commercial strategy, quality gates and long-term operating method stored in this repository.
- No account system, database, AI inference, payment checkout or paid download entitlement. One Agent Skill and generated text-first catalogue endpoints are available; MCP and CLI are not yet shipped.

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
- [Commercial strategy](docs/COMMERCIAL-STRATEGY.md)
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

The current production target is a Cloudflare Worker serving generated dist assets through a root Worker entrypoint and ASSETS binding. Production URL: https://blueprint-atlas.yqhgry.workers.dev. The deployed source revision is recorded in BUILD-INFO.txt; the online smoke workflow validates routes, canonical URLs, sitemap, robots and same-origin demo framing.

For local production acceptance:

```bash
npm run smoke:deployed -- https://blueprint-atlas.yqhgry.workers.dev
```

Historical Pages deployment notes are retained for reference; the live project is a Cloudflare Worker deployed with Wrangler.


## Source distribution (prototype)

The root `registry.json` is generated from the canonical runnable-package inventory and uses the shadcn GitHub registry format. CI validates the registry, builds it with a pinned shadcn CLI, installs a package into a clean temporary project, and packages every kit as a ZIP with a SHA-256 checksum before running browser tests against the extracted archives. Public GitHub Release assets are not published yet; do not treat the temporary CI artifacts as permanent downloads.


## Real product previews

The homepage and runnable detail pages use real browser captures for screenshot-backed kits. FORMA Modular Desk Configurator and Tracepath use live interactive embeds of their actual package routes in homepage cards, the quick-detail modal and the dedicated detail-page hero, so visitors can test meaningful controls directly rather than seeing CSS-simulated preview art. Static capture provenance is recorded under `assets/previews/`; the live embeds are covered by Chromium browser checks. Screenshots and automated checks are engineering evidence, not claims of real-user adoption or production integrations.


Preview files are tested in the isolated Chromium fixture with embedded WebP data, so the browser checks validate actual image decoding rather than merely checking that a path exists.


> **Active PR #69 checkpoint (2026-12-06):** The candidate includes 11 runnable packages and 4 concept briefs, industry/stack discovery, product-specific detail compositions, the 18-dimension comparison, source ZIP/Registry delivery and supply-chain checks. On candidate head `b25cbc174a3cb4ac023d69c663d1d75880d7f28a`, CI Run `47541191336` passed 72 unit tests, generated all 15 detail routes and passed the 99-route HTTP Smoke. It then correctly failed `registry:check` because Fieldnote's updated `summary` and `runtime` were not reflected in the generated `registry.json`; the package/file inventory itself is complete. This batch synchronises that generated metadata and restores the full progress history. Preview resolution now waits for an exact-SHA Workers Builds success before resolving the matching deployment URL. Read the latest exact-head CI and Preview checks before treating PR #69 as merge-ready. Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; no PR #69 production deployment or customer download is claimed. See [continuity handoff](CONTINUITY-NEXT.md) and [progress log](docs/PROGRESS.md).

## Mobile App / PWA

The PR #69 candidate's eleventh runnable package, `fieldnote-pwa`, demonstrates an installable offline-first worklog using native Web App Manifest, Service Worker and IndexedDB APIs. See [the template intake and PWA research playbook](docs/OPEN-SOURCE-TEMPLATE-REFERENCE-PLAYBOOK.md) for pinned upstream references, installability checks and rights controls.

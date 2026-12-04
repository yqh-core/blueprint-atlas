# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> **Current production release:** 14 catalogue entries (10 runnable kits, 4 concept briefs). Production Cloudflare Worker: https://blueprint-atlas.yqhgry.workers.dev. Latest product release and deployed source: PR #65 merge `03961259bc674dbba07d264f4f75d1ba9e18f890`. PR #64 repaired online acceptance (merge `c584ad6ed8b161e50954d2f7717f098d466005a1`); PR #66 corrected comparison smoke assertions (merge `5216abe9fe05a848ff89e44928a4e6220f3689a8`). PR #65 exact-head CI Run #324 (`47302530064`) passed all ten package checks, homepage browser checks and buyer comparison tests. Production online acceptance Run #34 (`47303800935`) verified the deployed product source `03961259bc674dbba07d264f4f75d1ba9e18f890` across 70 routes, canonical URLs, sitemap, robots and frame policy. All ten runnable kits have dedicated product detail journeys and comparison entries. Source and third-party asset provenance is documented in [ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md). Root and package rights remain All Rights Reserved; no external-use or commercial licence is granted. See [continuity](CONTINUITY-NEXT.md).

## Current product

- Search with best-match ranking, live category counts, grouped Type / Use case / Audience / Style / Interaction facets, contextual counts, AND-combined filters, evidence-level filtering, sorting and clear-all controls.
- Crawlable product detail pages with embedded runnable demos, package/evidence/rights disclosure, related-kit discovery, copyable implementation prompts and a local Markdown brief composer.
- The buyer comparison workspace at `/compare/` compares two or three runnable kits with buyer-fit and non-fit summaries, manifest-backed runtime/dependency/data-handling facts, production handoff tasks, verification evidence and rights. A differences-only control helps buyers focus on meaningful trade-offs.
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

The Pages setup note is historical and is not the current deployment description.


## Source distribution (prototype)

The root `registry.json` is generated from the ten runnable packages and uses the shadcn GitHub registry format. CI validates the registry, builds it with a pinned shadcn CLI, installs a package into a clean temporary project, and packages every kit as a ZIP with a SHA-256 checksum before running browser tests against the extracted archives. Public GitHub Release assets are not published yet; do not treat the temporary CI artifacts as permanent downloads.


## Real product previews

The homepage and runnable detail pages use real browser captures for screenshot-backed kits. FORMA Modular Desk Configurator and Tracepath use live interactive embeds of their actual package routes in homepage cards, the quick-detail modal and the dedicated detail-page hero, so visitors can test meaningful controls directly rather than seeing CSS-simulated preview art. Static capture provenance is recorded under `assets/previews/`; the live embeds are covered by Chromium browser checks. Screenshots and automated checks are engineering evidence, not claims of real-user adoption or production integrations.


Preview files are tested in the isolated Chromium fixture with embedded WebP data, so the browser checks validate actual image decoding rather than merely checking that a path exists.


> **Active PR #69 checkpoint (2026-12-04):** Exact-head GitHub Actions CI Run #352 (`47346701068`) passed all ten package browser suites, ten desktop/mobile detail layout checks, buyer-comparison Chromium acceptance, package ZIP/SHA and Registry consumer checks. The Cloudflare Workers Builds check for head `743b200c66d2cff5395e0506cac1b02720b45e0b` failed without exposing diagnostic text or a preview URL; PR #69 is intentionally not merged. Current production remains PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`, previously verified by online acceptance Run `47325603095`. See [continuity handoff](CONTINUITY-NEXT.md) and [progress log](docs/PROGRESS.md).

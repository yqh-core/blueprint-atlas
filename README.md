# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> **Current production release:** 14 catalogue entries (10 runnable kits, 4 concept briefs). Production Cloudflare Worker: https://blueprint-atlas.yqhgry.workers.dev. Latest merged release: `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310` (PR #57, Tracepath — API Request Lifecycle Explorer). Exact-head full CI Run `47234214805` passed; production online acceptance Run `47234463346` verified the exact deployed SHA across 68 routes, canonical URLs, sitemap, robots and same-origin demo framing. All ten runnable kits have dedicated product detail journeys and comparison entries. Source and third-party asset provenance is documented in [ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md). Root and package rights remain All Rights Reserved; no external-use or commercial licence is granted. See [continuity](docs/CONTINUITY-NEXT.md).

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

The homepage task cards and runnable blueprint detail pages use optimized browser captures of the actual Commerce, Operations, Booking and Portfolio demos. Desktop and mobile captures are versioned under `assets/previews/`, with source run, dimensions, byte sizes and accessible alt text recorded in `browser-captures-manifest.json`. These screenshots are visual evidence of the tested interface, not claims of real-user adoption or production integrations.


Preview files are tested in the isolated Chromium fixture with embedded WebP data, so the browser checks validate actual image decoding rather than merely checking that a path exists.

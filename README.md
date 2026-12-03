# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> **Development candidate:** 13 catalogue entries (9 runnable kits, 4 concept briefs) on this branch; the current production baseline remains 12 entries (8 runnable kits, 4 concept briefs) until merge and post-merge online acceptance. Production Cloudflare Worker: https://blueprint-atlas.yqhgry.workers.dev. Latest merged production baseline: `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5` (PR #52). Exact-head CI Run `47150327668` passed; production online acceptance Run `47150770441` verified 54 routes. PR #53 then completed the source/asset provenance audit; exact-head CI Run `47152440336` and production online acceptance Run `47152991404` passed for its merge. All eight existing production detail pages include buyer-fit guidance and production handoff requirements. This branch adds the ninth package, FORMA Modular Desk Configurator; its release and live route remain gated on PR CI and post-merge online smoke. Root rights remain All Rights Reserved. See [continuity](docs/CONTINUITY-NEXT.md).

## Current product

- Search with best-match ranking, live category counts, grouped Type / Use case / Audience / Style / Interaction facets, contextual counts, AND-combined filters, evidence-level filtering, sorting and clear-all controls.
- Crawlable product detail pages with embedded runnable demos, package/evidence/rights disclosure, related-kit discovery, copyable implementation prompts and a local Markdown brief composer.
- The buyer comparison workspace at `/compare/` lets buyers compare two or three runnable kits by audience, stack, runtime, deliverables, working capabilities, customisation/integration scope, evidence and rights.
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
- [Commercial site benchmark and product gap plan](docs/COMMERCIAL-SITE-BENCHMARK.md)
- [Dedicated detail page system](docs/DETAIL-PAGE-SYSTEM.md)
- [Buyer comparison experience](docs/COMPARISON-EXPERIENCE.md)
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

The root `registry.json` is generated from the eight runnable packages and uses the shadcn GitHub registry format. CI validates the registry, builds it with a pinned shadcn CLI, installs a package into a clean temporary project, and packages every kit as a ZIP with a SHA-256 checksum before running browser tests against the extracted archives. Public GitHub Release assets are not published yet; do not treat the temporary CI artifacts as permanent downloads.


## Real product previews

The homepage task cards and runnable blueprint detail pages use optimized browser captures of the actual Commerce, Operations, Booking and Portfolio demos. Desktop and mobile captures are versioned under `assets/previews/`, with source run, dimensions, byte sizes and accessible alt text recorded in `browser-captures-manifest.json`. These screenshots are visual evidence of the tested interface, not claims of real-user adoption or production integrations.


Preview files are tested in the isolated Chromium fixture with embedded WebP data, so the browser checks validate actual image decoding rather than merely checking that a path exists.

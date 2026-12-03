# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent, evidence-led build-to-ship library for AI-assisted websites. Each blueprint is intended to connect a real buyer problem, business outcome, page map, original visual direction, implementation prompt, runnable source, verification evidence and usage rights.

> Current stage: eight concept specifications and four runnable kits. PRs #17 and #18 are merged; the latest PR #18 head passed full CI Run #144. Catalogue discovery, live demos, detail guidance and SEO/deployment smoke tooling are implemented. Production deployment, external-use rights and real purchase intent remain separate and unclaimed.

## Current product

- Search with best-match ranking, live category counts, grouped Type / Use case / Audience / Style / Interaction facets, contextual counts, AND-combined filters, evidence-level filtering, sorting and clear-all controls.
- Crawlable product detail pages with embedded runnable demos, package/evidence/rights disclosure, related-kit discovery, copyable implementation prompts and a local Markdown brief composer.
- JSON Workbench is published at the static route /blueprints/json-workbench/ with source, manifest, documentation and browser acceptance test.
- Research, commercial strategy, quality gates and long-term operating method stored in this repository.
- No account system, database, AI inference, payment checkout, paid download entitlement, CLI, MCP or verified production deployment yet.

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

## Deployment direction

Cloudflare Pages Git integration is the intended hosting path. See [Cloudflare Pages release setup](docs/CLOUDFLARE-PAGES-SETUP.md). After the project is connected and deployed, verify it with:

```bash
npm run smoke:deployed -- https://YOUR-PAGES-URL
```

No production URL is claimed until a release is deployed and the live routes are checked.


## Source distribution (prototype)

The root `registry.json` is generated from the four runnable packages and uses the shadcn GitHub registry format. CI validates the registry, builds it with a pinned shadcn CLI, installs a package into a clean temporary project, and packages every kit as a ZIP with a SHA-256 checksum before running browser tests against the extracted archives. Public GitHub Release assets are not published yet; do not treat the temporary CI artifacts as permanent downloads.

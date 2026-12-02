# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent library of commercially oriented website blueprints for people building with AI coding agents. It connects user problems, business outcomes, page maps, original visual direction, implementation prompts and release acceptance criteria.

> Current stage: **working static MVP / product hypothesis**. The eight catalogue records are original starter specifications and illustrative CSS previews. They are not completed client builds, independently benchmarked templates, real-user outcomes or paid inventory.

## What works

- Search and category filters across eight starter blueprints.
- Detail views with audience, goal, revenue logic, page map, capabilities, risks and customisation variables.
- Implementation prompts that can be copied into an AI coding agent.
- A local brief composer that generates Markdown without sending data to an AI provider.
- Public methodology and roadmap.
- Zero-runtime-dependency static build, syntax checks, HTML/selector checks, Node tests and HTTP smoke tests.
- GitHub Actions CI source.

## Run locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4173.

## Verify and build

```bash
npm run check
npm run preview
```

## Product boundaries

There is no account system, database, AI inference, paid checkout, paid download entitlement, creator upload, hosted prompt API, CLI or MCP server in this MVP. Prices shown in the interface are hypotheses; no payment is collected. No live deployment or real-user/revenue evidence is claimed.

## Principles

1. Build assets people can use, not a gallery of claims.
2. Publish original work with provenance and clear rights.
3. Distinguish specification, automated test, human review and real-user evidence.
4. Sell saved effort and reliable outcomes, not vague inspiration.
5. Ship in thin vertical slices with reproducible tests and recorded verification.
6. Preserve decisions and continuity in the repository.

## Core documents

See `docs/` for the project charter, master plan, dated VibeFather benchmark, product strategy, design system, package schema, release/quality gates, SEO/distribution, roadmap, engineering playbook, decisions, progress and continuity. The master plan defines the long-term product and monetisation sequence; the competitor benchmark records page/locale/date so inconsistent public counters are not mixed.

## Deployment direction

The first release is static and portable. Cloudflare Pages is the planned hosting path, subject to account/repository configuration and a verified production deployment. Never claim deployment until the public URL has been checked.

## Preview evidence

Desktop/mobile browser-harness captures and a sample generated brief are stored in `evidence/mvp-preview/`. They are local MVP interaction evidence, not production evidence.

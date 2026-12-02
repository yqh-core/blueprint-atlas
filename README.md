# Blueprint Atlas

**Build from a better starting point.**

Blueprint Atlas is an independent library of commercially oriented website blueprints for people building with AI coding agents. It is designed to go beyond inspiration screenshots: each blueprint connects a user problem, a business outcome, a page map, an original visual direction, an implementation prompt and release acceptance criteria.

> Current stage: **working static MVP / product hypothesis**. The eight catalogue records are original starter specifications and illustrative CSS previews. They are not represented as completed client builds, independently benchmarked templates, real-user outcomes or paid inventory.

## What works in this MVP

- Search and category filters across eight starter blueprints.
- Blueprint detail views with audience, goal, revenue logic, page map, capabilities, risks and customisation variables.
- Full implementation prompts that can be copied into an AI coding agent.
- A local brief composer that generates and downloads a Markdown build brief without sending data to an AI provider.
- A six-gate quality standard and a public roadmap.
- A zero-runtime-dependency static build, JavaScript syntax checks, HTML/selector structure check, Node test suite, preview server and HTTP smoke test.
- GitHub Actions CI on pushes, pull requests and manual runs.

## Run locally

Requirements: Node.js 22 or later.

```bash
npm run dev
```

Open `http://127.0.0.1:4173`.

## Verify and build

```bash
npm run check
npm run preview
```

`npm run check` runs the unit tests, creates `dist/`, starts the built static site briefly and checks the required HTTP routes and page landmarks.

## Repository layout

```text
assets/                 Favicon and social preview artwork
methodology.html        Public build-methodology page
src/catalog.mjs         Blueprint data and prompt generation
src/app.js              Browser interactions and rendering
scripts/build.mjs       Static-site build
scripts/serve.mjs       Zero-dependency local static server
scripts/smoke.mjs       Built-site HTTP smoke checks
scripts/browser-check.py Optional Playwright user-journey checks
test/                   Node built-in test suite
docs/                   Strategy, research, roadmap and handoff notes
.github/workflows/      CI workflow
```

## Product boundaries (not implemented yet)

There is no account system, database, AI inference, paid checkout, paid download entitlement, creator upload, hosted prompt API, CLI or MCP server in this MVP. Prices on the page are explicitly marked as hypotheses; no payment is collected. No analytics provider or third-party font/image request is wired in. These capabilities require a staged product and unit-economics decision, not decorative UI promises.

## Product principles

1. Build assets people can use, not a gallery of claims.
2. Publish only original work, with provenance and clear rights.
3. Distinguish specification, automated test, human review and real-user evidence.
4. Sell saved effort and reliable outcomes; do not make basic discovery unusable to force a subscription.
5. Ship in thin vertical slices, with reproducible tests and a recorded production verification.
6. Preserve a durable decision log and continuity note so work can continue across sessions.

## Core documents

- [Project charter](docs/PROJECT-CHARTER.md)
- [Competitive research](docs/COMPETITIVE-RESEARCH.md)
- [Product strategy](docs/PRODUCT-STRATEGY.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Blueprint package schema](docs/BLUEPRINT-SCHEMA.md)
- [Quality gates](docs/QUALITY-GATES.md)
- [SEO and distribution plan](docs/SEO-AND-DISTRIBUTION.md)
- [Roadmap](docs/ROADMAP.md)
- [Remote repository and deployment setup](docs/REMOTE-SETUP.md)
- [Engineering playbook](docs/ENGINEERING-PLAYBOOK.md)
- [Decision log](docs/DECISIONS.md)
- [Current continuity handoff](docs/CONTINUITY.md)
- [Progress log](docs/PROGRESS.md)

## Deployment direction

The first release is intentionally static and portable. It can be hosted by Cloudflare Pages or Cloudflare Workers Static Assets after the repository and target account are configured. Choose the deployment product only after confirming current account compatibility, preview/rollback requirements and cost. Never claim a deployment until the production URL has been checked after release.

## MVP preview evidence

Current desktop/mobile captures and a sample generated brief are stored in [`evidence/mvp-preview/`](evidence/mvp-preview/). These are in-memory browser-harness checks of the current MVP, not production deployment evidence.

### Optional browser interaction check

When Python Playwright and Chromium are available:

```bash
python3 -m pip install playwright
python3 -m playwright install chromium
python3 scripts/browser-check.py
```

This is a separate, optional browser suite. It verifies the actual page interaction code and can refresh the preview screenshots. The default `npm run check` stays fast and dependency-free; the required CI/browser gate will be expanded when the first real source blueprint packages are developed.

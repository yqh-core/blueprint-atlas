# Continuity Handoff — read this first in a new session

- **Project:** Blueprint Atlas
- **Date:** 2026-12-02
- **Current state:** Local static MVP source, public methodology page and internal project docs are assembled in `/mnt/data/blueprint-atlas`; `npm run check` passes (syntax, 6/6 unit tests, 33 unique HTML IDs/static selector checks, production build and 8-route HTTP smoke). Optional Playwright checks passed catalogue/search/detail/brief/download/mobile navigation and the public methodology page; screenshots are in `evidence/mvp-preview/`. Source ZIP is packaged and verified at `/mnt/data/blueprint-atlas-source.zip` (52 entries); a static-only deploy bundle is available at `/mnt/data/blueprint-atlas-dist.zip` (10 public output files).
- **Local Git baseline:** `fba074b8ea89b7fb7a34ebc5138b0d7247c7e674` (`main`, initial MVP snapshot). A follow-up handoff commit records the final docs and packaging state. Working tree should be checked with `git status` before continuing.
- **Remote GitHub:** NOT created/pushed. Do not describe as published or assume remote state exists.
- **Brand:** Blueprint Atlas
- **Planned repository:** `blueprint-atlas`
- **Hosting direction:** Cloudflare static hosting, likely Pages Git integration for fastest first release; review Workers Static Assets if a server-side backend is later required.

## What is in the current product

- Responsive English-language product site plus public methodology page with independent warm editorial art direction.
- 8 starter blueprint records across SaaS, commerce, developer tools, creator, local service, dashboard and documentation.
- Search, category filters, sorting, detail dialog and implementation prompt copy.
- Local brief composer; generated brief can be copied or downloaded as Markdown; it does not call an AI service.
- Public quality gates, monetisation hypotheses, roadmap and build methodology page.
- Node syntax checks, HTML/selector structure check, unit tests, static build, zero-dependency local preview server, HTTP smoke test and GitHub Actions workflow source.
- Research, design system, package schema, quality gates, SEO/distribution, remote setup and operations docs in `docs/` (source-only; not deployed).

## Claims to keep straight

- The catalogue records are concept-level starter specifications; there are no finished verified production kits yet.
- The page's `$9/month` and `$24/month` are pricing hypotheses, not prices being charged. Internal project docs are source-only and excluded from `dist/`; only `methodology.html` is public.
- There is no login, database, backend, AI call, checkout, analytics integration, CLI or MCP server.
- There is no live domain/deployment yet.
- Automated checks do not replace manual product, visual, rights and user validation.

## How to run

```bash
cd blueprint-atlas
npm run dev
npm run check
npm run preview
```

Requires Node.js >=22. `npm run check` performs unit tests, static build and HTTP smoke checks of the built site.

## Known connector blocker

The GitHub connector now authenticates as `yqh-core` and can read/write the new empty `yqh-core/blueprint-atlas` repository. The local repository has four commits through `1c5922e`; no `origin` is configured and no code has been pushed yet. Do not confuse repository creation with source publication.

## Immediate next tasks

1. Reconnect the GitHub App to the intended owner/org (`yqh-core`, if that is still the intended account), make an empty `blueprint-atlas` repo available, then push this source and run Actions. The current session could not create a repository because the connector exposed no repository-creation action and no accessible installations.
2. Connect the new repository to Cloudflare Pages Git integration, deploy a preview, then verify actual public routes, headers, and mobile layout after deployment.
3. Build the first **real** verified developer-tool blueprint from a clean project and attach a reproducible evidence bundle.
4. Use actual usage and conversion evidence to decide which backend, account, payment and agent-integration work is justified.

## Project memory update protocol

At the end of a substantive session update:
- `docs/PROGRESS.md`: work completed, test commands/results, files changed and known blockers.
- `docs/CONTINUITY.md`: exact current state and single next best task.
- `docs/DECISIONS.md`: only accepted architecture/product/business decisions.
- `CHANGELOG.md`: user-visible increments.

Always record the current commit SHA after Git exists. Before writing to Git, inspect working tree and stage only intended paths; preserve unrelated WIP.

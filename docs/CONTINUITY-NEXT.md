# Continuity handoff — 2026-12-03 (authoritative)

## Repository and merged baseline

- Repository: https://github.com/yqh-core/blueprint-atlas
- Main branch includes PR #17 merge `991d44cb16066ad10108065efab89c3e2ddf3685` and PR #18 merge `7bb2f1924b23def809affc722b066f9b65923342`.
- PR #18: https://github.com/yqh-core/blueprint-atlas/pull/18
- Exact PR #18 head: `bf14d2c688144a3601f8345d0d2adccf44d352a0`; full CI Run #144 (`47012287215`) passed.
- Portfolio: eight concept specifications and four runnable packages — JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit.
- P2/P3 shipped: task-specific detail guidance, real demo routes, relevance search, five grouped taxonomy facets, contextual counts, AND matching, clear filters and related recommendations.
- PR #18 also fixes same-origin iframe security headers and implements canonical/sitemap/robots generation plus production smoke.
- Root LICENSE remains All Rights Reserved; no external commercial/client-delivery or source redistribution rights are granted.
- Cloudflare Pages Git Integration and production URL are not connected/verified. No paid checkout, purchase intent or revenue is claimed.

## Latest implementation

- Discovery groups: Type, Use case, Audience, Visual/interaction labels as defined in the canonical catalogue.
- Homepage and methodology receive canonical links when `SITE_URL` is configured.
- Sitemap contains homepage, methodology and four automated-verified detail pages; concept briefs remain noindex and excluded.
- Cloudflare preview builds use `CF_PAGES_BRANCH` to add noindex and disallow crawling while retaining production canonical URLs.
- Same-origin runnable demos use `X-Frame-Options: SAMEORIGIN` and CSP `frame-ancestors 'self'`.
- Deployment smoke checks 30 routes, including all four demos/manifests/detail pages, `/llms.txt`, `/llms-full.txt`, all 12 per-blueprint Markdown endpoints, canonical URLs, six sitemap entries, robots and frame policy.
- Four package manifests preserve exact package verification evidence from Run #135; full site/portfolio acceptance is additionally verified by Run #144.

## CI operating discipline

- One Ubuntu 24.04 verify job; no matrix/sharding. Concurrency cancellation keeps only the newest PR head.
- CI caches npm, pip wheels and pinned Playwright Chromium. Chromium download runs only on cache miss; browser tests still run on every PR.
- Recent full runs typically took ~60–90 seconds, with the first Playwright cache warm-up longer. The historical bottleneck was frequent pushes and duplicate post-merge runs, not demonstrated queue saturation.
- Finish a complete vertical slice (UI, copy, responsive behavior, tests, manifests, docs) before one push. Do not manually dispatch a duplicate run.
- Merge only the exact PR head after full green CI. For a squash merge that preserves the tested tree, use `[skip ci]` on the merge commit to avoid a duplicate full main-push run; retain the main-push workflow for direct-push safety.
- Run #144 is the authoritative final validation for PR #18.

## P4–P6 remaining gates

1. **P4 licence/release:** ZIP/SHA and extracted-source checks exist. Release workflow blocks while package `commercialLicense` is `not granted`. Owner-approved rights and provenance/legal review are required before commercial download/release assets.
2. **P5 Pages:** connect Git Integration; production branch `main`; build `npm run build` → `dist`; Node 22; set stable `SITE_URL` in Production and Preview after the Pages origin exists; enable PR previews. Record production URL, then run `npm run smoke:deployed -- https://...`. Verify canonical, robots and sitemap.
3. **P6 demand:** after rights and deployment, validate one concrete one-off offer or paid pilot. No fake checkout, subscriptions or revenue claims.

## Working discipline

- Blueprint Atlas only.
- Competitor research: VibeFather, SaaSFrame, Framer Marketplace and Cruip; translate observed buyer benefits into original design decisions, never copy protected assets/branding.
- Maintain ROADMAP, PROGRESS, CONTINUITY-NEXT, DELIVERY-EFFICIENCY and VISUAL-BENCHMARK after meaningful batches.
- Automated tests are the code release gate; production deployment, legal rights and real-user evidence remain distinct.


## 2026-12-03 — Agent-readable catalogue implementation

Branch: `feat/agent-readable-catalogue` (PR pending).

- Generated `/llms.txt`, `/llms-full.txt` and `/blueprint/<id>.md` from the canonical catalogue and prompt builder.
- Machine-readable catalogue separates automated-verified packages and concept briefs; rights and evidence disclaimers are present on every record.
- Build, local smoke and deployed smoke coverage expanded to include these endpoints.
- Research basis: VibeFather exposes plain-text AI/crawler endpoints alongside Skill/MCP/CLI; Atlas adopts the text interoperability layer without copying their implementation.
- Existing CI already installs the Atlas Skill into a clean Claude Code consumer project using pinned `skills@1.10.0`; do not duplicate this test or add a new workflow.
- Next: validate the exact PR head once, merge only if fully green, then continue with quality pipeline improvements that do not require owner/legal/Cloudflare approvals. P4 licence, P5 Cloudflare and P6 demand remain external gates.


## 2026-12-03 — Accessibility semantic smoke

- Branch: `feat/accessibility-semantic-smoke` (PR pending).
- Existing full-site Playwright suite gains a dependency-free semantic smoke check for accessible names, labels, alt text, named navigation, main landmark and H1 count across homepage, dialog, runnable detail, concept detail and methodology.
- The check explicitly does not claim WCAG conformance or replace manual keyboard, screen-reader and contrast review.
- PR #19 was merged as `3e60bf810f8c7100617bfd785761ef8da9dc4e36`; exact head `cf4386bd0e048bd8c41d09c230a43e022b1a863d` passed full CI Run #146.


## Latest merged baseline — 2026-12-03

- Main includes PR #19 merge `3e60bf810f8c7100617bfd785761ef8da9dc4e36`; exact PR head `cf4386bd0e048bd8c41d09c230a43e022b1a863d` passed CI Run #146 (`47022207845`).
- Main includes PR #20 merge `c39b7813c3452c195a5f31f12257003edd969b73`; exact PR head `e7dc15097f226e1d71da105ebc189de019d1e5d0` passed CI Run #147 (`47022558746`).
- Machine-readable catalogue endpoints are live in the build output; semantic accessibility smoke is part of the existing full-site Chromium acceptance.
- No production deployment, external-use licence, paid demand or revenue is claimed. P4 rights, P5 Cloudflare Pages and P6 buyer validation remain gated by external actions/evidence.

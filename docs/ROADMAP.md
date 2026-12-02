# Roadmap — Blueprint Atlas

Updated: 2026-12-02. Rolling 12-month horizon; reprioritised by buyer evidence and shipped value.

## Product direction
Blueprint Atlas is a build-to-ship system: original blueprint discovery, live demos, complete source kits, agent workflow exports, transparent verification and clear commercial rights. It is not a prompt dump or generic AI website generator.

## Current baseline
- Public repository: yqh-core/blueprint-atlas.
- Main source import: 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- Operating system and commercial strategy PR #2 merged; main CI passed.
- JSON Workbench source package PR #1 merged.
- JSON Workbench Chromium acceptance suite passed in GitHub Actions Run #11 on Ubuntu 24.04.
- Eight catalogue records remain concept-level specifications; three runnable kits are merged (JSON Workbench, Hookscope and SignalDesk). The Service/Agency kit is the fourth candidate on an active branch.
- No account, database, AI inference, payment, paid download entitlement, CLI/MCP or verified production deployment exists.

## Phase 1 — first runnable package (completed)
- Created a standalone, dependency-free JSON utility.
- Added README, prompt, design system, manifest, license note, browser test and verification instructions.
- Automated format, minify, syntax validation, sample, copy, clear, invalid/empty state, keyboard and 390px viewport checks.
- Pinned CI browser runner to Ubuntu 24.04 for reproducible Playwright support.
- Recorded automated verification in the manifest.

Exit: one runnable package and its Chromium acceptance suite exist. Human visual review and real-user evidence remain separate.

## Phase 2 — turn the catalogue into a working product (implementation merged; Cloudflare connection pending)
- Integrate JSON Workbench as a real catalogue entry with evidence label.
- Publish its standalone demo under /blueprints/json-workbench/.
- Add live demo and source package actions to the detail view.
- Include package files in static build output and assert routes/manifest in HTTP smoke checks.
- Keep the eight concept entries clearly labelled.
- Improve card evidence cues and mobile detail actions.
- Full-site CI passed in Run #22; human visual review and Cloudflare deployment verification remain.

Exit: catalogue integration is merged and the static build contains the first real kit. Production publication remains pending until the Cloudflare target is verified.

## Phase 3 — first commercial-quality blueprint portfolio
Three runnable packages are merged: JSON Workbench, Developer Tool Launch Kit (Hookscope) and Micro-SaaS Marketing Kit (SignalDesk). Service & Agency Lead Generation Kit is the fourth candidate and awaits exact-head CI. Prioritise three complete packages, not dozens of thin concepts:
1. Developer tool launch kit: completed and merged as PR #6 (`071735a`), a four-page Hookscope package with local event inspector, quickstart, sample pricing and changelog.
2. Micro-SaaS marketing kit: merged as PR #7; exact-head CI Run 46901394560 passed.
3. Service/agency lead-generation kit: implemented as a seven-page Northline Studio candidate on feat/service-agency-leadgen-kit; exact-head CI is the release gate.

Each package needs buyer research, original design, complete source, README, prompt, design system, manifest, licence note, tests, responsive evidence and changelog. Add commerce and creator packages after the first four prove the format.

## Phase 4 — repeatable quality and publishing pipeline
- Manifest JSON Schema validation.
- Playwright Chromium E2E and screenshots at 390×844, 768×1024 and 1440×900.
- Accessibility automation plus manual keyboard review.
- Console/network capture, link checking and responsive overflow detection.
- Dependency, secret and license inventory.
- Lighthouse/performance checks on representative routes.
- Reproducible package ZIP and checksum.
- Preview deployment and post-deploy HTTP smoke tests.
- Evidence bundle tied to source commit, browser version and timestamp.

Exit: every package release produces a reproducible report; green CI never substitutes for human review.

## Phase 5 — agent distribution
Order: stable Markdown/ZIP export; GitHub repository export with explicit user authorisation; read-only package API; CLI; MCP; agent Skill. All interfaces consume one versioned package schema and enforce the same rights.

## Phase 6 — monetisation
- Keep free discovery useful and ship one useful free kit.
- Test a one-off paid kit or paid pilot before building subscriptions.
- Verify seller jurisdiction, payouts, taxes and payment provider.
- Publish privacy, terms, refund, cancellation, support and commercial license.
- Use hosted checkout, signed webhooks, idempotent entitlements and download controls.
- Add Pro only when recurring update/library value is demonstrated.
- Add Studio only when team workflows exist.
- Delay lifetime access and marketplace until retention, support and legal economics are understood.

Earlier ideas (about US$9/month individual and US$24/month studio) remain internal hypotheses, not live prices.

## Phase 7 — sustainable scale
- Maintained package updates and compatibility notices.
- Private studio workspaces and team seats.
- Vetted creator submissions and revenue share.
- Controlled model/tool benchmarks using matched prompts and repeated runs.
- Build guides grounded in shipped package work.
- Search-led landing pages only where each route has unique user value.

## Operating cadence
- Update PROGRESS after meaningful shipped work.
- Update CONTINUITY after each substantial session.
- Update DECISIONS when product, architecture or commercial boundaries change.
- Maintain one next-best-slice and measurable acceptance criteria.
- Automate repetitive QA; spend human review on design, usefulness, originality, rights and customer experience.

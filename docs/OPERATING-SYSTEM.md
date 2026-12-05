# Blueprint Atlas Operating System

Updated: 2026-12-02

## Product thesis
Blueprint Atlas is a build-to-ship system for AI-assisted websites, not a prompt directory. A customer should move from a business job to a chosen blueprint, inspect the real experience, generate or download a working implementation, validate it, and understand exactly what they may do with it.

The durable product asset is the chain:

buyer job → commercial outcome → research → information architecture → art direction → prompt and variables → source project → automated evidence → rights → release and maintenance.

## Customer focus
Start with builders who have an immediate project and an economic reason to finish it:
1. Solo founders and developers launching a micro-SaaS or developer tool.
2. Freelancers and small studios delivering client websites.
3. Small businesses needing a credible lead-generation or booking site.
4. Product and design practitioners using coding agents.

Do not optimise first for casual browsing or an enormous catalogue. Optimise for a user successfully completing one useful build.

## Core journey
1. Discover by business goal, website type, visual direction, stack or capability.
2. Compare real previews and inspect fit, scope, limitations, evidence and license.
3. Customise a structured brief: brand, audience, offer, content, CTA, stack and integrations.
4. Choose a workflow: copy prompt, download kit, create a GitHub repository, or later use CLI/MCP/Skill.
5. Run locally, follow the README, run tests and inspect the report.
6. Adapt, deploy and return for updates or a related kit.

Primary activation is a successful package application, not a page view or prompt copy.

## Blueprint package contract
Every production package must contain:
- manifest.json: stable ID, semantic version, category, stack, status, compatibility, dependencies, license ID, source commit and evidence references.
- README.md: prerequisites, exact setup/run/build/test/deploy commands, expected output and troubleshooting.
- PROMPT.md: task, constraints, variables, architecture, page map and acceptance criteria.
- DESIGN.md: original art direction, tokens, typography, layout, components, interaction states, motion, responsive and accessibility rules.
- LICENSE.md: permitted uses, prohibited redistribution, client work, SaaS embedding, seats/domains and attribution.
- Source and assets: complete runnable implementation; no missing placeholders represented as finished features.
- Tests: meaningful unit, integration and browser tests for the main journey.
- Evidence: test report, viewport captures, dependency/asset provenance, browser/runtime versions and timestamp.
- CHANGELOG.md: changes, compatibility notes, migration and known issues.

Evidence levels: concept, draft, built, automated-verified, human-reviewed and user-observed. Never skip levels or imply automated tests establish visual quality or demand.

## Release quality gates
A. Source integrity: clean checkout, lockfile install, deterministic build, no secrets, no missing assets.
B. Functionality: primary actions and valid/invalid/empty/loading/success/error states; no inert controls.
C. Responsive and accessibility: 390×844, 768×1024 and 1440×900; keyboard, focus, labels, contrast, semantics, zoom, reduced motion and no horizontal overflow.
D. Runtime and security: console/page errors, failed requests, external calls, unsafe HTML, dependency advisories, secrets, forms and data retention.
E. Performance and SEO: output size, route status, metadata, canonical URLs, sitemap eligibility and performance checks.
F. Rights and provenance: dependencies, fonts, icons, images, demo data and inspiration references.
G. Human release review: visual coherence, usefulness, copy accuracy, mobile usability, commercial fit and limitations.

Automate repeatable checks. Reserve human effort for originality, aesthetics, legal interpretation, buyer fit and judgement. A green CI badge is not a production deployment.

## Research-to-build loop
1. Find 3–5 products serving the same buyer job.
2. Inspect homepage, pricing, onboarding, workflow, export, docs, support, reviews and terms.
3. Separate observed facts, vendor claims, independent evidence and hypotheses.
4. Identify an underserved job and minimum useful differentiator.
5. Define conversion and monetisation before implementation.
6. Create an original design brief; do not copy code, copy, brand, screenshots, assets or distinctive layouts.
7. Build the smallest complete vertical slice.
8. Test reproducibly in real browser sizes.
9. Publish only evidence obtained.
10. Review usage, support burden and paid intent before expanding.

## Prioritisation
Score candidate work from 1–5 on buyer pain, revenue/activation impact, evidence strength, reuse, implementation cost, support burden and risk. Prefer complete user journeys and reusable infrastructure. Avoid vanity catalogue expansion, speculative backend work and cosmetic redesign without user impact.

## Engineering workflow
- Keep main releasable; use short-lived feature branches.
- Make coherent commits with clear messages.
- Keep CI deterministic and cheap; cache dependencies.
- Use preview deployment for UI changes when configured.
- Run automated tests before merge; add browser regression tests for important workflows.
- Merge only green changes; verify deployed URL and rollback path.
- Never overwrite user work or force-push without a specific reason.
- Update progress, continuity, roadmap and decisions after meaningful changes.

## Cloudflare Pages release
For static products using Cloudflare Pages Git integration, keep the build reproducible and testable: Node 22, build command npm run check, output dist, production branch main, PR previews enabled. After deployment, run the repository's HTTPS-only smoke checker against the actual Pages URL. Do not switch the project to Wrangler Direct Upload after choosing Git integration.

## Automation roadmap
1. Node syntax/unit/HTML structure/HTTP smoke.
2. Playwright Chromium end-to-end and desktop/mobile captures.
3. axe-core automation plus manual keyboard review.
4. Dependency and secret scanning; license inventory.
5. Lighthouse CI on representative routes.
6. Manifest schema validation and reproducible ZIP export.
7. Preview deploy and production smoke test.
8. Evidence bundle with commit SHA, timestamp, tool versions and results.

Keep fast CI useful. Run expensive browser/performance suites on PRs and releases, not every documentation-only change.

## Continuity protocol
At the end of a meaningful work block, record exact branch, commit, PR and CI state; files changed; commands/results; implemented versus pending work; the single next task and acceptance criteria; new decisions and sources.

New sessions read in order: README, CONTINUITY, ROADMAP, PROGRESS, then relevant strategy/research and open PRs.


## Product presentation and evidence rules (2026-12-02)
- Discovery cards are product interfaces, not decoration: use a real, current browser capture for runnable demos; label conceptual mockups as concepts.
- The first screen must state the buyer job, product category, next action and credible proof without inflated metrics.
- Detail pages follow a fixed scan order: outcome → audience → live demo → included deliverables → stack/runtime → workflow/features → evidence → limitations → rights → next action.
- Prefer short task-oriented copy. Use exact technical distinctions: syntax validation vs schema validation; local simulation vs backend processing; enquiry request vs confirmed booking; sample pricing vs live commercial offer.
- Link to exact source artifacts (README, prompt, design system, manifest, tests, licence, changelog) rather than a generic repository root.
- Keep one shared visual system for Atlas chrome (type, spacing, warm neutral canvas, ink and restrained coral), while allowing each blueprint preview to express its own product identity.
- Browser screenshots must be produced by the same pinned Playwright suite that checks the package. Store the screenshot, source commit, viewport and capture date together. Do not hand-draw a fake product screenshot.
- A CI screenshot proves a rendered state at a specific commit and viewport; it does not prove usability with real users, production deployment, conversion or commercial rights.
- Prefer a coherent batch: implementation + tests + docs + evidence capture → one PR → one exact-head full CI → one final evidence inspection. Never create commits merely to trigger CI.


## GitHub Actions runtime maintenance (2026-12-02)
- GitHub-hosted runners no longer provide Node 20 for JavaScript actions; use first-party action majors that run on Node 24.
- Current CI baseline: checkout@v7, setup-node@v7, setup-python@v7, cache@v6, upload-artifact@v6.
- Runner is pinned to ubuntu-24.04; Node project runtime remains explicitly Node 22. Action runtime and project runtime are separate.
- Chromium cache is keyed by OS + pinned Playwright/Chromium version. Preserve the single-job topology: the package/browser suites are short and share one runner; splitting into matrix jobs would add runner queue/setup overhead without demonstrated throughput benefit.
- Keep PR-scoped cancellation. Do not remove the main-push safety trigger until branch protection and required checks are independently confirmed.


## Dedicated product page standard

Every runnable blueprint must have a crawlable static detail route generated from the canonical catalogue. Keep product metadata, prompt, source links, evidence and rights in one source of truth. Index only runnable products; noindex concept briefs until implementation evidence exists. Canonical URLs and sitemap require a verified production `SITE_URL`. See `docs/DETAIL-PAGE-SYSTEM.md` for the page contract and acceptance gates.


## Delivery efficiency policy (2026-12-03)
- Follow docs/DELIVERY-EFFICIENCY.md: one coherent product batch, atomic commit, automatic PR CI, one exact-head result inspection.
- Manual workflow dispatch is recovery-only; never duplicate a queued/running PR check or validate a PR by running main.
- Keep one verify job while measured full CI is about 1–2 minutes; avoid matrix/sharding overhead without evidence.
- Concurrency must unify PR synchronize and manual dispatch by the same branch/ref and cancel obsolete heads.
- CI must install the Agent Skill from the checked-out workspace so the tested content is the PR revision, not main.


## 2026-12-05 — PWA architecture and acceptance discipline

A PWA must prove more than a valid manifest. Require a secure-origin/localhost test, app name/short name, start URL/scope, standalone display, 192/512 icon resources, Service Worker registration/control, successful app-shell caching and offline navigation after an initial online visit. Test the install-event path where supported, but keep manual browser-menu instructions because install heuristics vary.

Prefer native browser APIs when they satisfy the product. Fieldnote uses native Service Worker and IndexedDB; no PWA plugin/runtime dependency was added. Its declared scope is local-only: no account, cross-device sync, remote API, location or push. Do not imply synchronisation because an app is installable. Sync requires a separately designed identity, authorisation, conflict resolution, backups, retention and privacy model.

Chromium acceptance covers task CRUD, filters, IndexedDB persistence after reload, JSON backup, offline reload, update UX, keyboard/focus, reduced motion, 390px overflow and no remote requests. Source, Registry, ZIP hashes, detail/comparison routes and continuity must move in the same batch.

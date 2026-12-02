# Engineering Playbook — reusable website delivery method

This playbook turns the team's prior DigDevBox/Cloudflare Pages development lessons into a reusable method for Blueprint Atlas and future websites. It is deliberately practical and evidence-focused.

## 1. Project boundaries and source of truth

- One product has one canonical repository, one documented deployment target and a clear domain map.
- Do not mix a product's source with another site's repository merely because the same organisation owns both.
- The repository README, project charter, decision log and continuity note are the source of truth for product intent and current state.
- Keep generated build output out of source control unless the deployment architecture explicitly requires it.
- Keep credentials in local environment variables or provider secret storage; never commit `.env`, tokens, access keys, private customer data or production exports.

## 2. Research before implementation

For a new site or major feature:

1. Identify the buyer/user and the task they need to complete.
2. Review direct competitors and adjacent products, including product pages, pricing, docs, terms, changelogs and user complaints where available.
3. Separate a competitor's verified feature from its marketing claim and from our interpretation.
4. Find the smallest useful wedge and define its monetisation path before adding features.
5. Write the user journey and acceptance criteria before coding.
6. Make the design original: study hierarchy, rhythm, interaction and information architecture; do not reuse protected code, copy, logos, images or distinctive brand treatment.

Research records must contain source URLs and the date checked. Recheck time-sensitive pricing, technical docs and platform recommendations before implementation.

## 3. Repository and Git discipline

- Confirm repository owner/name, default branch, deployment binding and current HEAD before any mutation.
- Inspect working-tree status before editing. Preserve uncommitted work and unrelated branches.
- Use a task-specific branch for non-trivial or risky work.
- Stage only intended files. Do not use blanket `git add -A` in a repository that may contain unrelated work-in-progress.
- Keep commits small and descriptive; include docs/tests alongside meaningful product changes.
- Record the commit SHA and what was tested. A successful CI result does not prove that production deployed the intended commit.
- Do not force-push, rewrite history, delete branches or overwrite frozen production assets without explicit need and recovery plan.

## 4. Implementation defaults

- Prefer a small, maintainable stack matched to the use case, not the newest framework by default.
- Build the core user path before admin panels, analytics dashboards or integrations.
- Keep data/configuration separate from presentation.
- Isolate external APIs behind adapters and document credentials, CORS, failure modes, rate limits and privacy.
- Every visible control must perform a real action. Include loading, empty, invalid, success and error states as relevant.
- Use semantic HTML, labels, keyboard support, visible focus, contrast and reduced motion.
- Avoid unnecessary dependencies. Record why each package exists and audit licenses before distribution.
- Use progressive enhancement: browsing and core product information should remain available if optional services fail.

## 5. Automated test pyramid

### Required for every static site

- Clean install or explicit zero-dependency environment.
- Unit tests for data transformations, pricing/formatting, filters and other business logic.
- Production build from clean source.
- Static output checks: required files, routes, metadata, asset references and absence of development-only endpoints.
- HTTP smoke checks against the built output, including content types, 404 behaviour and key page landmarks.

### Required for interactive journeys

- Playwright/Cypress browser test for the highest-value path (search → detail → copy/download, or equivalent).
- Keyboard navigation and focus state checks.
- Mobile viewport and desktop viewport screenshots.
- Automated accessibility scan plus human keyboard/screen-reader review.
- Validate form errors, empty states, network failures and browser refresh/deep-link behaviour.

### Risk-based additional checks

- Lighthouse/PageSpeed and Core Web Vitals for public pages.
- Dependency audit and SBOM/license inventory.
- API contract, authz, rate-limit and webhook idempotency tests.
- Visual regression for stable components, with controlled screenshot environment.
- Load tests only when actual usage or architecture justifies them.

Automation should be fast, deterministic and durable. Keep slow, flaky visual/production suites separate from the quick pull-request checks if necessary, but don't silently skip required gates.

## 6. Release sequence

`local tests → production build → local preview smoke → PR CI → hosted preview → manual critical path → production deploy → production HTTP/browser verification → record SHA and evidence`.

For Cloudflare deployments:
- A static site can use Cloudflare Pages Git integration; Pages supports automatic builds and preview deployments.
- Cloudflare's current guidance for new static/full-stack projects increasingly points to Workers with Static Assets and Workers Builds. Choose based on actual project needs and account support; do not migrate an existing stable Pages project without a clear benefit.
- Decide Git integration vs Direct Upload before launch. Confirm preview URLs, branch rules, build output path, rollback method and custom domain.
- Never report “deployed” based on a green build alone. Verify the actual URL and key routes.

## 7. SEO and discovery checklist

- One clear search intent per landing page; avoid thin duplicate pages.
- Human-useful titles/descriptions, unique page copy and canonical strategy.
- Crawlable navigation and internal links; XML sitemap only for real indexable routes.
- Structured data only when it accurately describes visible content.
- Avoid autogenerated pages without unique value.
- Measure Search Console impressions/clicks and actual product activation separately.
- For internationalisation, use properly translated page content, locale metadata and an explicit hreflang strategy; do not machine-translate at scale without review.

## 8. Analytics discipline

- Define events around real user outcomes (for interactive tools, distinguish start from successful completion).
- Prefer aggregate, privacy-conscious metrics; document consent and retention.
- Do not infer external/real-user traffic from internal tests or developer sessions.
- Exclude health checks and internal previews when analysing commercial usage.
- Record event schema versions and validate event firing before using reports.
- Use funnel stages: acquisition → discovery → activation → task success → repeat use → paid conversion.

## 9. Documentation and continuity

A meaningful change updates:
- README if running/build/release workflow changed.
- Architecture/strategy docs if product or technical direction changed.
- Tests and acceptance criteria for new functionality.
- Changelog/progress after a vertical slice ships.
- Decision log for an accepted tradeoff.
- Continuity handoff with current commit, tested commands, known issues and exact next task.

## 10. Definition of done

A task is done when the user-visible behaviour works, automated checks pass, its scope is documented, no unrelated WIP was overwritten, the relevant preview or production environment is verified when applicable, and the next person can continue without reconstructing hidden context.

### Optional Playwright browser suite

For a static site whose browser navigation is restricted by the test environment, Playwright can set the source HTML, CSS and JavaScript into an in-memory page and test user interactions without network navigation. Keep a separate HTTP smoke test for the actual built asset paths. The Blueprint Atlas `scripts/browser-check.py` demonstrates this pattern; it is optional and requires Python Playwright plus Chromium. Do not mistake the in-memory browser harness for a production deployment check.


## 11. Efficient GitHub Actions cadence (Blueprint Atlas)

The goal is fast feedback without turning every edit into a hosted workflow run.

### Evidence from this repository

- The current CI topology is one `verify` job: one checkout, one lockfile install, one Node test/build/smoke chain, one Python/Playwright setup, then the JSON Workbench, Hookscope and Atlas browser suites. This is appropriately simple for a small static repository.
- The latest exact-head CI completed in about 64 seconds. A recent Actions snapshot showed many runs cancelled on superseded heads during a short period. This indicates commit/push churn; it does not establish that GitHub runner queues are saturated.
- The concurrency group is PR-scoped and `cancel-in-progress: true`; retain it so stale commit heads do not consume a full run.

### Working agreement

1. Research and define the whole vertical slice before touching the remote branch.
2. Implement product UI, content, package manifest, tests, catalogue/build/smoke wiring and documentation together.
3. Run fast local checks when a local checkout is available; do not use GitHub Actions as an interactive test runner.
4. Push one consolidated commit for the complete candidate and open one PR.
5. Let the single exact-head CI finish. Do not repeatedly query run status; inspect once after the expected completion window or when the user asks.
6. If CI fails, retrieve only the failed job log, fix all confirmed causes in one consolidated follow-up commit, and wait for the new exact-head run.
7. Merge only when the exact PR head has the required green checks. Verify the merge SHA and update continuity once.

### Workflow design decisions

- Keep Node/unit/build/HTTP smoke and browser acceptance in one PR gate for now; the current runtime is short and there is no demonstrated need for a matrix.
- Reuse one Playwright installation for all browser suites. Do not reinstall Chromium per package.
- Keep screenshot upload as a single optional evidence artifact; avoid separate workflow triggers for screenshots or documentation.
- Do not trigger CI on every non-PR documentation branch push with extra workflows. The PR gate is the release boundary.
- Use path filters only for genuinely independent, low-risk documentation-only changes. Never let path filters skip a package's own test, build, browser or security checks.
- Keep `pull_request` validation and PR-scoped cancellation. Avoid scheduled reruns, polling loops and workflow-dispatch as a substitute for correct triggers.
- A green PR check proves the tested commit, not deployment, human visual quality, buyer demand or commercial readiness.


## 12. Product-led SaaS website pattern

A commercial SaaS website should answer, in order: Is this for me? What problem does it solve? What does the product do? Can I trust the claims and data handling? What does it cost? What is the next step?

- Pair the hero value proposition with a credible in-product preview.
- Demonstrate one end-to-end workflow; interactive controls must change meaningful content and state.
- Use clear information architecture: Product, How it works, Pricing, Documentation/Quickstart, Changelog and Privacy/Trust.
- Explain packaging with a value metric, included usage, limits, billing interval and cancellation terms.
- Keep product claims, sample data, customer proof and illustrative pricing visibly distinct.
- Put trust copy near conversion actions: data categories, processing, retention, integrations, security boundaries and support.
- Test the complete buyer journey and mobile navigation, not only the hero viewport.
- Never represent a frontend simulation as a live integration, backend capability or customer result.


## 13. Service and agency lead-generation pattern

A service website should answer the buyer's sequence: Is this the right specialist? Do they understand my problem? Can they show relevant work? What will be delivered? How will the engagement run? What should I budget? What happens after I enquire?

- Homepage: name the ideal customer and outcome, show credible proof, summarise offers and repeat one primary CTA.
- Services: organise by buyer problem, not an internal list of capabilities. State audience fit, deliverables, exclusions and dependencies.
- Case studies: use challenge → context → approach → deliverables → verified outcome → lesson. Label concept work; never invent metrics or testimonials.
- Process: show stages, outputs, decision gates, client responsibilities, review rounds and handover.
- Pricing: provide fixed packages, starting points or ranges where possible; explain scope boundaries, exclusions and change requests.
- Contact: ask only the fields needed to qualify the first conversation; state response expectations only when operationally guaranteed.
- Local SEO: create service-area pages and LocalBusiness structured data only for real locations and service areas with accurate NAP details. Do not fabricate a city or address to capture search traffic.
- Keep the primary CTA consistent and contextualise it (book a call, request a scope review, send a project brief). Do not use a long form when a booking path is actually available.

## 14. Competitor parity: prompt-to-demo traceability

VibeFather's public build-process description says each demo is built from the published prompt in a clean project, then checked on desktop/mobile for console errors, external requests, dependency/font licensing and visual quality, with human review. Its product pairs live demos with prompt.md, DESIGN.md and downloadable source, and adds agent Skill/MCP/CLI distribution.

Our release standard should converge on reproducibility rather than catalogue count: each package version should identify its prompt, design system, source commit, runtime, test report, screenshots, asset provenance and licence. For flagship packages, rebuild a second variant from the same prompt with changed brand/content variables to test adaptation. A package is not fully verified until prompt-to-source parity is tested and visual quality receives human review.


## 15. Source distribution and agent delivery

Treat each blueprint as a versioned software package, not a directory of loose files. The canonical package contract includes manifest, exact prompt, design system, source, runtime/dependency declaration, tests, evidence, screenshots, asset provenance, licence and changelog.

1. Publish a versioned ZIP from an immutable commit; include a manifest and SHA-256 checksum.
2. Verify the checksum, unpack into a clean workspace and run the same build/browser suite against the exported files.
3. Prototype a GitHub-native registry before writing a custom CLI. shadcn's registry can distribute pages, files, docs, workflows and other project assets; a public GitHub repo can act as the source registry. Use universal registry items where appropriate and test target paths, dry-run, diff and overwrite behaviour.
4. Add an Agent Skill only after search, prompt retrieval, variable substitution and source acquisition are stable. Its workflow should show 2–4 relevant options, ask variables once and build in an empty workspace.
5. Defer remote MCP until the catalogue and source endpoints are stable, versioned and safe to consume.
6. Pin package tags/commits. A moving main branch is not a reproducible release.


## 16. Distribution release gate

Treat a blueprint ZIP as a release artifact, not a copy of a source folder. Generate it from a pinned package version, include all documentation and provenance, compute SHA-256, verify the archive, extract it to a clean directory and run the same browser tests there. Keep the registry descriptor generated from the package tree so file lists cannot drift. Validate registry installs with a pinned CLI and a clean consumer workspace. Publish via a GitHub Release tag; never show a download action before the asset exists.

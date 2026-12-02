# Roadmap — Blueprint Atlas

Updated: 2026-12-02. Rolling 12-month horizon; reprioritised by buyer evidence and shipped value.

## Product direction
Blueprint Atlas is a build-to-ship system: original blueprint discovery, live demos, complete source kits, agent workflow exports, transparent verification and clear commercial rights. It is not a prompt dump or generic AI website generator.

## Current baseline
- Public repository: yqh-core/blueprint-atlas.
- Main branch source import: 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- Main branch CI success was reported and checked by the project owner.
- PR #1 is open as Draft: first runnable JSON Workbench kit, 6 files, 200 additions, head 17589311f609fae4538a7094f57bac2f6ea64816.
- The eight existing catalogue entries are concept-level starter specifications, not eight finished templates.
- No account, database, AI inference, payment, paid download entitlement, CLI/MCP, or verified production deployment exists.

## Phase 1 — finish the first real package (now)
1. Add dedicated browser-level acceptance tests for JSON Workbench.
2. Verify format, minify, validate, sample, clear, copy, malformed JSON, empty input, keyboard use and 390px mobile layout.
3. Record automated test output and limitations in the manifest/evidence.
4. Run independent review of source, privacy, accessibility and original design.
5. Merge PR #1 only when its dedicated checks are green.
6. Add the kit to the public catalogue with an accurate evidence level and working preview/download.
7. Verify the package ZIP from a clean extraction and exact documented commands.

Exit: one complete, reproducible package is discoverable and can be used without relying on an undocumented local setup.

## Phase 2 — turn the catalogue into a working product
- Replace concept-only card previews with real preview links or captures where available.
- Add filters for website/job, commercial outcome, stack, complexity and evidence level.
- Upgrade detail pages with preview, page map, stack, version, source contents, test report, rights and known limitations.
- Add package download with versioned ZIP, manifest and checksum.
- Make brief composer export actual package variables/config rather than a generic prompt only.
- Improve mobile discovery, comparison and CTA hierarchy.
- Keep the visual shell original; each blueprint has its own art direction.

Exit: visitor can discover, compare, inspect, customise and download the first real kit.

## Phase 3 — first commercial-quality blueprint portfolio
Prioritise three complete packages, not dozens of thin concepts:
1. Developer tool launch kit: landing page, docs/quickstart, live demo state, install path, pricing/limits and privacy.
2. Micro-SaaS marketing kit: problem-led positioning, product workflow, pricing, FAQ, trial/demo and trust.
3. Service/agency lead-generation kit: service pages, case-study structure, scope/pricing, enquiry and local SEO.

Add commerce and creator packages after the first three prove the package format. Each package needs buyer research, original design, complete source, README, prompt, design system, manifest, license note, tests, responsive evidence and changelog.

Exit: three packages meet automated gates and human review; no invented performance, revenue or user proof.

## Phase 4 — repeatable quality and publishing pipeline
- Manifest JSON Schema validation.
- Playwright Chromium E2E and screenshots at 390×844, 768×1024 and 1440×900.
- Accessibility automation plus manual keyboard review.
- Console/network request capture, link checking and responsive overflow detection.
- Dependency, secret and license inventory.
- Lighthouse/performance checks on representative routes.
- Reproducible package ZIP and checksum.
- Preview deployment and post-deploy HTTP smoke tests.
- Evidence bundle tied to source commit, browser version and timestamp.

Exit: every package release produces a reproducible report; green CI never substitutes for human review.

## Phase 5 — agent distribution
Order:
1. Stable Markdown/ZIP package export.
2. GitHub repository/template export with explicit user authorisation.
3. Read-only package search/detail API.
4. CLI: search, add, inspect, verify.
5. MCP: search, get package, fetch prompt/design, export package.
6. Agent Skill that guides a supported coding agent through discovery, variables, build and comparison against the demo.

All interfaces consume the same package schema and enforce the same rights.

## Phase 6 — monetisation
- Start with free discovery and one useful free kit.
- Test a one-off paid kit or paid pilot before building a subscription platform.
- Validate seller jurisdiction, payout, tax and payment provider availability.
- Publish privacy, terms, refund, cancellation, support and commercial license.
- Use hosted checkout, verified webhooks, idempotent entitlement updates and download controls.
- Add Pro subscription only when recurring updates/library value are demonstrated.
- Add Studio only when team workflows exist.
- Delay lifetime access and creator marketplace until retention, support and legal economics are understood.

Earlier price ideas (about US$9/month individual and US$24/month studio) remain internal hypotheses, not live prices.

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

# Commercial Website Delivery Method

Updated: 2026-12-03

Reusable operating method distilled from Blueprint Atlas and prior website/tool delivery. It combines buyer-led discovery, competitive reverse engineering, visual design, vertical-slice engineering, automated verification, controlled release and real commercial validation. Apply it to future sites without copying protected code, copy, brands or assets.

## 1. Start from a proven buyer job

Write: “For [specific buyer], help them [complete a valuable task] so they can [observable outcome].”

Before implementation, answer who buys and uses; what triggers the need; current workaround and cost; smallest complete workflow worth paying for; acquisition channel and monetisation path; what is proven versus assumed. Use evidence in this order: live product and checkout pages, docs/pricing/changelog, customer reviews and support complaints, search/traffic evidence, public build/revenue signals. Separate observation, interpretation and hypothesis.

## 2. Reverse-engineer 3–5 mature products by job-to-be-done

Inspect first-screen hierarchy and proof; discovery taxonomy and filter logic; real demos and product detail; pricing/free limits/checkout/refund/licence; docs/onboarding/changelog; quality and release process. Record URL, date, observed behavior, user benefit, evidence, decision and what not to copy. Competitor prices and catalog size are observations, not targets.

## 3. Convert research into a product specification

Define buyer/user, trigger, primary action, end-to-end journey, information architecture, page map, priority by value/confidence/effort/risk, data model, external boundaries, acceptance criteria and explicit out-of-scope list. Prefer one complete vertical slice over many partial screens.

## 4. Design for clarity and craft

First screen: one specific promise, one audience, one primary action and genuine product proof. Use deliberate type scale, line length, spacing, contrast, art direction and restrained color. Maintain a recognizable site shell while allowing each product its own visual language. Product evaluation should lead with a working demo, then explain outcomes, deliverables, prerequisites, steps, expected result, runtime, data handling, limitations and troubleshooting. Use precise terminology: syntax vs schema validation; local simulation vs server delivery; sample pricing vs checkout; browser validation vs persisted submission. Mobile is a first-class layout.

## 5. Build the smallest maintainable system

Keep one canonical catalogue/manifest and generate cards, detail routes, registry descriptors and release artifacts from it. Separate content and presentation. Minimise dependencies and document external services. Make every visible control functional and accessible. Provide loading, success, empty, invalid and error states. Define privacy, security, retention, integration and rights boundaries before connecting services. Version packages semantically.

## 6. Batch work; use CI as a gate, not a work queue

1. Read current handoff, roadmap, decisions, source and active PR.
2. Select one coherent batch with acceptance criteria.
3. Research and design before editing.
4. Implement UI, copy, responsive states, tests, manifests and docs together.
5. Run fast local checks and inspect the complete diff.
6. Push one consolidated commit.
7. Let PR synchronize start CI; do not dispatch a duplicate run.
8. Inspect the exact-head result once after its expected duration. If red, read only failed steps, fix root cause, batch related corrections and run once on the new head.
9. Merge only the exact tested head; record SHA, run URL, scope and result.
10. Do not add matrices/sharding unless measured duration or resource isolation proves a net benefit.

Use concurrency cancellation for obsolete PR heads. Keep quality gates intact. Avoid broad path filters that leave required checks pending or skip manifests/packages. Docs-only commits can use a documented skip only when executable contracts do not change.

## 7. Layered acceptance and evidence

- Static/unit: syntax, schema, logic, route generation and structure.
- Build/smoke: clean install, production build, route status, MIME, metadata, sitemap and internal-file exclusion.
- Integration: ZIP/checksum/extraction, clean consumer install, registry/agent install and external contracts.
- Browser: critical journeys, keyboard/focus, validation, empty/error states, responsive widths, overflow and console/page errors.
- Release: immutable source commit, manifest, dependency/asset licence inventory, provenance, checksum and rollback.
- Deployment: preview and production URLs, canonical/robots/sitemap and deployed smoke.
- Human review and user evidence remain separate. Green CI does not prove visual quality, legal rights, demand or revenue.

## 8. Publish only authorised, reproducible source

Confirm authorship and third-party licences; approve exact personal/commercial/client/agency/redistribution rights; keep root/package notices consistent; pin tags to main-ancestor commits; package all required files; generate ZIP + SHA-256; test, extract and run tests against extracted source; publish immutable Release assets and verify URLs/checksums before exposing download CTAs. Public source visibility and an internal licence proposal are not commercial permission.

## 9. Deploy and validate demand in sequence

Connect one hosting path; use provider previews for branches and PRs, production from main; keep deployment build lean while hosted CI owns full tests. Verify HTTPS, canonical host, robots, sitemap, routes, assets, structured data and browser behavior. Measure search-to-detail, demo interaction, prompt/source acquisition, successful use, support burden and checkout intent. Test a concrete one-off offer or paid pilot before subscriptions/accounts. Never claim metrics without source, date range, denominator and method.

## 10. Maintain the system

For each meaningful batch update ROADMAP, PROGRESS, CONTINUITY-NEXT, DECISIONS and the competitor/visual benchmark. Keep one authoritative status summary near the top; mark old entries historical so contradictory statuses do not mislead future sessions.

## Blueprint Atlas reference implementation

- Buyer-task discovery with Type, Use case, Audience, Style and Interaction facets.
- Four runnable packages with detail pages, real demo routes, quick start, technical boundaries and troubleshooting.
- One Ubuntu 24.04 verify job with concurrency cancellation and pinned caches.
- Exact PR-head CI Run #135 is the evidence baseline for the merged four-kit portfolio.
- External-use rights remain ungranted; Pages production and real buyer intent remain separate gates.

## References

- VibeFather catalogue: https://vibefather.ai/templates
- VibeFather detail: https://vibefather.ai/templates/black-hole-interactive-explainer
- VibeFather production method: https://vibefather.ai/how-we-make-templates
- VibeFather pricing: https://vibefather.ai/pricing
- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Playwright best practices: https://playwright.dev/docs/best-practices
- DORA small batches: https://dora.dev/capabilities/working-in-small-batches/
- Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/configuration/git-integration/


## 2026-12-03 — Expanded reference set

Use complementary references rather than treating one competitor as a universal design system:
- VibeFather: prompt-to-demo-to-source and clear licence tiers.
- SaaSFrame: screen taxonomy, searchable UI copy, flows, measured design tokens, desktop/mobile evidence and agent retrieval.
- Framer Marketplace: image-led catalogue cards, category/style browsing, creator attribution, live preview and remix.
- Cruip: live demos, stack variants, install docs and clear bundle packaging.

Translate each observed pattern into a buyer benefit and a testable product decision. Only offer framework variants, creator attribution, pricing or remix when the package actually supports them and the relevant rights are granted. Keep popularity modes tied to real evidence.


## 11. Merge and CI cadence

- Keep one full verification workflow until measured runtime or resource contention proves a matrix is necessary.
- Cache package-manager artifacts and the exact browser build; skip only redundant browser downloads, never test execution.
- Batch a complete product slice before pushing. Let PR synchronization trigger one full run; never dispatch another run for the same SHA.
- Merge only after the exact PR head is green. If using squash merge and the merged tree is identical to the tested PR tree, add `[skip ci]` to the merge commit to avoid a redundant post-merge full run. Retain main-push CI for direct-push safety unless protected-branch rules are verified.

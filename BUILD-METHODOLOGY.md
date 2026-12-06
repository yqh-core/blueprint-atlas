# Website product build methodology — reusable operating system

**Version:** 1.0  
**Updated:** 2026-12-02

This playbook consolidates the practical approach intended for Blueprint Atlas and future small commercial websites. It is an execution method, not a promise that every project will reach product-market fit.

## 1. Start with a market that already spends

Before coding:
- Find products solving the same job and adjacent jobs.
- Identify buyer, user, urgency, current workaround and trigger to buy.
- Inspect product pages, onboarding, demos, pricing, free limits, commercial rights, support and refund policies.
- Search independent reviews, issue trackers, forums and community discussions for repeated pain.
- Map acquisition surfaces: SEO pages, integrations, marketplaces, communities, docs, social content and partner referrals.
- Distinguish observable facts, vendor claims, user reports and our own hypotheses.
- Estimate a realistic solo-builder scope and ongoing maintenance cost.

**Decision gate:** can we name a specific user, painful job, existing alternative and plausible payment path? If not, research further or stop.

## 2. Reverse-engineer the conversion journey

Map:
1. Discovery query or referral.
2. Landing page promise.
3. Proof/demo.
4. Activation or first useful result.
5. Upgrade trigger.
6. Checkout and entitlement.
7. Repeat use/update/renewal.
8. Support, cancellation and refund.

For every step record user question, friction, required evidence, event and failure mode. Never invent conversion rates or competitor revenue.

## 3. Design the product around one vertical slice

Define a narrow job with a complete outcome. A release should connect:
- user input,
- core processing,
- useful output,
- error/empty/success states,
- persistence/export if required,
- documentation,
- measurement,
- support and recovery.

Avoid broad collections of disconnected tools. Each new feature should strengthen the primary job or the commercial loop.

## 4. Research mature implementation patterns

Prefer official documentation and maintained projects:
- Framework and platform official docs for deployment/runtime constraints.
- Browser-native APIs when they reduce dependencies and data exposure.
- Maintained libraries with clear licence, release activity and security posture.
- Standards for accessibility, HTTP, metadata and structured data.
- CI workflows that can be reproduced locally.
- E2E tests for critical user journeys, not screenshot-only checks.

Record the reason for each major dependency and the simplest fallback. Avoid adding infrastructure before the product requires it.

## 5. Build quality into the package

Minimum quality sequence:
1. Static analysis / syntax / type checks.
2. Unit tests for core transformations and edge cases.
3. Production build.
4. HTTP route and asset smoke tests against built output.
5. Browser E2E for critical flows at desktop and mobile viewports.
6. Accessibility checks (keyboard, labels, focus, contrast; automated scan plus manual review).
7. Performance checks on the built page.
8. Clean-clone install/build/test.
9. Production deploy and URL verification.
10. Post-deploy critical journey check and rollback readiness.

Automation is a repeatable floor, not proof of user value, accessibility perfection, security or product-market fit. Report exact commands, scope and failures. Do not silently turn a failed check into a pass by skipping it.

## 6. SEO as product distribution

- Research search intent and existing SERP alternatives before creating a page.
- Build a useful canonical page for each real task/use case; avoid thin near-duplicate keyword pages.
- Match title, H1, description, content, examples and tool behaviour to the query.
- Ensure crawlable internal links, canonical URLs, sitemap, robots, metadata and useful structured data where valid.
- Add explanatory content that helps complete the task, not filler.
- Measure impressions, clicks, CTR, position and landing-page engagement; diagnose intent mismatch before producing more pages.
- Do not confuse indexed URLs with traffic, or traffic with revenue.

## 7. Monetisation design

- Decide what is free because it drives discovery/activation.
- Charge for durable value: saved time, advanced workflow, commercial rights, team collaboration, source delivery or ongoing updates.
- Make plan limits understandable and enforce them server-side.
- Use hosted checkout where possible; verify signed webhooks, idempotency and entitlement transitions.
- Define refunds, renewals, cancellation, tax/payment availability and support before launch.
- Test sandbox, production payment, refund and entitlement revocation.
- Track gross revenue separately from fees, refunds, tax and net proceeds.

## 8. Keep the project operable across sessions

Every repository should keep:
- README with truthful state and exact run/test commands.
- Product charter and explicit non-goals.
- Competitive research with source/date/confidence.
- Roadmap with current phase and exit criteria.
- Decision log for irreversible choices.
- Progress log with completed work, evidence and blockers.
- Continuity handoff with next concrete action and files to inspect.
- Reproducible scripts and CI.
- No credentials, private tokens or personal data in Git.

## 9. Ship quickly without pretending

Use thin slices and short feedback loops. If automated checks pass and the change is low-risk, release rather than inventing another review cycle. For irreversible, paid, privacy-sensitive or destructive actions, stop for explicit approval. Never claim a deployment, customer, sale, benchmark or real-world validation without direct evidence.


## 10. Competitor review that leads to implementation

For a commercial comparator, inspect the whole customer journey rather than only the homepage:
- Library information architecture and taxonomy.
- Search, filters, tags, empty states and recommendation quality.
- Cards, demo affordances, preview truthfulness and product-detail layout.
- Package files, prompt/design guidance, stack, version and tested state.
- Agent/CLI/API/MCP entry points and clean-consumer install steps.
- Plan limits, commercial rights, account ownership, downloads, refunds, cancellation and revocation.
- Acquisition pages, docs, model/variant comparisons and maintenance/update promises.

Record the exact check date, source URL, observed public fact, uncertain claim and our implementation decision. Counters, prices and plan conditions are volatile. Never treat vendor copy as audited revenue/customer evidence. Learn patterns; do not copy code, prompts, artwork, wording or protected catalogue content.

## 11. Coherent batch and CI discipline

1. Confirm the authoritative main SHA, open PRs/issues, latest exact-head CI, deployed SHA and runtime scope.
2. Create one feature branch from the current main and group related implementation, tests, docs and progress notes.
3. Run deterministic local checks where available; complete the full intended batch before pushing a consolidated commit.
4. Create one PR for the coherent batch. Let the existing branch-concurrency rule cancel superseded runs rather than queuing duplicates.
5. Run the full CI once against the final PR head. Inspect failed jobs once; fix a deterministic cause and rerun only the failed job when appropriate, or a new complete run only when the head changes.
6. Run Preview when HTML/CSS/JS, generated routes, assets, Worker code or deployment configuration changes. Do not run a redundant deployment preview for documentation-only changes.
7. Merge only after the exact head is green and required Preview behavior is understood. Then verify the deployed commit, route matrix and a critical user journey.
8. Update the authoritative continuity handoff with the merged SHA, run IDs, deployment acceptance and the next concrete action.

Do not split a visual batch into one PR per card. Do not trigger CI for planning-only edits. A CI pass is a quality gate, not evidence of commercial competitiveness.

## 12. Evidence levels and product-count integrity

Use distinct states in the catalogue and reports:
- Concept: an idea/specification without a runnable package.
- Runnable: a package and demo route exist.
- Automated verified: named automated checks pass for the exact source and environment.
- Human reviewed: an explicit visual/accessibility/technical review has been recorded.
- Field validated: real target users have completed defined tasks and evidence is recorded.
- Rights cleared: exact publisher authority and license scope have been approved.
- Commercially available: payment, entitlement, delivery, refund and revocation have passed production readiness gates.

A browser screenshot is evidence of a rendered page at a specific viewport/source commit, not evidence of complete interactivity. A live iframe should be labelled as a live demo; a still image must be labelled as a capture. Every capture manifest should identify the originating workflow run, commit, artifact and viewport.


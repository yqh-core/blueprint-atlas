# Blueprint Atlas Product Quality & Presentation Playbook

Updated: 2026-12-02

This is the reusable product-design and delivery method for Blueprint Atlas and future website products. It converts competitor research into original, testable product decisions. It is not a licence to copy another site's code, copy, brand, assets or distinctive composition.

## 1. Start with the buyer job

Before designing a page, write one sentence:

> For [specific audience], help them [complete a meaningful job] so they can [measurable or observable outcome].

Then define:
- Primary user and context of use.
- Trigger/problem and current workaround.
- Primary action and conversion path.
- What the product actually does today.
- What is simulated, planned or unavailable.
- Evidence that would justify the next investment.

Do not start with a feature list or visual trend.

## 2. Research mature products by job-to-be-done

Use 3–5 references with complementary strengths:

| Reference | Study | Apply to Atlas |
|---|---|---|
| VibeFather | Live demo + exact prompt + DESIGN.md + source ZIP + licence + agent Skill/MCP/CLI | Reproducible prompt-to-demo-to-source chain |
| SaaSFrame | Real product screenshots, screen taxonomy, user flows, pattern search | Better product discovery and reference-backed design briefs |
| Framer Marketplace | Image-led template cards, categories, styles, preview/remix and creator metadata | Visual browsing, filters and preview-first discovery |
| Cruip | Multi-stack source formats, live demos, clear bundle packaging | Explicit stack/runtime and source deliverables |

For each reference inspect: landing page, listing, detail, preview, onboarding, pricing, licence, download, documentation, mobile behaviour and support. Record observed facts separately from vendor claims and hypotheses.

Research references:
- https://vibefather.ai/
- https://github.com/liyupi/vibefather
- https://www.saasframe.io/
- https://www.saasframe.io/patterns
- https://www.framer.com/marketplace/templates/
- https://cruip.com/

## 3. Discovery-page information hierarchy

The first screen should answer, in order:
1. What is this product?
2. Who is it for?
3. What useful outcome does it provide?
4. What can I inspect or try now?
5. Why should I trust the claim?

Use a clear H1, concise supporting sentence, one primary CTA and one secondary route. Avoid vague superlatives, unsupported metrics, generic “all-in-one” claims and invented customer proof.

A library card should show:
- Real demo capture for a runnable product, or an explicitly labelled concept/layout study.
- Product name and category.
- One sentence describing the user outcome.
- Evidence state and useful tags.
- One clear route to details.

Search and filters should match buyer language and actual metadata. Keep the active filters visible, show result counts, provide an obvious reset and make empty states helpful.

## 4. Detail-page scan order

Use the same predictable order for each runnable package:
1. Outcome and target user.
2. Live demo.
3. What is included in the source package.
4. Stack, runtime and prerequisites.
5. Page map and core capabilities.
6. Automated test evidence and capture provenance.
7. Known limitations and external-service boundaries.
8. Licence and asset provenance.
9. Next action: open demo, inspect source, copy prompt or download verified release.

Link directly to README, PROMPT, DESIGN, manifest, tests, licence and changelog. Do not make users search a repository tree for essential setup information.

For concept-only entries, show a useful brief and clear gaps. Do not imply that a concept has a live demo, source package or verification result.

## 5. Visual system

Atlas shell:
- Warm neutral canvas; deep ink for structure; restrained coral for primary action and editorial emphasis.
- Strong type hierarchy: expressive display serif as an accent, highly legible sans for body and compact mono for metadata.
- Consistent spacing scale, card radius, borders, focus rings and motion.
- Generous whitespace and readable line length.
- Responsive layout should preserve hierarchy, not merely shrink desktop columns.

Blueprint previews may use distinct visual identities. Do not force every package into the same colour palette. The Atlas frame should remain coherent while the product artwork communicates each kit's own purpose.

Prefer real, current browser captures to CSS-drawn pseudo screenshots. Capture at pinned desktop and mobile viewports using the same browser version as acceptance tests. Record source commit and viewport. Never use a screenshot as proof of functionality; pair it with interaction tests.

## 5A. Real screenshot and visual-proof standard

- Capture a package in its clean initial state before browser tests open drawers, change routes, submit forms, show toasts or mutate local state.
- Use consistent desktop and mobile viewports; record source commit, route, viewport, browser version and capture date.
- A homepage preview must show the product's actual first-use experience, not a test residue or a synthetic CSS mock-up.
- Crop only to improve framing; do not remove material disclaimers or make a partial feature appear production-ready.
- Keep screenshots as visual evidence, not functionality evidence. Pair them with interaction tests and explicit technical boundaries.
- If a clean capture is unavailable, use a clearly labelled text-led card rather than a misleading image.

## 6. Product copy and technical precision

Write for the user's next action. Use short sentences, meaningful headings, active verbs and concrete instructions.

Use technical terms accurately:
- JSON syntax validation is not JSON Schema validation.
- A browser-side simulation is not a backend, API or production integration.
- A form success state is not a delivered email or stored enquiry.
- A booking request is not a confirmed booking.
- Sample pricing is not a live commercial offer.
- Automated browser verification is not human visual review or real-user validation.
- A public source repository is not a commercial redistribution licence.

Every tutorial should specify prerequisites, exact steps, expected result, common failure and recovery path. Avoid jargon without context, but do not replace precise terms with vague language.

## 7. Evidence model

Keep these states distinct:
- Concept: specification and illustrative layout only.
- Built: runnable implementation exists.
- Automated verified: named tests passed on an exact commit.
- Human reviewed: design, usability and copy reviewed by a person.
- Real-user validated: observed external users completed a defined task.
- Production verified: deployed URL and live route behaviour checked.

Every published claim should have an owner, source, date, scope and reproducible evidence. Do not infer human approval from green CI.

## 8. Release workflow

One feature batch should contain:
- Implementation and content.
- Automated tests and browser acceptance.
- Desktop/mobile screenshot capture.
- Documentation and decision updates.
- Build, route and package checks.

Then create one PR and run one full exact-head CI. Use PR-scoped cancellation for superseded heads; do not poll cancelled runs. Fix all demonstrated failures in one consolidated follow-up commit. Keep full quality gates; optimise by caching dependencies/browser binaries and avoiding duplicate post-merge suites only after branch protection is verified.

Release only when:
- CI is green on the exact PR head.
- ZIP extraction and SHA-256 verification pass.
- Registry installation is tested in a clean project.
- All referenced assets exist and load.
- Licence and known limitations are clear.
- Production deployment is verified before claiming it.

## 9. Commercial readiness

Do not charge for prompt text alone. Paid value should reduce meaningful build time or delivery risk: complete source, tested packages, updates, rights, reliable install and support.

Before taking payment:
- Publish a plain-language licence matrix.
- Verify seller jurisdiction, payouts, tax and payment provider.
- Use hosted checkout and signed/idempotent webhooks.
- Implement refunds, revocation and download controls.
- Test the complete payment lifecycle.
- Treat interviews as optional research, not a development or release prerequisite. Do not claim demand from internal QA; require rights approval and measured voluntary transactions before claiming commercial validation.

## 10. Operating metrics

Measure task completion and product value, not vanity:
- Search-to-detail rate.
- Demo opens and meaningful interaction.
- Prompt copy and brief export.
- Verified source download and successful install (only when measured).
- Checkout start, purchase, refund and renewal.
- Support minutes and package maintenance cost.

Never count internal QA as customer activity. Publish no traffic or revenue number without source, date range, denominator and collection method.

## Definition of done

A visitor can understand the offer quickly, inspect a real demo, identify what is included, understand technical and legal boundaries, and take a working next step on desktop and mobile. The team can reproduce the package from a versioned source and prove the published claims.

## Real preview rule — 2026-12-04

Every runnable catalogue entry must have one of two honest preview treatments:
- A real browser-captured screenshot with source run, commit, viewport and file provenance; or
- A live iframe of the actual runnable package when meaningful interaction is more persuasive than a static image.

CSS-only miniatures may be used for concept briefs only when they are explicitly labelled as concept art. They must not stand in for the preview of a runnable product. For live embeds, test the actual package heading and route, lazy-load homepage frames, preserve a clear full-demo link, and verify the package's own mobile/keyboard/browser acceptance independently.

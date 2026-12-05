## Current baseline — 2026-12-05 (authoritative for this PR)

- Catalogue: **15 entries = 11 runnable packages + 4 concept briefs**. The latest category is Mobile App / PWA through `fieldnote-pwa`.
- Discovery: seven grounded buyer facets remain intact; PWA tags cover mobile apps, offline work, field teams, installability, local storage and Service Worker foundations.
- Comparison: 18 catalogue/manifest-backed buyer dimensions; Fieldnote is the 11th comparable package.
- Distribution: Package Manifest Schema v1.0.0, exact Git-blob source inventory, ZIP + SHA-256, Registry and shared Agent Skill. Fieldnote source contains 16 files.
- CI: the existing single verify job runs the targeted PWA Chromium suite and a clean Registry consumer installation; independent Preview smoke remains separate. Exact-head validation is pending.
- Rights: all 11 packages remain All Rights Reserved; publisher attestation is pending; external/commercial/client-use and redistribution rights are not granted.
- PR #69 remains open and unmerged. Production remains on PR #67. No production merge or public release is authorised by this batch.

# Competitive gap and execution plan — Blueprint Atlas

Updated: 2026-12-03  
Scope: Blueprint Atlas only. Competitor observations are dated snapshots, not permanent facts.

## 1. What the market leaders actually sell

### VibeFather — discovery plus ready-to-use build assets

Official pages reviewed:
- https://vibefather.ai/
- https://vibefather.ai/templates
- https://vibefather.ai/pricing

The current page snapshots expose several distinct counters: homepage live websites, template-directory entries, source projects and Pro prompts. They are not interchangeable metrics. The homepage emphasises live demos, exact prompts, broad AI-agent compatibility and a searchable library. The directory uses task/type, use-case, role, style and effect taxonomies, with Featured/Popular/Latest discovery and real demo cards. Pricing combines free personal-use discovery with paid source access, commercial/client-work permissions and agent/API access; the pricing page also offers a lifetime option.

What creates the value:
1. Visual proof before commitment: visitors can inspect a live website rather than judge a thumbnail alone.
2. Searchable taxonomy: the visitor can start from what they are building, the intended user or the desired interaction.
3. Reusable build context: prompt, DESIGN.md, stack and implementation notes travel with the demo.
4. Delivery convenience: source ZIPs and agent integrations reduce repeated prompting and setup.
5. Rights clarity: personal/non-commercial and commercial/client-work permissions are differentiated.

Do not treat the competitor's changing counts or prices as Atlas targets. The pages can expose inconsistent counters at different routes and crawl times; always label the exact metric and snapshot date.

### Framer Marketplace — product merchandising and licence clarity

Official references:
- https://www.framer.com/marketplace/templates/
- https://www.framer.com/marketplace/templates/stackloom/
- https://www.framer.com/legal/community-terms

The reusable pattern is a strong preview/remix action, concise outcome description, feature list, setup steps, creator attribution, support context, related products and a clearly bounded licence. The reviewed paid-template example uses a single-project commercial permission with explicit restrictions against reuse across multiple projects, resale and redistribution.

Lesson for Atlas: a detail page must answer not only “what does it look like?” but “what do I receive, how do I start, what can I do with it, what is excluded, and who maintains/supports it?”

### Relume — connected workflow, not a static asset

Official reference:
- https://www.relume.ai/pricing

Relume's value is a linked process: brief → sitemap → wireframe → design/style guide → collaboration/export/hosting. Recurring pricing is supported by recurring generation capacity, collaboration and hosting rather than by a one-off static ZIP alone.

Lesson for Atlas: recurring plans should wait until Atlas provides recurring value such as maintained updates, generation, collaboration, hosting or operational services. A small library of static source packages does not yet justify subscription complexity.

## 2. Atlas baseline and honest gap

Current Atlas baseline:
- 12 catalogue entries: 8 runnable packages and 4 concept briefs.
- Eight runnable packages have live demos, dedicated detail routes, manifests, package documentation and dedicated Chromium acceptance.
- Homepage has relevance search, sorting, Type / Use case / Audience / Style / Interaction facets, evidence filtering, four real browser-captured first-screen previews, a local brief builder and Agent Skill onboarding.
- Detail pages expose demo, outcome, audience, stack/runtime, package contents, prompt, quick start, evidence, limitations and rights.
- Agent Skill is shipped. MCP and standalone CLI are not.
- ZIP/SHA-256 and Registry install are automated prototypes; no public Release assets or download CTA exist.

Gap summary:
| Area | Atlas today | Competitive gap / next improvement |
|---|---|---|
| First impression | Outcome-led technical hero and four real previews | Show the breadth of all eight runnable kits deeper in the first scroll; keep visual hierarchy calm |
| Discovery | Five useful facet groups and best-match search | Expand only when taxonomy is backed by real catalogue coverage; consider explicit Effect and Build-tool facets later |
| Visual proof | Eight demos; four featured captures | Ensure every runnable package has a current, legible capture and a fast path to its live demo |
| Product detail | Demo, prompt, docs, runtime, rights, evidence | Standardise buyer-oriented scan order and task-specific setup/troubleshooting across all eight |
| Package quality | Eight dedicated Chromium suites | Continue testing extracted ZIP artefacts, not only repository source; add accessibility/performance checks where repeatable |
| Agent workflow | Agent Skill shipped | MCP is a later read-only adapter after API and rights boundaries stabilise |
| Distribution | ZIP/checksum/Registry CI prototypes | Immutable public Release remains gated by rights and provenance |
| Monetisation | Competitor research and draft licence tiers | No checkout until one-off demand, exact permissions and fulfilment are validated |

## 3. Product principles to keep

- Build a working product, not a decorative gallery.
- Every runnable card must open the actual demo and its dedicated detail page.
- Concepts must remain explicitly labelled and must never imply a runnable implementation.
- Use the same canonical package manifest for catalogue, ZIP, Registry and agent integrations.
- Distinguish automated verification, human review, production deployment and real-user validation.
- Explain frontend simulation versus server-backed behaviour precisely: local cart is not an order; local form preview is not message delivery; sample slots are not confirmed bookings; sample data is not a live dashboard.
- Keep each package's own art direction. Shared design tokens should support navigation, typography and accessibility—not flatten all products into one template.
- Never copy competitor source, prompts, images, trademarks, protected copy or exact compositions.

## 4. Next execution order

### Slice A — provenance and release readiness
- Inventory original code, fonts, icons, images, illustrations, dependencies and generated assets in all eight packages.
- Record source URLs, licence identifiers, notices, modifications and redistribution obligations.
- Flag anything whose origin or licence cannot be established; replace it with original or permissively licensed material before a public source release.
- Keep All Rights Reserved and the no-download gate until owner approval and qualified legal review are complete.

### Slice B — eight-package detail-page quality
For every runnable package, ensure the page follows this scan order:
1. Outcome and intended buyer.
2. Live demo with a clear open-in-new-tab fallback.
3. What the package includes.
4. Core capabilities and the task the visitor can complete.
5. Runtime, prerequisites and exact start command.
6. Guided first-use steps.
7. Technical boundaries and what is not implemented.
8. Automated evidence and test scope.
9. Troubleshooting and customisation points.
10. Rights and next action.

Copy rules:
- Lead with a user outcome, not vague adjectives.
- Use precise terms such as client-side state, server-side validation, hosted checkout, signed webhook, idempotency, availability conflict and persistence only where technically accurate.
- Keep the first instruction short; put deeper details under clearly named sections.
- Never call a local-only preview a submission, booking, payment or production integration.

### Slice C — homepage portfolio proof
- Keep the first viewport focused on one clear promise, one primary browse action and one live-demo action.
- Feature real captures from the portfolio, not CSS-only pseudo screenshots.
- Add a well-spaced portfolio strip or category grouping below the hero to surface all eight runnable packages.
- Label each card by buyer task/category; do not add fake ratings, user counts or popularity labels.
- Test desktop, tablet and mobile widths, keyboard navigation, reduced motion, contrast and horizontal overflow.

### Slice D — next runnable package
- Select from a documented buyer-task gap and competitor evidence.
- Prefer one distinctive, high-quality vertical slice over many thin concepts. Interactive explainer / visual experience is a candidate because it expands Atlas beyond conventional marketing sites, but proceed only with an original, performant and fully testable build.
- Ship demo, source, prompt, design system, README, manifest, rights note, tests, catalogue/detail integration, Registry integration and real browser screenshots together.
- Require a dedicated Chromium suite and test the package after ZIP extraction.

### Slice E — distribution and commercial validation
- Resolve authorship/provenance and owner-approved licence first.
- Publish immutable versioned ZIP + checksum only when the licence is explicit and package tests pass.
- Keep demos and useful discovery available without an account.
- Test one named package and one single-project licence before accounts/subscriptions.
- Keep client delivery and agency permissions distinct.
- Defer lifetime access until update cadence and long-term support costs are understood.
- Defer MCP/CLI until there is stable package API demand and a rights-safe retrieval contract.

## 5. Acceptance and release gates

A slice is complete only when:
- The actual user task works in the browser.
- Desktop/mobile layouts remain readable and keyboard-operable.
- Loading, empty, invalid, success and error states are explicit where applicable.
- Copy and technical claims match the implementation.
- Unit/HTTP/browser checks pass on the exact candidate SHA.
- Screenshots come from the real running package.
- Documentation, progress and continuity are updated in the same batch.
- Production is called updated only after deployed SHA and online smoke agree.

Automated tests do not replace human visual judgment or real-user evidence. A green CI run is necessary engineering evidence, not proof of demand or revenue.

## 6. Source-of-truth documents

- [Continuity](CONTINUITY-NEXT.md)
- [Roadmap](ROADMAP.md)
- [Delivery efficiency](DELIVERY-EFFICIENCY.md)
- [Product quality playbook](PRODUCT-QUALITY-PLAYBOOK.md)
- [Detail page system](DETAIL-PAGE-SYSTEM.md)
- [Competitive research](COMPETITIVE-RESEARCH.md)
- [Competitor licensing and monetization benchmark](COMPETITOR-LICENSING-AND-MONETIZATION-2026-12-03.md)
- [Licensing matrix](LICENSING-MATRIX.md)
- [Package manifest schema](../schemas/package-manifest.schema.v1.json)


## 7. Atlas structured build-pack workflow

The browser-local brief builder now produces five linked artifacts: project brief, sitemap/page plan, design-system direction, agent implementation prompt and QA/release checklist. This adopts the useful sequence visible in Relume—clarify the brief, structure the site, define the visual system, then hand off implementation—without claiming to reproduce Relume's AI generation or hosted publishing.

The Atlas distinction is deterministic and inspectable: the user can review every output, edit the source text, copy one artifact or export the entire pack as Markdown. No account, AI call, network request or backend is required. The page map is a starting template, not an assertion that every project needs the same pages.

Acceptance is tied to real behaviour: Node tests cover artifact generation and fallbacks; browser tests switch all five artifacts, preserve user edits, verify their contents, exercise copy-one/copy-all and inspect the downloaded Markdown file. PR #33 is merged with full exact-head CI green; production deployment remains separately unverified. Keep this workflow honest and local-first until actual demand justifies a hosted collaborative or AI-assisted workflow.


## 2026-12-03 — Homepage discovery execution result

PR #35 is merged at `4479699b63dc812c311dbe08add862adbc531009`. The homepage now pairs four real browser-captured hero previews with four direct, outcome-led routes to Commerce, Operations, Booking and Portfolio. This closes the previous gap where half of the runnable portfolio was discoverable only after navigating the full catalogue controls.

Exact-head PR CI Run `47089095418`, post-merge main CI Run `47101362567` and production online acceptance Run `47101362525` passed. This is engineering and deployment evidence, not popularity or conversion evidence.

Next visual-proof gap: the four newly surfaced kits need clean initial-state screenshots suitable for merchandising. Existing CI screenshots for some packages are captured after test interactions (for example, an open cart, settings route or export toast); do not repurpose those as first-screen product previews. Update capture timing so screenshots are taken before state mutation, then review desktop/mobile crops before publishing them.


## 2026-12-03 — Clean preview evidence captured

PR #36 fixed a quality gap in our visual evidence pipeline. The four newer runnable packages now produce clean first-use desktop and mobile captures before browser tests open drawers, switch routes, submit forms or display toasts. Exact-head CI Run `47102743691` passed; artifact `15716516484` contains the eight new captures.

The next step is to promote the four desktop captures into optimized, versioned homepage preview assets. Do not use post-interaction screenshots as merchandising; preserve them as behavioural test evidence instead.

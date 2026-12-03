# Competitor-led product and design playbook

Updated: 2026-12-03  
Scope: Blueprint Atlas only. Reusable method for future blueprint-library products.

## Product promise

Blueprint Atlas helps a builder move from a website idea to an implementation-ready starting point: discover a pattern, inspect a real example, adapt a concise brief, then build and verify it. Do not imply a blueprint is production-proven merely because it is visually complete or passes automated checks.

## Benchmark observations

### VibeFather — discovery and proof

Reference: https://vibefather.ai/

Observed product patterns:
- Search is immediately visible and phrased around the user's task.
- Browse paths are organized around site type, use case, audience, style and interaction—not only internal product taxonomy.
- Cards pair a visual preview with a short outcome-oriented description, tool/model context and useful tags.
- Live examples are inspectable before a user commits to a prompt or download.
- Agent workflows are explained with a concrete command and an example of what happens next.
- Pricing and commercial-use boundaries are stated plainly.

Adopt the interaction patterns, not its copy, branding, assets or exact layout. Blueprint Atlas must differentiate through implementation detail, evidence transparency and maintainable handoff.

### Framer Marketplace — visual browsing and commercial clarity

Reference: https://www.framer.com/marketplace/templates/

Observed patterns:
- Strong visual previews support rapid scanning.
- High-level categories map to familiar buyer intents (software, agency, commerce, services, publishing, etc.).
- Trending, recent and price filters make a large catalogue navigable.
- Price and creator context are visible on the item card.

Blueprint Atlas should gradually add stronger preview assets and useful sorting, but must not display popularity or sales claims without measured data.

### Relume — brief-to-structure workflow

References:
- https://www.relume.ai/resources/docs/how-to-create-and-edit-wireframes-in-the-relume-site-builder
- https://www.relume.ai/resources/docs/how-to-style-all-pages-using-the-design-view
- https://www.relume.ai/resources/publish/docs

Observed patterns:
- Work begins with a brief that defines overview, goals, audience and requirements.
- Sitemap, wireframe and design are distinct steps that remain connected.
- Global sections and style guides preserve consistency without preventing page-level variation.
- Users can inspect and override decisions before publishing.

Blueprint Atlas should make the chain from business goal → page structure → visual direction → component behavior → acceptance criteria explicit.

## Blueprint Atlas design direction

Audience: AI-assisted builders, indie founders, developers, designers and small agencies.

Visual principles:
1. Technical confidence without a cold enterprise-dashboard feel.
2. Strong hierarchy, generous spacing and concise labels.
3. Deep navy, blue-violet and cyan accents for product/engineering context; use light surfaces for reading and forms.
4. Real browser captures for runnable kits; clearly label concept artwork.
5. Cards should explain audience, outcome and evidence before secondary metadata.
6. Each blueprint can have its own visual language. Shared tokens, spacing, navigation and interaction patterns provide coherence—not identical layouts.
7. Motion is subtle, purposeful and respects reduced-motion preferences.
8. Mobile search, filters, preview and primary action remain usable without horizontal scrolling.

## UX writing standard

- Lead with the user's job, not internal product language.
- Use one idea per sentence and active voice.
- Prefer specific verbs: browse, inspect, copy, adapt, run, verify.
- Explain specialist terms when they first matter; do not replace precise terminology with vague marketing language.
- Distinguish concept, built, automated-verified, human-reviewed and real-user evidence.
- Never label automated checks as human approval, production readiness or market validation.
- State limitations beside the feature they constrain.
- Keep card descriptions short; put detailed implementation steps on the blueprint detail page.
- Every instruction should tell the reader what to do, what to expect and how to know it worked.

## Reusable discovery-to-release method

1. **Benchmark**: inspect 3–5 commercial products. Record navigation, first-screen hierarchy, discovery model, detail page, demo, onboarding, pricing, trust and mobile behavior.
2. **User job map**: define audience, trigger, desired outcome, decision criteria, objections and next action.
3. **Information architecture**: map homepage → discovery → detail → demo/source → onboarding → commercial boundary.
4. **Visual system**: define type scale, spacing, color roles, surface levels, borders, radii, focus states, motion and responsive rules.
5. **Prototype the critical path**: implement search, filter, card, detail, demo and primary action before decorative sections.
6. **Content pass**: write concise labels, outcome-led descriptions, precise technical terms and adjacent limitations.
7. **Automated acceptance**: syntax, unit tests, generated output, route smoke, accessibility semantics, desktop/mobile browser flows, keyboard/focus and console errors.
8. **Release**: deploy only after code checks and preview/deployment checks pass; run a single post-deploy HTTP smoke tied to the exact source commit.
9. **Learn**: record observed friction, failures, actual user evidence and changes. Do not invent demand, engagement or revenue.

## CI efficiency policy

- One coherent feature batch should produce one PR update and one full CI run.
- Use branch concurrency with cancel-in-progress so superseded commits do not queue full validations.
- Keep fast deterministic checks in one required CI job; cache npm, Playwright and browser binaries.
- Run browser suites after build artifacts are generated; avoid rebuilding the same artifacts in separate jobs.
- Keep production HTTP smoke separate from PR CI because it depends on a deployed artifact.
- Do not poll workflows repeatedly. Read the completed run once, inspect only failed job logs, fix the root cause, then run the full gate once.
- Add a workflow only when it verifies a distinct boundary (code, preview deployment, production HTTP); avoid multiple overlapping workflows on every tiny change.

## Current product evidence boundary (2026-12-03)

- 12 catalogue entries: 8 concept specifications and 4 runnable kits.
- The four runnable kits have automated Chromium acceptance suites.
- Human review and real-user validation are not yet established by those automated checks.
- Commercial licensing is not granted; the repository is marked All Rights Reserved. Do not enable commercial downloads or claim commercial-use permission until provenance and rights review is complete.
- Pricing remains a hypothesis; no payment flow or buyer evidence is established.

## Next roadmap

### P0 — release reliability
- Resolve the Cloudflare Workers Builds failure.
- Confirm the Worker serves generated `dist/` output.
- Pass the 31-route online smoke with exact build SHA.

### P1 — first-screen and discovery quality
- Finish the technical visual refresh on the homepage and blueprint cards.
- Improve mobile filter ergonomics and keyboard search.
- Replace remaining concept placeholders with useful, clearly labeled preview assets.

### P2 — blueprint detail usefulness
- Make the primary action, preview, intended audience, conversion path and stack immediately scannable.
- Use the same technical visual tokens as the homepage while keeping the detail page focused on reading, preview and implementation.
- Present setup, implementation sequence, acceptance criteria and known limitations in a consistent structure.
- Add copy/download affordances only where rights permit.

### P3 — product differentiation
- Expand runnable kits only when they add a distinct user job.
- Add agent integrations only with working end-to-end examples.
- Validate commercial licensing, packaging and buyer demand before activating paid distribution.


## Detailed competitor benchmark

The dated, source-linked comparison is maintained in `docs/COMPETITOR-BENCHMARK-2026-12-03.md`. It records VibeFather's task-led taxonomy, exact prompt + live demo + DESIGN.md handoff, Skill/MCP/CLI distribution and rights-based Free/Pro/Lifetime model; Framer's visual marketplace navigation; and Relume's brief → sitemap → wireframe → design workflow. It also records observed counter/pricing discrepancies so public marketing snapshots are not treated as audited facts.

Blueprint Atlas's differentiation remains evidence transparency and maintainable implementation handoff. The current 12-entry catalogue and four automated-verified kits must not be compared to a much larger competitor library as if they were equivalent units.


## 2026-12-03 — Additional benchmark findings

- VibeFather's public integration repository exposes a concrete tool contract (search, detail, prompt, design-system, tags and gated source retrieval) and separate Skill/MCP/CLI workflows. Atlas should implement a narrow, read-only MCP catalogue surface before any package installer.
- A CLI installer must verify package ID, semantic version, source provenance and an explicit rights grant before writing source into a user's project.
- E-commerce storefront and e-commerce admin are separate jobs; do not combine them into one generic "commerce" kit.
- SaaSFrame's distinction between marketing pages, product screens, patterns and flows is useful for Atlas taxonomy and detail-page information architecture.
- VibeFather's documented QA method adds prompt-to-demo reproducibility, asset/font/dependency licence inventory, external-request checks and human visual review to automated desktop/mobile checks.
- Current source links are recorded in docs/COMPETITOR-BENCHMARK-2026-12-03.md.


## Live benchmark refresh — 2026-12-03

Reviewed the live public homepages, not only earlier notes:

- **VibeFather** leads with a direct promise ("Copy the prompt. Get the website."), a large searchable catalogue, visible Popular/Latest choices and its new Agent Templates category, familiar site-type categories, visual cards, short outcome descriptions, style tags and a visible free/pro distinction. Its page currently states 740 live websites; Atlas must not imitate that scale claim or imply a comparable catalogue. The useful lesson is that a visitor can understand the job and start browsing immediately.
- **Framer Marketplace** groups templates by buyer-recognisable industries and jobs, then exposes Trending/Best/Recent, price, creator and preview information. Its visual catalogue makes comparison feel familiar. Atlas should keep evidence level and package completeness more prominent than popularity or creator claims it cannot substantiate.
- **Relume** starts with an old site, document or notes, shows an example, and explains connected publish/export paths. The useful lesson is a concrete input → structured output → next-step story, rather than a list of abstract capabilities.

Official references:
- https://vibefather.ai/
- https://www.framer.com/marketplace/templates/
- https://www.relume.ai/

## Homepage first-screen decision

The homepage is the product's primary acquisition surface. The first screen must answer, in order: what Atlas is, who it helps, what can be inspected now, and what to click next.

The first-screen refresh adopts:
1. A dark technical navy canvas with restrained blue/cyan light, high-contrast typography and a matching navigation/proof strip. The catalogue and reading surfaces remain light for scanning and long-form comprehension.
2. An outcome-led headline: **Build a better website. Start with a real blueprint.**
3. A concise value statement: inspect original patterns and working demos, review source, then hand an actionable brief and release checks to a coding agent.
4. Two explicit actions: browse the catalogue or open a live demo immediately.
5. Four real Chromium-rendered package previews remain linked to their matching runnable detail pages. The sprite is a transport asset containing captures, not decorative placeholder art; provenance is documented in assets/previews/README.md.
6. Counts and evidence labels remain truthful: 12 catalogue entries, 8 runnable packages, 4 concepts. Automated Chromium checks are not human review, market proof or production readiness.

Acceptance for this slice:
- Desktop and mobile first-screen hierarchy is readable without horizontal overflow.
- Hero heading, navigation, CTA and proof strip retain accessible contrast and semantic names.
- The primary action opens the catalogue; the secondary action opens a real runnable demo.
- Existing search, filters, catalogue cards, detail routes, brief builder and all package acceptance suites remain unchanged.
- CI validates the exact proposed source before merge; production is only marked updated after its deployed SHA and smoke checks match.

Do not copy competitor code, protected copy, imagery, prompts or exact compositions. Keep each blueprint's individual art direction; use shared tokens only where they improve navigation, readability and interaction consistency.


## Commercial detail-page and licensing benchmark — 2026-12-03

A mature product detail page should connect preview → outcome/features → setup → licence → creator/support → related products. The Framer Marketplace example demonstrates this structure and a one-project commercial licence with explicit no-resale/no-redistribution terms. VibeFather demonstrates a free preview layer plus paid source, client-work rights and agent/API access. Relume demonstrates that recurring pricing should map to recurring workflow value (AI generation, collaboration and hosting), not merely a static ZIP.

Atlas already exposes live demos, source, prompts, quick starts, evidence, limitations and rights. The mobile action bar now keeps Open demo and Quick start reachable while scrolling. Do not add a download or payment CTA until the exact rights and package provenance are approved.

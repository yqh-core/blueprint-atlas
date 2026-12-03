# Blueprint Atlas competitor benchmark — 2026-12-03

Scope: Blueprint Atlas only. This is a dated public-site snapshot, not a claim about private analytics or verified revenue.

## Executive read

VibeFather is the closest direct benchmark: it sells a workflow that connects discovery, a real demo, the exact prompt, a design-system file, source code and commercial-use rights. Its competitive advantage is not just a large catalogue; it reduces uncertainty before and during implementation and supports agents where builders already work.

Framer Marketplace is a strong reference for visual discovery and catalogue navigation. Relume is a strong reference for converting a brief into a structured site and keeping sitemap, wireframe and design decisions connected.

Blueprint Atlas should not clone any competitor's brand, copy, code, imagery or exact layouts. It should compete through unusually clear implementation guidance, reliable runnable kits, honest evidence, useful agent handoff and a transparent rights boundary.

## 1. VibeFather — direct benchmark

References:
- Homepage: https://vibefather.ai/
- Catalogue: https://vibefather.ai/templates
- Pricing: https://vibefather.ai/pricing

### Discovery and catalogue

Observed on the homepage/catalogue:
- Search is prominent and phrased in the user's language (examples include dark SaaS, portfolio and 3D).
- Browse dimensions include **Type**, **Use case**, **Role**, **Style** and **Effect**.
- Common tags include Landing Page, E-commerce, Interactive Explainer, Browser Game, Dashboard, SaaS, Lead Generation, Bookings, Small Businesses, Creators, Developers, Minimal, Editorial, Dark, Playful, Micro-interactions, Scroll Animation and 3D/WebGL.
- Featured / Popular / Latest provide alternate ways into the library.
- Cards combine a visual example, outcome-oriented description, AI model attribution and relevant tags; Pro and Popular states are visible.

The homepage states “740 live websites”; the catalogue currently reports “346 templates”. These are different displayed counters and should not be treated as the same unit or used as a direct comparison without understanding the underlying definitions.

### Detail page and implementation handoff

The product promise is explicit: every template has a live demo and the exact prompt that built it. The site also surfaces:
- Live interactive demo
- Prompt and implementation instructions
- Stack and AI model/tool attribution
- `prompt.md`, `DESIGN.md`, `README.md` and licence/source package
- Source ZIP for eligible plans
- Agent-ready discovery and installation

This is a useful model because a user can inspect the intended output, understand the design system, then hand precise instructions to a coding agent rather than starting from a vague idea.

### Agent distribution

VibeFather describes three integration surfaces:
- Agent Skill for discovery and handoff
- MCP for agent-side catalogue search
- CLI for copying a template's prompt and design files into a project

Its homepage describes compatibility with a broad set of coding tools. The strategic lesson is to meet builders in their existing workflow; integrations should be judged by whether they complete a useful task, not by the number of protocols advertised.

### Monetization and rights

The observed offer separates:
- Free browsing, demos and selected prompts for personal/non-commercial use
- Paid access to Pro prompts, source projects and commercial/client-work rights
- A lifetime purchase option

The pricing page snapshot lists Free at $0, Pro at $8.25/month when billed yearly ($99/year), and Lifetime at a $199 founding price. The homepage snapshot separately advertises $5.75/month on a yearly plan. Because the public pages show different prices, these values are reference observations only; verify the live checkout and plan terms before using them in a financial model.

**Takeaway:** the paid value is not simply “more templates”; it is reduced build effort, complete source, reusable design instructions and clear commercial permission.

## 2. Framer Marketplace — visual catalogue benchmark

Reference: https://www.framer.com/marketplace/templates/

Observed patterns:
- Large, visually led catalogue with strong preview images.
- Familiar categories for software, agency, ecommerce, services, health, publishing, real estate, hospitality and events.
- Trending / Best / Recent sorting.
- Price and style filters.
- Creator attribution and visible price/free status on each item.

**Takeaway:** visual preview quality and scan-friendly metadata make a catalogue feel like a real marketplace. Blueprint Atlas should improve preview fidelity and comparison, but never invent popularity, ratings, creator reputation or sales volume.

## 3. Relume — brief-to-design workflow benchmark

References:
- Wireframes: https://www.relume.ai/resources/docs/how-to-create-and-edit-wireframes-in-the-relume-site-builder
- Design view: https://www.relume.ai/resources/docs/how-to-style-all-pages-using-the-design-view
- Publish docs: https://www.relume.ai/resources/publish/docs

Observed patterns:
- A project brief defines overview, goals, audience and requirements.
- The workflow is split into connected stages: Brief → Sitemap → Wireframe → Design → Publish.
- Global sections and style guides help preserve consistency across pages.
- Users can edit page-level prompts and override generated decisions.
- Responsive and publishing concerns are part of the workflow, not afterthoughts.

**Takeaway:** Blueprint Atlas should make the chain from user goal to page structure, design system, implementation and acceptance criteria explicit.

## 4. Current Blueprint Atlas position

As of the current repository baseline:
- 12 catalogue entries: 8 runnable packages and 4 concept briefs.
- All 8 runnable packages have dedicated Chromium acceptance suites; 4 featured packages have real browser-capture previews on the homepage.
- The initial homepage refresh is on main at 8c8b3f0; the stronger first-screen v2 (outcome-led headline, dark technical header/hero and direct live-demo action) is pending PR #28 CI and deployment acceptance.
- Search, grouped facets, evidence filters, detail routes, live demos and the local brief builder exist; concepts remain visibly distinct from runnable packages.
- One Agent Skill is available. MCP and CLI workflows are not yet shipped.
- Commercial rights are not granted; the repository's current licence is All Rights Reserved. No paid download or commercial-use promise should be activated before provenance and rights review.
- Human design review, real-user validation, buyer intent and revenue are not established by automated tests.

### Gap matrix

| Capability | VibeFather | Framer / Relume reference | Blueprint Atlas now | Priority |
|---|---|---|---|---|
| Task-led search and filters | Deep taxonomy | Category / price / style | Search and facets | Improve taxonomy and mobile filter UX |
| Visual catalogue | Large live-demo library | Strong visual previews | 12 entries, 8 runnable packages, 4 featured real previews | Improve preview coverage and compare metadata |
| Detail handoff | Demo + exact prompt + DESIGN.md + source | Template detail / structured brief | Prompt, stack, page map, rights and evidence | Improve clarity and click-through |
| Runnable evidence | Live examples and build review | Published template examples | 8 Chromium-verified packages | Keep evidence tied to exact package revision |
| Model/tool provenance | Visible model/tool labels | Creator attribution | Not consistently captured | Add only when verifiable |
| Agent integration | Skill + MCP + CLI | Relume/Figma/Webflow workflow | Agent Skill | MCP, then CLI, after use cases |
| Commercial rights | Free non-commercial / paid commercial | Marketplace price/creator terms | All Rights Reserved; no grant | Legal/provenance gate first |
| Buyer evidence | Public plan and checkout | Marketplace price signals | No buyer/revenue evidence | Validate willingness to pay before launch |

## 5. Blueprint Atlas execution plan

### P0 — production reliability (completed for current release)

- Deploy the generated `dist/` directory through an explicit Worker entrypoint and `ASSETS` binding.
- Stamp the deployed artifact with the source commit.
- Run one exact-commit production smoke covering routes, canonical URLs, sitemap, robots and frame policy.
- Keep CI and production HTTP acceptance separate.

### P1 — first-screen and discovery quality (first implementation batch shipped)

- Technical visual refresh on homepage and detail pages.
- Clearer builder-first hero copy and stronger preview hierarchy.
- Search and faceted discovery presented in task-oriented groups.
- Responsive desktop/mobile browser evidence.

Next refinement:
- Make card titles and preview areas obvious navigation targets.
- Improve search keyboard affordances and filter reset feedback.
- Add richer, accurate preview assets for concepts without implying they are runnable.

### P2 — make every detail page implementation-ready

- Present audience, outcome, stack, demo and evidence in the first viewport.
- Keep quick start, implementation sequence, prompt, package contents and known limits easy to scan.
- Keep concept artwork, runnable demos and automated verification visibly distinct.
- Add model/tool provenance only when the exact build process is recorded.

### P3 — expand the runnable library by user job

Prioritize categories where a builder has a clear job and a working example materially reduces effort:
- SaaS / dashboard starter
- Ecommerce or product configurator
- Booking / service workflow
- Portfolio / creator site

Each new kit must include a working demo, exact build brief, design-system notes, README, manifest, rights record, responsive behavior and automated browser acceptance. Do not expand the catalogue just to increase its count.

### P4 — useful agent integrations

- Extend the current Skill with a reliable inspect → compare → select → handoff flow.
- Add MCP only when search and detail retrieval can be completed end-to-end.
- Add CLI only when it can install a selected package with version, provenance and licence checks.
- Test integrations in clean consumer projects.

### P5 — commerce and licensing

- Resolve ownership and third-party asset provenance for every paid item.
- Define explicit personal, commercial and client-work permissions.
- Validate buyer intent and pricing before building accounts, billing and entitlements.
- Keep free discovery useful; never gate information that users need to evaluate fit and rights.

## 6. Release and workflow discipline

- Batch a coherent product change into one commit/PR update.
- Run the full deterministic CI gate once per meaningful batch; cancel superseded runs.
- Cache npm and browser tooling.
- Keep the production smoke path-aware: wait for an exact new deployment only when production build inputs changed; otherwise test the currently deployed build.
- Inspect failed logs once, fix the root cause, and rerun the full gate.
- Record the exact source commit, workflow run, route count and unresolved limits in this repository.


## Fresh VibeFather interoperability and product benchmark — 2026-12-03

First-party references checked:
- Integration repository: https://github.com/liyupi/vibefather
- Live catalogue: https://vibefather.ai/templates
- E-commerce admin example: https://vibefather.ai/templates/e-commerce-admin-dashboard
- Production method: https://vibefather.ai/how-we-make-templates

### Agent workflow, not just a gallery

The integration repository documents search_templates, get_template, get_prompt, get_design_md, list_tags and authenticated get_source tools, plus build_website and apply_design workflows. Its CLI command is npx vibefather add <slug>; its remote MCP endpoint uses Streamable HTTP. Skill, MCP and CLI are separate entry points into the same catalogue.

The public catalogue currently reports 346 templates while the homepage reports 740 live websites. These are different displayed counters and must not be compared as the same unit or used as a direct Atlas comparison.

### Product design implications

- E-commerce admin is distinct from a storefront. Admin needs KPI definitions, revenue trends, order filtering, product editing and inventory exceptions. A storefront needs collection discovery, product detail, variant selection, cart state, delivery/returns and a secure checkout handoff.
- SaaSFrame explicitly separates marketing pages from in-product screens and reusable patterns such as onboarding checklists, pricing toggles and command palettes.
- Cruip offers stack variants and design/source handoff. Learn from the completeness of the delivery contract, not its visual identity.

### Rights and provenance

VibeFather's integration repository is MIT-licensed, but its template prompts/design files are separately licensed: free content uses CC BY-NC 4.0, while commercial source and use require Pro. Integration-code licensing does not license the underlying templates. Atlas's All Rights Reserved status remains controlling even if Atlas later publishes an open MCP/CLI connector.

VibeFather's production-method page describes original briefs, attribution, prompt-to-demo reproducibility, desktop/mobile checks, console/network and dependency/font licence checks, and human visual review before release. Atlas should adopt the quality method, not competitor creative assets or protected expression.

Additional sources:
- https://www.saasframe.io/docs/getting-started
- https://cruip.com/docs/
- https://cruip.com/faq/


## 6. Baseline correction — 2026-12-03

The historical snapshot above has been reconciled with the current main branch after PR #26 and the initial homepage refresh:
- Catalogue: 12 records = 8 runnable packages + 4 concept briefs (not 8 concepts + 4 runnable kits).
- All 8 runnable packages have dedicated Chromium acceptance; only 4 featured packages are represented in the homepage's current real browser-capture preview board.
- The initial homepage refresh is merged at main SHA 8c8b3f0. PR #28 is the follow-up first-screen refinement and is not accepted until exact-head CI, merge and production online acceptance pass.
- The latest official VibeFather homepage observation on 2026-12-03 states 740 live websites and shows a searchable catalogue, Featured/Popular/Latest, task categories, and an Agent Templates entry. Treat counts as dated competitor observations, never as Atlas targets.
- Framer Marketplace currently exposes buyer-recognisable industry categories, Agent Templates, Trending/Best/Recent, price and creator attribution. Relume's current brief workflow accepts existing websites, documents or notes and generates a brief, sitemap, wireframes and style guide before publish/export. See the official links in the competitor-led design playbook.

The evidence boundary is unchanged: automated Chromium checks do not establish human review, real-world adoption, demand, conversion or revenue. Public repository visibility does not grant commercial redistribution rights.


## Licensing and monetization refresh — 2026-12-03

VibeFather's current pricing page shows Free (personal, non-commercial), Pro at $9/month with commercial/client-work rights and source access, and Lifetime at $199. Pro also includes API access for CLI/MCP and new templates while subscribed. The pricing page reports 763 source projects, 369 templates and 117 Pro prompts; its homepage separately reports 740 live websites. These are different counters. A representative Framer Marketplace template is listed at $49 with a one-project commercial licence, preview/remix, feature list, setup steps, support and creator attribution. Relume separates its Pro AI workspace (from $24/month) from custom-domain hosting (from $12/site/month billed yearly), and sells a recurring brief-to-site workflow rather than only a static ZIP.

Atlas should not copy competitor prices. The proposed first paid offer remains a one-time single-project licence; client delivery and agency rights are separate. Keep public demos free, preserve precise rights disclosures, and do not publish source downloads until the licence and provenance gates are passed. Full source links and terms are recorded in docs/COMPETITOR-LICENSING-AND-MONETIZATION-2026-12-03.md.

# VibeFather competitive research and Blueprint Atlas response

**Research date:** 2026-12-06  
**Scope:** public pages visible without a customer account; no claims about private analytics, revenue or customer count.  
**Comparator:** [VibeFather](https://vibefather.ai/)

## 1. Executive finding

VibeFather is not just a template gallery. It combines a large design-example library, live output evidence, prompt and design-system handoff, source-code distribution, agent-native discovery and a usage-rights/payments system. Its central commercial proposition is: use free examples to discover and evaluate, then pay for complete prompts, source projects and permission to use the work commercially.

The current public pages display **423 templates**, **1,034 source projects/live websites**, **161 Pro prompts** and **15 AI models**. Those are different inventory measures, not interchangeable claims. The homepage hero also says 1,034 live websites; the pricing page separates the numbers explicitly. Treat them as a dated public snapshot, not permanent constants.

Atlas should learn from the complete journey and operating model, not copy protected prompts, source, layouts, artwork, branding or bulk catalogue content.

## 2. What the competitor currently sells

### Discovery and supply

The public library has a broad and cross-cutting taxonomy:

- **Types:** landing pages, e-commerce, portfolios, dashboards, SaaS, explainers, interactive toys, browser games, mobile apps and slide decks.
- **Buyer/use-case dimensions:** lead generation, showcasing work, bookings/reservations, fun/play and product launches.
- **Roles:** small businesses, creators, designers, startup founders and developers.
- **Visual language:** minimal, editorial, dark, playful, luxury and more.
- **Interaction/effects:** micro-interactions, scroll animation, 3D/WebGL, transitions, drag/physics, generative canvas, text animation, parallax and custom SVG.
- **Technical context:** stack and the AI model/tool associated with a generated example.

The live page shows popular-tag counts, including micro-interactions (389), scroll animation (222), and 3D/WebGL (53). These counts describe tagged examples, may overlap, and should not be summed as unique inventory.

The catalogue also demonstrates variation within a category: hotels, restaurants, events, travel, gym sites, product configurators, browser games, 3D toys and explainers. This visual and functional range is a stronger discovery proposition than a large list of similar SaaS landing pages.

### Product detail and proof

VibeFather describes each template as a prompt plus DESIGN.md and one or more live demos. A buyer can inspect the output, copy or use the prompt, read the design-system instructions, identify the stack and select an agent workflow. Its public pricing page says Pro includes all 161 Pro prompts and the source code of all 1,034 live demos.

The site also shows model-specific examples and same-prompt comparisons. That creates a useful decision layer: the buyer can compare actual outcomes, rather than being asked to trust a generic quality label.

Important caveat: the competitor's own FAQ says generated results can differ between models/tools. Atlas should therefore present model/build provenance as evidence context, not a guarantee of pixel-identical reproduction.

### Agent distribution

The competitor publicly advertises:
- Agent Skill installation.
- An MCP server for template search from compatible agents.
- CLI workflows for searching and adding prompt.md/DESIGN.md to a project.
- Setup coverage for Claude Code, Codex, Cursor and many other coding tools.
- llms.txt/llms-full.txt entry points.

This lets users discover and transfer a template without repeatedly switching between the website, copied text and project terminal.

### Pricing and rights model

The public pricing snapshot checked on 2026-12-06 is:

| Tier | Public price | Publicly described value |
|---|---:|---|
| Free | $0 | Browse, live demos, DESIGN.md, free prompts, personal/non-commercial use |
| Pro | $9/month; $5.75/month effective when paid yearly (36% discount displayed) | Pro prompts, source code of live demos, commercial use and client work, CLI/MCP Pro access, new templates while subscribed |
| Lifetime | $199 one-time founding price | Pro benefits plus future templates while the service exists; no renewal |

The pricing page describes a seven-day refund window for first-time purchases only while eligible digital material remains unused; the terms further explain that accessing paid source/prompts or using API tokens ends ordinary change-of-mind eligibility. It also describes download/API rate limits, account controls, commercial rights and termination on refund/reversal.

This is a mature rights-entitlement design pattern: the thing sold is not only a ZIP. It is a bounded permission grant tied to an account, plan, access history, refunds and revocation. Lifetime is an ongoing future-delivery obligation, not simply a larger one-time sale.

Prices and quotas can change; check the current pricing/terms pages before any future comparative pricing or product commitment.

## 3. Atlas baseline on 2026-12-06

The GitHub main baseline after PR #91 is aa91c1640e60f3e4cf107d1a06614cbcdcfae9ec.

| Area | Verified Atlas state |
|---|---|
| Catalogue | 15 entries: 11 runnable packages + 4 concept briefs |
| Discovery | Seven taxonomy groups, combined search/filtering and evidence distinctions |
| Product detail | 11 generated detail routes with buyer fit, limitations, runtime, quick-start and package/source guidance |
| Demo evidence | 8 screenshot-led packages (4 direct desktop/mobile pairs plus 4 actual browser-capture tiles) and 3 live interactive iframe demos |
| Comparison | Compare up to three runnable packages across 18 package-backed dimensions |
| Agent/package | Versioned Package Schema, prompt/design/README files, Agent Skill and shadcn registry |
| Source delivery engineering | Reproducible ZIP, source inventory, SHA-256/release manifest checks and private artifact registry |
| Commercial authorization | All 11 packages remain All Rights Reserved; no external-use/commercial grant is active |
| Public commerce | No live account, checkout, production D1/R2 binding or paid download route |
| Agent integration gaps | No shipped MCP server, CLI client or llms.txt/llms-full.txt catalogue endpoints |
| Demand evidence | No verified customer, revenue or real-world product-market-fit evidence is claimed |

## 4. Competitive gap assessment

| Capability | VibeFather public surface | Atlas today | Gap / response |
|---|---|---|---|
| Inventory scale | 423 template records; 1,034 source/demo projects | 15 records; 11 runnable | Very large supply gap; increase breadth only with a quality gate |
| Visual variety | Many industries, styles, interaction families and model examples | Good per-package differentiation, fewer business verticals | Add restaurant/hospitality, education, events, finance, directories, games and AI products |
| Discovery | Type, role, industry, style, effect, use case, stack and model | Seven useful taxonomy groups and search | Add buyer-oriented guided selection and later model/build comparisons; do not rebuild existing filters |
| Proof | Live examples, prompts and same-prompt variant comparisons | Browser evidence, 3 live interactive embeds, test artifacts | Preserve real demos; link preview evidence to exact source version and add honest variants |
| Detail pages | Prompt, DESIGN.md, demo, stack and technical context | Detailed buyer fit, boundaries, runbook and limitations | Improve visual narrative, use-case-specific demo walk-throughs and side-by-side variants |
| Agent workflow | Skill + MCP + CLI + docs entry points | Agent Skill + shadcn Registry + Markdown/ZIP | MCP, then CLI, then machine-readable catalogue endpoints |
| Source supply | Account-gated source ZIP for paid plans | ZIP/hash and private registry engineering; no enabled downloads | Finish rights authority and trusted entitlement before enabling downloads |
| Business model | Free + subscription + lifetime | No paid offer active | First validate one-off package economics and scope rights; recurring only after update cadence |
| Trust/operations | Account, quota, checkout, refund, rate limit, rights/revocation policy | Tested engineering contracts, not production activated | Do not confuse tested interfaces with production readiness |
| Customer evidence | Publicly visible product claims; private metrics unknown | No customer/revenue claim | Build truthful instrumentation and support readiness; do not invent conversion proof |

## 5. What Atlas already has that should be retained

The current product is not starting over. It already has several useful foundations that should remain the canonical source of truth:

1. Product data, package manifests, documentation, registry metadata and agent instructions are linked through versioned package metadata.
2. Automated checks cover source package inventory, archive integrity, registry consumption, generated product pages and browser acceptance.
3. The site distinguishes a concept brief from a runnable package and distinguishes automated verification from human or market validation.
4. Comparison exposes implementation constraints and dependencies instead of only aesthetic preferences.
5. Commercial rights are not inferred from a test pass. Every package remains closed until exact publisher authority and license scope are approved.

The current CI design is already intentionally consolidated: one main verification job, branch concurrency cancellation, dependency/browser caches and a bounded timeout. Do not split it into many small runs. Improve individual test selection and artifact reuse only when measurements show a real bottleneck.

## 6. Business model Blueprint Atlas should adopt

Do not copy the Free/Pro/Lifetime price points. Copy the structure of value and obligations, then set economics from Atlas costs, rights and inventory.

### Stage 1 — free discovery and evaluation

- Public catalogue, search, guided selection and product details.
- Live demos and real responsive browser captures.
- Selected prompt/design guidance where rights permit.
- Clear evidence labels, tested environment, known limitations and source/version identity.

This is the trust and acquisition layer. Do not put a fake price badge or non-functional purchase button on the site.

### Stage 2 — single blueprint purchase

The first candidate offer should be a clearly scoped one-time package: source version, README, PROMPT.md, DESIGN.md, manifest, tests, checksum and a specific commercial license. Define personal, commercial, client-delivery, agency, embedding, redistribution and resale rights separately. State updates/support/refund scope explicitly.

Only open after publisher attestation, exact-scope rights approval, seller entity/jurisdiction and payout readiness, terms/privacy/refund/tax review, production identity, order settlement, entitlement, download integrity and revoke/refund flows are genuinely enabled and verified.

### Stage 3 — Pro library subscription

Introduce a subscription only when there is enough useful inventory and an actual update cadence. Define new package entitlement during subscription, post-cancellation rights, version updates, usage quotas, account sharing, support and refund policy. Do not use "all access" as an unbounded promise.

### Stage 4 — Studio/agency

Add team seats, client handoff, centralized collections, license records and project history only when account-level ownership, team roles, audit trail and client rights are complete.

### Defer lifetime

Lifetime access commits the business to future packages and support for an uncertain period. Do not sell it before a durable content/update cost model exists.

## 7. Open-source patterns worth adopting (not copying wholesale)

| Project | Useful pattern | Atlas decision |
|---|---|---|
| [shadcn Registry](https://ui.shadcn.com/docs/registry) | A schema-based index of installable components/pages/files; the shadcn CLI can consume built registry items | Already used and validated in a clean consumer. Keep as a distribution adapter, not as the canonical package database |
| [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) | Reference architecture for account/session boundaries, team roles, Postgres/Drizzle, Stripe Checkout, Customer Portal and activity logging | Use for architecture review if/when moving to production commerce; do not transplant its framework or payment assumptions into the current static Worker |
| [Nexlabz Starter](https://github.com/nexlabz/starter) | Multi-tenant SaaS example with Better Auth, Postgres RLS, Polar billing and operational/SEO wiring | Compare as a second implementation pattern; independently inspect dependency, license, maintenance and provider fit before adoption |

A registry is useful for delivering code into an existing React project; it is not the same as a complete website-template marketplace. Atlas's general package format must remain framework-agnostic.

## 8. Product supply plan and priority verticals

The competitor has already shown that breadth matters. Atlas should pursue scale in controlled batches, not inflate the count with concept cards.

| Milestone | Runnable inventory target | Exit rule |
|---|---:|---|
| Current | 11 | Current baseline; maintain quality and source evidence |
| First expansion | 20 | Add 9 genuinely distinct, runnable, independently styled packages |
| Second expansion | 30 | Add 10 more only after each has demo, docs and evidence |
| Portfolio depth | 60 | Expand categories and add meaningful variants; maintain a quality pass rate |
| Long range | 120+ | Add model/build comparisons and richer distribution; reassess maintenance capacity |
| Competitive scale | 200–423+ | Only if supply, QA, rights and maintenance throughput can sustain it |

The first 9 additions should cover the largest current holes rather than producing more similar generic SaaS pages:
- Restaurant / hospitality with booking, schedule, menu or reservations.
- Education / course / learning portal.
- Event / conference / ticket or schedule site.
- Finance / analytics dashboard with clear sample-data disclaimers.
- AI product landing and evaluation flow.
- Directory / searchable catalogue.
- Browser game / interactive toy.
- Travel / experience booking.
- Professional service lead generation.

Every new package must have its own design direction and audience, not just a recolored layout. A package only counts as runnable after the source, demo, documentation, mobile states, automated journey and rights/provenance record pass.

## 9. Next sequence

1. Complete the current responsive-evidence pass: mobile screenshots on the four screenshot-led packages; retain four screenshot-based examples and three genuinely interactive embeds; never label a still image as a live demo.
2. Improve decision experience: add a guided brief with a small ranked shortlist and explicit trade-offs; strengthen package variants/comparison only where evidence exists.
3. Build the first supply expansion as one coherent batch of 9 new packages across missing verticals.
4. Add model/build variant evidence and version lineage to the shared Package Schema.
5. Implement MCP over the existing catalogue/schema and permission model; then a small CLI; then llms.txt and full machine-readable docs.
6. Complete publisher authority, exact license, seller identity/jurisdiction, payment, refund and production entitlement/revocation gates before any paid download.
7. Track only truthful events: catalogue search, preview opens, demo activation, export/install success, support and paid conversions once those paths exist.

## 10. Sources checked

All figures below are live public-page snapshots checked on 2026-12-06. They can change and should be checked again before business decisions.

- [VibeFather home/library](https://vibefather.ai/) — 423 templates, 1,034 live/source projects, 161 Pro prompts, AI agent links and public taxonomy.
- [VibeFather pricing](https://vibefather.ai/pricing) — Free/Pro/Lifetime, price, license scope, source delivery, quotas and refund eligibility.
- [VibeFather terms](https://vibefather.ai/terms) — account, download, commercial rights, refund/revocation and anti-bulk-copy restrictions.
- [shadcn Registry documentation](https://ui.shadcn.com/docs/registry) — registry source/build and consumer CLI pattern.
- [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) — MIT reference starter with Next.js, Postgres, Drizzle, Stripe and shadcn/ui.
- [Nexlabz Starter](https://github.com/nexlabz/starter) — MIT multi-tenant SaaS starter example.


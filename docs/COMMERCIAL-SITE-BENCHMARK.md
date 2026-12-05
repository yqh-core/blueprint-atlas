# Commercial Site Benchmark — Blueprint Atlas

Updated: 2026-12-02  
Scope: Blueprint Atlas product experience, distribution and commercial readiness.

## Executive decision

Blueprint Atlas should compete as an evidence-led **build-to-ship blueprint product**, not as a high-volume prompt directory. The differentiator is the complete chain:

**Discover → inspect a real demo → understand the build brief → check evidence and rights → install with an Agent → implement → verify → obtain a licensed source package.**

Do not imitate competitor branding, wording, visual assets, template source or distinctive compositions. Reproduce the underlying customer value with Atlas's own warm editorial identity.

## Live competitor benchmark

| Product | Proven product pattern | What Atlas should learn | Atlas gap / next action |
|---|---|---|---|
| [VibeFather](https://vibefather.ai/) | Large browsable template catalogue; featured/popular/latest; multi-dimensional discovery; live demos; exact prompts; DESIGN.md; source ZIP; commercial Pro; Agent Skill, MCP and CLI; model comparisons and community voting | One continuous prompt-to-demo-to-source-to-agent workflow; show real output before asking for commitment; clear free/paid distinction | Atlas has 12 catalogue entries but only four runnable packages; modal detail only; no formal release assets, active licence or paid offer. Agent Skill exists and now has a site onboarding surface. |
| [SaaSFrame](https://www.saasframe.io/) | Curated product UI references and patterns; screenshot-led browsing; screens and flows as discovery units | Organise by the job/screen a buyer needs, not only broad website categories | Build a consistent pattern taxonomy from actual package metadata; do not add empty tag categories before catalogue coverage exists. |
| [Framer Marketplace](https://www.framer.com/marketplace/templates/) | Template previews, category discovery, creator attribution and clear purchase/use expectations | Make the preview, included files, support and licence understandable before a transaction | Detail views need stable shareable URLs and eventually version-specific release/rights information. |
| [Cruip](https://cruip.com/) | Polished template presentation, product screenshots, reusable UI systems and implementation context | Treat design consistency, responsive screenshots and code quality as one product | Keep browser-captured product evidence and extend it with task-oriented onboarding and accessibility checks. |
| [Vercel Skills CLI](https://github.com/vercel-labs/skills) | Open installer for Agent Skills from repositories and direct skill paths | Use the established installer rather than inventing an Atlas-specific install manager | Atlas exposes the first Skill with a copyable install command; pin a release/commit once immutable releases are available. |

## VibeFather's customer journey to benchmark

1. **Discovery:** search plus Featured / Popular / Latest and filters for type, use case, role, style and effect.
2. **Evaluation:** concise promise, real live demo, meaningful tags, model/tool context and clear free/Pro distinction.
3. **Implementation:** exact prompt and standalone design system, plus source files and README.
4. **Agent adoption:** one-command Skill installation, remote MCP discovery and CLI package retrieval.
5. **Monetisation:** Pro packages, source projects and commercial permission are bundled as explicit buyer value.
6. **Retention and engagement:** new templates, model comparisons, visual benchmarks and community voting.

Atlas should adopt the journey structure in stages. It must not claim a capability simply because the competitor has it.

## Current Atlas state

### Shipped
- Twelve catalogue records: eight concept briefs and four runnable, Chromium-verified packages.
- Real browser-captured previews for the four runnable kits.
- Package details expose audience, outcome, conversion path, page map, runtime, package files, evidence, limitations and rights.
- Search, categories, tag AND filters, evidence filters and sorting.
- Local brief builder with Markdown export.
- Four reproducible ZIPs with SHA-256 and clean Registry installation checks.
- First portable Agent Skill and shared Package Manifest Schema v1.0.0.
- Agent Skill onboarding section on the homepage with an install command.
- Shareable blueprint deep links using `?blueprint=<id>` and copy-link action (this implementation batch).

### Not shipped / not verified
- Immutable public GitHub Release assets and tag.
- External-use licence, source reuse rights or client-delivery permission.
- Paid offer, checkout, accounts, entitlements or refunds.
- MCP server, CLI, hosted API or remote search.
- Production deployment URL and real-user demand evidence.

## Product-detail page benchmark findings

VibeFather's live template detail page is a much stronger conversion surface than a modal: it provides a real demo and alternate build cases, a detailed product description, the exact prompt, standalone DESIGN.md, stack and page count, model/tool attribution, FAQ, related templates, and contextual actions for prompt, AI use and source access. The Pro paywall is placed after the buyer can inspect the demo and understand the product. See [a representative template detail page](https://vibefather.ai/templates/luxury-watch-brand-website).

Its current pricing page separates a $0 personal/non-commercial tier from Pro at $9/month with source projects, full prompts and commercial/client rights, plus a $199 lifetime offer. It also publishes payment methods and a 7-day unused refund policy. These are competitor observations, not Atlas pricing recommendations; see [VibeFather pricing](https://vibefather.ai/pricing).

Atlas now generates dedicated static routes at `/blueprint/<id>/` from the canonical catalogue. Runnable packages are indexable; concept-only briefs are marked `noindex,follow` until they become actual products. Pages include unique titles/descriptions, Open Graph metadata, JSON-LD CreativeWork data, a complete build brief, prompt copy, package files, evidence, rights, limitations, FAQs and related blueprints. Canonical URLs and a sitemap are emitted only when the production `SITE_URL` is configured; no domain is invented.

## Product backlog — prioritised by buyer value

### A. Catalogue and discovery
- Keep all counts derived from the catalogue; do not hand-maintain claims.
- Add Popular / Latest only when backed by real usage or verified publication dates.
- Extend filters only when package metadata supports them. Preferred future facets: site type, buyer use case, audience, visual direction and interaction pattern.
- Provide stable deep links for every blueprint (implemented); next step is dedicated crawlable detail routes with unique metadata and canonical URLs.
- Add empty-state guidance and preserve active filters in the URL only if user behaviour supports it.

### B. Product detail and onboarding
- Every runnable package detail should answer: what outcome, who it is for, what is included, how to run it, what was tested, what is not included, what rights apply and how to get help.
- Put the real demo before source acquisition.
- Add a concise quick-start sequence: preview → copy prompt → install Skill → adapt variables → run tests.
- Use one-click copy for prompts, commands and share URLs; show success/failure feedback.
- Separate automated test evidence from human review, production operation and real-user evidence.
- Provide a text-first fallback for agents and crawlers (package Markdown files already form the foundation).

### C. Agent distribution
- First adapter: Agent Skill, using the open Agent Skills format and shared manifest.
- Next: test the installer from a clean project and record supported-agent behaviour.
- Only add MCP when users need remote, interactive catalogue search or prompt retrieval from inside an agent.
- Only add CLI when repeated local package installation/update workflows are evidenced.
- Keep every adapter read-only until rights and source-delivery policy are approved.

### D. Commercial system
- Finalise the licence before checkout. Define personal, single commercial project, client delivery, agency and extended/OEM rights separately.
- A completed website handoff and redistribution of the reusable source kit are different permissions.
- Test one-off purchase intent with one concrete offer and explicit rights, included files, updates and support.
- Only build hosted checkout, signed/idempotent webhooks, versioned entitlements, refunds and download controls after a paid pilot validates demand.
- Subscriptions require recurring value such as maintained updates or a growing library; do not assume recurring billing is the default.

## Reusable design and delivery rules

1. Lead with the buyer's job and outcome, not the implementation technology.
2. Show real running output, not decorative CSS mockups, for anything labelled as built.
3. Use a strong editorial hierarchy: one clear headline, short explanatory copy, meaningful section labels, restrained accent colour and deliberate whitespace.
4. Keep technical instructions task-oriented: prerequisites, command, expected result, troubleshooting and limits.
5. Use exact terms: syntax validation vs schema validation; local simulation vs live integration; source access vs licence; automated verification vs human review.
6. Every control must do what its label promises and provide visible feedback.
7. Mobile is a first-class layout, not a scaled desktop screenshot.
8. Every package has a manifest, version, changelog, licence, reproducible checks and provenance.
9. Batch implementation into coherent PRs; run one exact-head CI after the batch; do not poll superseded runs.
10. Publish only when the automated acceptance suite passes and release/rights gates are satisfied.

## Research sources

- VibeFather homepage and product journey: https://vibefather.ai/
- VibeFather agent workflow: https://vibefather.ai/ai
- VibeFather public integration repository: https://github.com/liyupi/vibefather
- SaaSFrame: https://www.saasframe.io/
- Framer Marketplace: https://www.framer.com/marketplace/templates/
- Cruip: https://cruip.com/
- Agent Skills open specification: https://agentskills.io/specification
- Skills CLI command reference: https://github.com/vercel-labs/skills/blob/main/docs/commands.md

## Next measurable slice

1. Finish exact-head automated verification and merge Agent Skill onboarding, shareable links and dedicated detail routes.
2. Verify the Agent Skill installer from a clean consumer project and record supported-agent behaviour.
3. Set the real production `SITE_URL` after Cloudflare Pages is connected; verify canonical URLs and generated sitemap.
4. Resolve licence-owner decisions and provenance review; only then publish immutable Release assets.
5. Validate a one-off paid pilot before payment/account engineering.


## Detail-page usability improvement — 2026-12-03

The detail page now uses a persistent "On this page" index for long-form evaluation, with stable anchors to the brief, capabilities, page map, requirements, quick start, prompt, package contents and FAQ. The navigation stays visible on desktop and becomes a compact link grid on smaller screens. The Agent Skill panel also gains a one-click install-command copy action with live feedback. This applies the competitor lesson that rich product information must remain scannable and actionable—not merely comprehensive.


## Homepage first-screen proof improvement — 2026-12-03

The hero's abstract website mockup has been replaced with a four-tile collage of actual browser-captured previews from the four runnable kits. Each tile links directly to its crawlable detail page and names the product category. The overlay states the verified scope (four runnable source kits) and capture evidence without claiming users, sales or production deployment. This applies VibeFather's strongest discovery lesson—show the real product before asking visitors to evaluate it—while retaining Blueprint Atlas's warm editorial palette and composition.


## Fresh competitor review — 2026-12-03

### Homepage and catalogue
The live homepage currently presents 346 templates, 740 source projects, 14 AI models and 101 Pro prompts. Discovery begins with search, Featured / Popular / Latest and a taxonomy spanning site type, use case, role, style and interaction effect. Each catalogue card leads with a concise outcome-led description and uses real preview imagery. Treat these counters as a dated competitor snapshot, not a target to imitate or a claim Atlas can make.

### Detail page anatomy
A representative VibeFather detail page now exposes:
- Live demo preview and alternate builds made from the same prompt with different variables.
- A long-form description of the buyer, goal, interaction design and page flow.
- The full implementation prompt and a standalone DESIGN.md design system.
- Editable variables, page count, stack, AI model and coding-tool attribution.
- FAQ that answers adaptation, technical behaviour, mobile support and commercial-use questions.
- Contextual actions for prompt, AI-agent use, source access and terminal installation.

Atlas should preserve the useful sequence—show the output, explain the job, disclose the implementation, then present the next action. Do not invent model/tool provenance or alternate builds when no reproducible evidence exists. For the current four Atlas kits, the correct equivalent is to show the real demo, package contents, runtime, automated evidence, limitations, rights and a clear install/copy path.

### Pricing and licence presentation
As checked on 2026-12-03, VibeFather lists Free at $0 for personal/non-commercial use, Pro at $9/month with full Pro prompts, source projects and commercial/client rights, and Lifetime at $199. It also lists card, Apple Pay, Google Pay, Link, Alipay and WeChat Pay, plus a 7-day unused refund guarantee. Prices, included quotas and payment availability can change; verify the live page before using them in future comparisons. Atlas must not copy these price points. Its own All Rights Reserved licence remains in force until a separate rights decision and legal/provenance review are complete.

### Language and evidence terminology
Atlas detail badges now use "CI verified" rather than the awkward "Automated verified". This label describes the actual evidence type and must not be confused with human design review, production deployment or real-user validation. The detail page also calls the product integration "Blueprint Atlas Agent Skill" rather than "open Agent Skill", avoiding any implication that the repository licence grants open-source reuse rights.


## Discovery and demo-conversion upgrade — 2026-12-03

The live VibeFather catalogue demonstrates a richer taxonomy than a simple category list: type, use case, role, style and interaction effect, with multi-tag AND filtering. Its detail pages put a real demo first, then explain the buyer job, show alternate variable builds where reproducible, expose the full prompt and design system, and make stack/model/tool context and FAQs scannable. The Atlas catalogue is much smaller, so it should not imitate the competitor's volume or fabricate popularity. The next useful step is stronger relevance ranking, live facet counts, clear active-filter recovery and direct interaction with the four actual runnable kits.

Atlas now ranks search results by title/category/tag relevance when Best match is selected; category and need-tag counts update against the current query/evidence/filter state; zero-result facets are disabled; and search/clear-all controls remain visible and recoverable. Runnable detail pages now embed the real package route, show their grounded taxonomy tags and recommend related entries by shared buyer needs rather than category alone. This creates a more direct path from discovery to evaluation without adding accounts, tracking or speculative AI features.

### Fresh detail-page reference
A live VibeFather detail page checked on 2026-12-03 (Black Hole Interactive Explainer) demonstrates the value of a working preview, alternate builds from the same prompt with different variables, an explicit list of variables to replace, full prompt, stack, pages, model/tool provenance, use case/role/style/effect taxonomy and FAQ. Atlas should use the same information architecture only where evidence exists: its four kits have a real local demo and source, but no alternate model builds or AI provenance claims. Sources: https://vibefather.ai/templates/black-hole-interactive-explainer and https://vibefather.ai/how-we-make-templates.


## 2026-12-03 — Agent-readable distribution gap

A fresh review of VibeFather's public AI workflow confirms that it exposes a Skill, remote MCP, CLI, and plain-text routes including `/skill.md`, `/llms.txt`, `/llms-full.txt` and one Markdown document per template. Its product journey connects preview, prompt, DESIGN.md, source download and licensing. Sources: [VibeFather AI workflow](https://vibefather.ai/ai), [VibeFather repository](https://github.com/liyupi/vibefather), [VibeFather terms](https://vibefather.ai/terms), [Vercel Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

Atlas already has a portable Agent Skill and CI verifies installing it into a clean Claude Code consumer project with the Vercel Skills CLI. The missing layer was a stable, generated plain-text catalogue for agents that browse websites without installing a Skill.

### Implemented in the agent-readable catalogue batch

- `/llms.txt`: concise entry point, split into runnable automated-verified packages and concept-only briefs.
- `/llms-full.txt`: complete generated catalogue context.
- `/blueprint/<id>.md`: one Markdown endpoint for each catalogue record, including buyer outcome, stack, conversion path, page map, prompt, evidence, rights and source/demo availability.
- Markdown is generated from `src/catalog.mjs` and `buildBlueprintPrompt()`; it is not a separately maintained catalogue.
- Concept endpoints explicitly say no runnable demo/source exists. All endpoints repeat the All Rights Reserved boundary.
- Local and deployed smoke checks cover the new endpoints. They are not added to the XML sitemap because they are agent-facing representations of existing product records, not additional human landing pages.

This is an original adaptation of the interoperability pattern, not a copy of VibeFather's content or implementation. Atlas still does not expose MCP, a CLI, hosted API, commercial download rights or production deployment.


## 2026-12-04 — Updated Atlas product and delivery baseline

The current catalogue has eight runnable packages and four concept briefs (12 entries total). The eight runnable products now cover developer utilities, launch/marketing, agency lead generation, commerce, operations dashboard, booking and creative portfolio workflows. Do not repeat the earlier four-runnable baseline in new planning.

PR #49 added a buyer decision workspace at `/compare/`, generated from the canonical catalogue. It compares two or three runnable kits on buyer fit, stack, runtime, deliverables, working capabilities, customisation/integration scope, functional boundaries, verification evidence and rights. The comparison intentionally avoids fabricated scores, winner labels, popularity claims, integration-hour estimates and prices.

PR #49 also added a repeatable third-party asset audit to the existing check pipeline. It is a declaration and policy gate, not a blanket legal opinion or an automatic licence grant. Root and package rights remain All Rights Reserved unless a specific owner-approved licence says otherwise.

PR #50 hardened the comparison page for strict CSP by serving interaction code and data from same-origin `/compare/comparison.js` and `/compare/comparison.json`. Exact-head CI Run `47145212075` passed. A green PR run does not prove that Cloudflare has deployed the merge SHA; online smoke must verify it separately.

### Next product: Product Configurator

The next product should be a genuinely interactive configurator, not another static storefront. The proposed FORMA Modular Desk Configurator uses typed options, explicit compatibility rules, integer-minor-unit pricing, an SVG preview, configuration review, two-variant local comparison and versioned JSON export. The complete acceptance contract is in [PRODUCT-CONFIGURATOR-BRIEF.md](PRODUCT-CONFIGURATOR-BRIEF.md).

### Reusable commercial-site execution loop

1. Confirm the buyer job and purchase context before choosing the visual metaphor.
2. Inspect a small number of mature references deeply; separate proven patterns from subjective inspiration.
3. Translate the buyer journey into actual states, rules, outputs and integration boundaries.
4. Build the real interaction before polishing decorative motion.
5. Write buyer-first copy and task-based onboarding alongside the implementation.
6. Capture actual desktop/mobile browser evidence; never substitute simulated mockups for a running product.
7. Test deterministic logic, keyboard/accessibility, responsive layouts, console/network behaviour, packaging and asset rights in one coherent CI batch.
8. Merge only after exact-head CI; verify deployed SHA and public routes independently.
9. Keep licence and commercial claims separate from technical verification.
10. Record only evidence-backed outcomes, then update the roadmap and continuity handoff.


## Mobile/PWA category research — 2026-12-05

The VibeFather template-directory snapshot showed 418 entries, including 21 Mobile App templates and 3 entries carrying the Mobile PWA tag. This proves the category is represented in its public catalogue, not that Atlas will have similar demand or revenue. Its offer connects live demos, design documentation, prompts, source ZIPs and commercial-use rights with Agent/CLI/MCP distribution.

Fieldnote responds with a genuinely installable, offline-tested PWA but deliberately stops at IndexedDB and manual JSON backup. It does not pretend to include cloud sync or team collaboration. Future paid value should come from complete useful workflows and rights buyers can understand, not unsupported feature claims or a larger headline count.

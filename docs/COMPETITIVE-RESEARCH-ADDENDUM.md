# Competitive Research Addendum

Researched: 2026-12-06. Historical dated observations below are retained for comparison; the latest public snapshot is recorded at the end. This records observed public information and strategic interpretation separately.

## VibeFather — product surface
The current homepage positions VibeFather Pro as a library of prompts, source projects and commercial-use rights. It promotes live demos, model-labelled builds, visual benchmarks, community AI picks and agent workflows. Public counters differ between homepage and pricing snapshots; do not hard-code a catalogue total or repeat one count as a verified inventory.

The inspected template detail page exposes a live/demo context, Pro prompt action, source-code access, variables, page count, stack, model/tool provenance, category/use-case metadata and FAQ. This is much more useful than a thumbnail plus generic prompt.

## Agent workflow
The public integration page documents:
- Agent Skill installation from the site.
- Remote Streamable HTTP MCP at https://mcp.vibefather.ai.
- CLI search/add commands that place prompt.md and DESIGN.md into a project.
- Machine-readable resources including /skill.md, /llms.txt, /llms-full.txt and per-template Markdown.
- Copy/paste and app-builder handoff paths.

Strategic lesson: the website is a catalogue, but the product is also a distribution layer inside the coding environment. Our future API/CLI/MCP should be thin interfaces over one versioned package schema.

### Agent interaction contract observed in the public Skill and API docs
- Search returns 2–4 options with live demo links and asks the user to choose unless the user delegated selection.
- The agent reads a Variables section, asks for values in one message (the Skill says at most five questions), and keeps defaults for skipped answers.
- The agent follows the published prompt closely, builds in a clean folder, starts the site, opens it and compares its output with the live demo when screenshots are available.
- The user can apply DESIGN.md to an existing project without rewriting content or routing.
- MCP exposes search_templates, get_template, get_prompt, get_design_md, list_tags and get_source, plus build_website and apply_design prompts.
- The REST API provides JSON search/detail and Markdown prompt/design endpoints. Anonymous users can access free templates; personal tokens provide dedicated rate limits and access to unlocked/Pro content.
- The CLI supports search, add, design-only, open, source, login, whoami, logout, skill and MCP setup. It is published as a zero-dependency Node CLI (Node 18+).
- get_source returns a short-lived (five-minute) signed download URL. The public API docs describe rate limits for anonymous, free-account and Pro users, including unique-template caps to discourage bulk scraping.

Strategic lesson: an agent workflow is not simply a button that copies a prompt. It is a guided transaction: discover → shortlist → user choice → collect variables once → build → compare with the demo → explain license. We should implement the same job flow with our own package schema and UX, and keep access control on source downloads.

## Quality promise
VibeFather says demos are built from the published prompt in an empty project, then checked on desktop/mobile for console errors, external requests, dependency/font licensing and visual quality, with human review. It also describes original work and inspiration attribution. These are vendor-described processes, not independently audited facts. Our differentiation should be public, downloadable, commit-linked evidence for each release.

## Pricing and rights
The pricing page was reopened on 2026-12-02 and its currently rendered snapshot showed 346 templates, 740 source projects, 14 AI models and 101 Pro prompts. With the Monthly toggle selected it displayed Pro at US$9/month billed monthly and Lifetime at US$199; the homepage's yearly-plan banner displayed a starting equivalent of US$5.75/month. It also displayed a one-month RMB66 option and RMB888 Lifetime option for Mainland China ID wallets, with a Yearly toggle advertising 36% off. An earlier search snapshot showed an annual-billing equivalent of US$8.25/month billed at US$99/year. Treat these as page snapshots, not a stable price list: locale, toggle state, cached variants and checkout eligibility can change the displayed offer. Recheck the actual checkout and seller locale before any price comparison.

VibeFather terms state free templates are for personal/non-commercial use under CC BY-NC 4.0; active Pro/Lifetime grants commercial use for own projects and client work. Terms prohibit reselling or redistributing Pro prompts/Build Kits as templates or prompt packs. Sites launched while a subscription is active may remain online after it ends. Public terms identify Stripe as processor. These are competitor-specific terms, not terms we should copy.

The public refund policy offers a seven-day refund on a first Pro purchase if no more than five source packages have been downloaded. Subscriptions can be cancelled from the account page and remain active until the paid period ends; a refund ends the Pro access but does not affect already launched sites. The terms also describe one-person accounts and fair-use download limits. This is useful operational detail: source access, account sharing, refunds, subscription expiry and rights to already deployed work all need explicit rules.

## Adjacent licensing benchmark: Envato / ThemeForest
ThemeForest distinguishes a Regular License for one end product distributed free to end users from an Extended License for one end product that can be sold to end users. Its FAQ explains freelancer service fees can be charged under the applicable license, but licenses do not become unlimited multi-client or source-redistribution rights.

Our product should answer in plain language:
- Can I use this for my own paid business website?
- Can I deliver it to one client?
- Can I reuse it for multiple clients?
- Can I embed it in a paid SaaS?
- Can I resell or redistribute the source/template?
- What happens to deployed sites if a subscription ends?

## Design and interaction takeaways
Do not copy VibeFather's exact page composition, copy, logos, images or distinctive visual motifs. Extract functional principles:
- Dense but scannable discovery with filters aligned to buyer tasks.
- Real demos as central proof, not static promotional thumbnails.
- Detail pages exposing build context, limitations and source contents.
- Model/tool provenance when it helps reproduce a result.
- Export and agent handoff close to the decision point.
- A consistent shell, while each template retains its own original art direction.
- Evidence labels that are inspectable, not decorative.

Blueprint Atlas should retain its own calm editorial visual language and make each package's actual demo the visual star.

## Defensible product gaps
1. Commercial workflow first: business outcome, conversion path, trust content and operational handoff.
2. Evidence transparency: machine-readable test reports, viewport captures, asset/dependency provenance and dated review records.
3. Package quality: source, clean setup, tests, versioning and update notes.
4. Practical adaptation: local brief composer now; later generate variables/config and a GitHub repo.
5. Compatibility truth: test named agent/tool integrations rather than repeating broad vendor compatibility claims.
6. License clarity: scenario matrix and customer-readable rights receipt.
7. Maintenance: compatibility and dependency drift notices, not only catalogue growth.

## Source register
- VibeFather homepage: https://vibefather.ai/
- Pricing: https://vibefather.ai/pricing
- AI integrations: https://vibefather.ai/ai
- Terms: https://vibefather.ai/terms
- Template detail: https://vibefather.ai/templates/web-design-studio-website
- Build process: https://vibefather.ai/how-we-make-templates
- Public integration repository: https://github.com/liyupi/vibefather
- VibeFather CLI timeout pull request: https://github.com/liyupi/vibefather/pull/1
- DeepSeek Harness integration request: https://github.com/liyupi/vibefather/issues/2
- Refund policy: https://vibefather.ai/refund
- Public API reference: https://github.com/liyupi/vibefather/blob/main/docs/api.md
- Agent Skill: https://github.com/liyupi/vibefather/blob/main/skills/vibefather/SKILL.md
- Envato Regular License: https://themeforest.net/licenses/terms/regular
- Envato license overview/FAQ: https://themeforest.net/licenses/standard and https://themeforest.net/licenses/faq

## Public developer-community signals

A direct GitHub issue/PR review found two small but useful integration signals:
- An open CLI pull request from 2026-11-21 proposed a 15-second timeout for API requests because a stalled fetch could hang an agent session indefinitely. The patch adds shared HTTP helpers and Node tests for timeout, normal responses and 404 handling.
- A user issue from 2026-11-24 requested a DeepSeek Harness plugin-market integration; the issue was closed on 2026-11-26.

These are narrow public signals, not representative customer research. They reinforce two product requirements: every remote CLI/API call needs bounded timeouts and actionable failure output, and agent compatibility is an ongoing distribution surface. Searches for independent Reddit/Hacker News reviews did not surface relevant, credible VibeFather user discussions in this research pass; do not infer satisfaction or dissatisfaction from the lack of results.

## Limitations
Public counters and prices change, may be cached or vary by locale. Vendor process descriptions are self-reported. No private conversion, traffic, customer, revenue or retention data was available. Do not infer competitor profitability from public prices or catalogue counts.


## 2026-12-02 refresh — prompt-to-demo parity and service-site conversion

### VibeFather product surface
The current public homepage presents a searchable library of live websites, with type/use-case/role/style/effect discovery, model/tool labels, visual benchmarks, community picks, live demos and agent workflows. It describes prompt + DESIGN.md + built demo as one package, with source ZIPs and commercial rights in paid plans. Public homepage and pricing counters differ across snapshots; record the observation date and page, and never treat counters as audited market size.

Its published build-process page says the demo is built from the same prompt the user receives, in a clean project, with no undisclosed additions. It describes a second variant for many prompts, plus desktop/mobile checks, console and network checks, dependency/font licence review and human visual review. These are vendor-reported practices, not independently audited facts. Our product gap is traceable evidence: prompt hash/version, source commit, test output, viewport screenshots, dependency/asset provenance and review state.

### Agency and service-site benchmark
Recent agency-site research consistently identifies the buyer journey as positioning → proof → service fit → process → commercial context → contact. The strongest useful patterns are:
- A niche and outcome-led hero, not a generic full-service claim.
- A small number of relevant case studies with challenge, approach, deliverables and verified outcome.
- Service pages organised around buyer problems and clear deliverables.
- A process page that explains stages, client responsibilities and decision points.
- Pricing signals (fixed, starting-from or ranges) and explicit scope boundaries.
- One consistent primary CTA and a short enquiry or real booking path.
- Mobile performance and direct contact details where relevant.

Do not copy the style or claims of any one studio. Adapt the buyer decision structure, and do not invent case-study outcomes, credentials, locations or testimonials.

### Research sources
- VibeFather homepage: https://vibefather.ai/
- VibeFather pricing: https://vibefather.ai/pricing
- VibeFather build process: https://vibefather.ai/how-we-make-templates
- VibeFather public integration repository: https://github.com/liyupi/vibefather
- Agency page architecture: https://designify.design/blog/agency-website-pages
- Marketing agency positioning and proof: https://designify.design/blog/marketing-agency-website-design
- Service landing page structure: https://designify.design/blog/agency-landing-page-examples
- Service business website patterns: https://latte.dev/guide/service-business-website-examples
- Agency landing-page clarity: https://leadpages.com/how-to/agency-landing-page
- Playwright browser testing best practices: https://playwright.dev/docs/best-practices
- Playwright CI guidance: https://playwright.dev/docs/ci
- GitHub Actions concurrency: https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency


## VibeFather open-source integration review — source repository inspection

Repository inspected: https://github.com/liyupi/vibefather (default branch master), including README, Agent Skill, CLI README/implementation and API documentation.

- The Agent Skill describes an explicit flow: search, show 2–4 live demo options, fetch the exact prompt, ask for [VARIABLES] once, build in an empty folder, run/preview and compare a screenshot. It also has an apply-design-only path that preserves existing content and routing.
- The CLI is intentionally zero-dependency Node.js built on fetch/fs/child_process. It supports search, add, source, skill, mcp, login, whoami and logout. It stores tokens with restrictive 0600 permissions and downloads source through a short-lived presigned URL.
- The remote MCP service is stateless Streamable HTTP. The documented tools are search_templates, get_template, get_prompt, get_design_md, list_tags and get_source; prompts include build_website and apply_design. The public integration repo documents the hosted server; it does not include the server implementation.
- The API exposes multi-facet tags (type, usecase, role, style, effect, stack, industry), demo variants, model/tool metadata, media/screenshots and credits. This is stronger discovery metadata than a flat category list.
- VibeFather README states the demos are built from exactly the published prompt, with no manual additions. Treat this as vendor-described process, not independent proof. Its prompt-to-demo parity is a product standard worth adopting and testing.
- VibeFather separates free prompt/design access from paid runnable source and commercial-use rights. Atlas must define its own explicit licensing policy; never copy their licence text or assets.

References: https://github.com/liyupi/vibefather/blob/master/skills/vibefather/SKILL.md ; https://github.com/liyupi/vibefather/blob/master/cli/README.md ; https://github.com/liyupi/vibefather/blob/master/cli/src/index.ts ; https://github.com/liyupi/vibefather/blob/master/docs/api.md ; https://ui.shadcn.com/docs/registry/github ; https://ui.shadcn.com/docs/registry/registry-item-json ; https://github.com/vercel-labs/skills/blob/main/docs/commands.md


## Distribution implementation reference update

The official shadcn CLI package is MIT-licensed and supports GitHub registries; current prototype target is pinned to 4.23.1. The registry schema supports `registry:item` universal bundles and `registry:file` entries with explicit targets, suitable for multi-file static website kits. The CLI supports dry-run, diff and overwrite controls. Atlas uses GitHub Release + shadcn registry transport first, rather than writing a custom CLI or remote MCP service.

References: https://www.npmjs.com/package/shadcn ; https://ui.shadcn.com/docs/registry/registry-item-json ; https://ui.shadcn.com/docs/registry/github ; https://ui.shadcn.com/docs/cli.


## Commercial product and design-library benchmark refresh — 2026-12-02

### VibeFather — direct product benchmark
Current public positioning leads with finished live demos, exact prompts, full demo source ZIPs and commercial licensing. Its agent workflow spans Skill, MCP and CLI; the open-source integration repository documents template search, metadata, prompt/design retrieval and source access. The product lesson is to make the same package useful to a human browsing the website and an agent operating in a coding environment. Treat vendor claims about prompt-to-demo parity as claims to verify, not independent evidence.

### SaaSFrame — research and information architecture benchmark
SaaSFrame describes a library of real SaaS marketing pages, product screens and multi-step flows. Its taxonomy separates page/screen type from reusable interaction pattern and groups captures by product. Search extends into visible screenshot text; agent/MCP integration and Figma exports are positioned as paid workflow value. Atlas should adopt the research structure (screen type, pattern, industry, flow, product identity) without copying its screenshots or protected designs.

### Framer Marketplace — visual discovery benchmark
Framer's marketplace exposes broad categories (portfolio, software, agency, commerce, services and more) and makes preview/remix and template imagery central to browsing. Its creator workflow includes title, description, images, categories, styles, features, preview/remix URLs and payment settings. Atlas should make preview media and metadata useful before a user opens the detail view, then show exact deliverables and rights on the detail view.

### Cruip — source/package clarity benchmark
Cruip's product positioning makes coded formats and design files explicit, with live demos and clear per-template purchase information. Atlas should state stack, runtime, dependencies and included files rather than asking users to infer these from screenshots or a source tree.

### Decisions applied to Blueprint Atlas
1. Real browser captures for all four runnable kits; CSS-only layout studies remain only for concept entries and are labelled as such.
2. Homepage proof copy and counts must reflect actual catalogue and CI evidence.
3. Detail views link directly to README, PROMPT, DESIGN, manifest, licence, tests and changelog.
4. Agent integrations follow after stable versioned packages and release assets, not before.
5. Preserve Atlas's warm editorial identity; borrow information hierarchy and workflow patterns, not brand visuals or assets.

### Sources
- VibeFather live product: https://vibefather.ai/
- VibeFather integration source: https://github.com/liyupi/vibefather
- VibeFather agent workflow: https://vibefather.ai/ai
- SaaSFrame library: https://www.saasframe.io/
- SaaSFrame patterns: https://www.saasframe.io/patterns
- SaaSFrame product taxonomy: https://www.saasframe.io/docs/getting-started
- Framer Marketplace: https://www.framer.com/marketplace/templates/
- Framer creator publishing workflow: https://www.framer.com/help/articles/how-to-publish-a-template/
- Cruip templates: https://cruip.com/
- Cruip documentation and supported code formats: https://cruip.com/docs/


### Visual QA learning from the first P2 CI run
- The four package browser suites passed and generated the first uniform desktop/mobile evidence set using pinned Playwright 1.56.0.
- The full-site suite correctly caught stale copy assertions after the evidence label changed. Keep UI copy and test expectations in the same change batch; do not weaken the test.
- Browser evidence now comes from the same pinned CI environment for all four runnable demos. The SVG sprite is decoded by the site browser test, not merely checked for a CSS URL string.


## 2026-12-06 live commercial and catalogue snapshot

### Directory scale and taxonomy

The current public template directory displayed **423 templates**. Its most visible Type counts were Landing Page 177, E-commerce 58, Portfolio 41, Dashboard 29, SaaS 29, Interactive Explainer 28, Interactive Toy 26, Browser Game 25, Mobile App 21 and Slide Deck 20. Additional high-frequency buyer-use tags included Lead Generation 120, Showcasing Work 94, Bookings & Reservations 93, Fun & Play 59, Product Launches 57, Selling Online 57, Teaching & Explaining 50 and Data & Metrics 38.

The taxonomy is deliberately multi-dimensional: Type, Use case, Role, Style, Effect, Stack and Industry. Examples in the current page include Small Businesses 179, Creators 107, Minimal 239, Editorial 226, Micro-interactions 389, Scroll Animation 222, React 376, Tailwind CSS 348, Motion 191, Creative 111, Education 44 and Developer Tools 23. These counts overlap because one template can carry multiple tags; they are useful for facet prioritisation, not an additive catalogue total. The directory advertises AND semantics: every added tag narrows the result set.

### Public business model

The current pricing snapshot presents:
- **Free:** browse live demos, DESIGN.md, full prompts for free templates and Skill/CLI/MCP discovery, with personal/non-commercial use.
- **Pro:** US$9/month on the monthly toggle, full prompts and source code for live demos, a commercial/client-work licence, Pro API access for CLI/MCP and new templates while subscribed. The homepage advertises a yearly equivalent from US$5.75/month.
- **Lifetime:** a displayed US$199 one-time founding price with future templates and no renewal. The page also displays region-specific RMB payment options and a 7-day unused-refund statement.

The pricing page displayed 423 templates, 1,034 source projects, 15 AI models and 161 Pro prompts. The homepage displayed 1,034 live websites. Those labels and page counters are not identical units and may update on different schedules; treat them as page-specific public claims. The refund, regional wallet and licence conditions must be re-read before any future commercial decision.

### Implications for Atlas

Atlas currently has 11 runnable candidate packages and 4 concept briefs, compared with VibeFather's displayed 423 template records. We do **not** have catalogue-scale parity yet. Atlas's near-term competitive advantage must therefore come from high-confidence runnable source, exact setup boundaries, testable interactions, real previews, a useful comparison workspace and traceable provenance—not a claim of equal scale. Category expansion should close the largest portfolio gaps (Browser Game/Interactive Toy, Slide Deck, Restaurant/Hospitality/Event and then Directory/Marketplace) while keeping each package visually distinct and fully verified.

A commercial architecture should eventually separate **discovery access**, **prompt/design material**, **source delivery**, and **licence entitlements**. A free-to-browse plus paid-source/licence subscription and optional lifetime tier is a mature competitor pattern, but Atlas must not activate it until its own rights-holder approval is explicit, package-version-bound and auditable. Current root and package licences remain All Rights Reserved; publisher attestation is pending; external use, commercial use, client delivery and public paid downloads remain ungranted.

### Sources checked 2026-12-06

- VibeFather directory (423 templates and multidimensional tag counts): https://vibefather.ai/templates
- VibeFather homepage (1,034 live websites; annual price equivalent and Pro positioning): https://vibefather.ai/
- VibeFather pricing (423 templates, 1,034 source projects, 15 AI models, 161 Pro prompts; Free/Pro/Lifetime rights and price): https://vibefather.ai/pricing
- VibeFather terms and legal operator: https://vibefather.ai/terms

### Interpretation limits

These counters and pricing are observed public marketing pages, not audited traffic, revenue, paid-member counts, retention or sales. Vendor-described prompt-to-demo review and token expenditure remain self-reported. No competitor revenue or conversion rate is inferred.


## 2026-12-06 — Commercial models beyond VibeFather

A useful commercial benchmark is not one universal pricing model. Adjacent products prove several distinct ways to monetise reusable website assets:

### Framer Creator Marketplace — direct creator sales plus acquisition loop

Framer's official Creator Program permits free and paid templates, plugins, components and vector sets. Its current help article says creators keep 100% of paid Marketplace product revenue; template remix links can also generate subscription referral commission, with click/lead/sale/earnings reporting. The homepage currently markets up to 50% subscription commission for 12 months. Treat direct sale revenue and platform subscription referral as two separate earning paths, not one combined royalty. This is an attractive later creator ecosystem model, but only after Atlas has creator onboarding, source submission, review, attribution, payout, takedown and licence enforcement. Sources: https://www.framer.com/help/articles/how-the-creator-program-works/ and https://www.framer.com/creators.

### Envato / ThemeForest — per-item purchase with a simple end-product boundary

Envato separates Regular and Extended licences primarily by whether the finished end product is free for its users or paywalled/subscription-access. Both standard licences are limited to one end product; purchasing an item does not permit general template resale or use in a competing stock library. A new end product normally requires a new licence. That decision rule is useful for making Atlas licence language comprehensible before checkout. It is not equivalent to an unrestricted business/agency licence. Sources: https://help.market.envato.com/hc/en-us/articles/115005593363-Do-I-need-a-Regular-License-or-an-Extended-License and https://themeforest.net/licenses/terms/regular.

### Cruip — broad commercial/client usage with clear anti-redistribution clauses

Cruip's current FAQ describes unlimited personal and commercial projects, including projects for clients and SaaS applications whose end users pay, while prohibiting resale/redistribution of templates or derivative marketplace products. Its product catalog is now structured around Classic and Modern bundles rather than an evergreen undifferentiated all-access promise. This is a model for agency friendliness and bundle updates, provided the rights owner can actually grant such broad rights. Source: https://cruip.com/faq/.

### Atlas implication

Keep four independent concepts separate in the product model:
1. **Discovery access:** browse/search, category filters, product previews, public documentation and limited prompt examples.
2. **Package delivery:** package-specific downloads, source version, checksum, update channel and release history.
3. **Usage licence:** personal, one client/one end product, repeated agency/client projects, paid end-user product, redistribution, derivative resale and SaaS/template-builder restrictions.
4. **Creator/referral programme:** creator attribution, moderation, revenue sharing/referral rules, fraud controls, payout records and takedown process.

A later commercial structure may combine free discovery, one-time package purchase, subscription with ongoing source updates, and a higher agency/multi-project entitlement. A lifetime tier is only sustainable when its included update/support obligations and future content costs are bounded. Do not copy vendor prices or mix entitlements. Atlas currently grants no external/commercial rights and must keep payment disabled until the rights owner explicitly approves exact package versions and licence terms.

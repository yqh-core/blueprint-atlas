> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

# Product Strategy — Blueprint Atlas

- **Version:** 0.1
- **Last updated:** 2026-12-02

## 1. Positioning in one sentence

Blueprint Atlas is the evidence-led website blueprint library that helps AI-assisted builders go from business intent to a reproducible, maintainable website kit.

## 2. The product is a build system, not a prompt dump

A publishable unit is called a **Blueprint Package**. Its minimum contract is:

1. **Brief:** target audience, buyer problem, outcome, business model and primary conversion.
2. **Research:** competing patterns, user objections, trust needs and constraints.
3. **Information architecture:** sitemap, page/section map and key content hierarchy.
4. **Design system:** original tokens, typography, component rules, responsive rules and interaction/motion guidance.
5. **Implementation:** prompt, variables, source project, stack, setup, environment variables and service adapters.
6. **Quality:** unit/build/E2E/accessibility/responsive/performance/security checks and human review.
7. **Rights:** asset provenance, dependency license inventory and permitted use.
8. **Operations:** version, changelog, support status, known limitations and update policy.

A template may be listed as a concept, draft, verified build or maintained package. The status is explicit and never inferred from a pretty preview.

## 3. Main user journey

`search / discovery → compare patterns → inspect business fit → preview interaction → copy or download brief → generate source package → run tests → publish or adapt → return for updates / next project`.

The first activation event is not page view. It is a meaningful action such as opening a full blueprint, copying a prompt, downloading a brief or successfully generating a build package.

## 4. Product surfaces

### Library

Search, filter by business type, industry, stack, complexity, conversion objective, visual language, page count and verification status. Result cards should expose a concise use case and trust status, not just a decorative thumbnail.

### Blueprint detail

Present live preview, problem/audience, conversion map, page architecture, design system, prompt, source package, stack, version, license, test report and known limitations. Provide “copy prompt”, “download brief”, “download source” and eventually “open in coding tool” actions.

### Brief composer

The current MVP generates a Markdown brief locally. Later it can recommend an information architecture and relevant blueprints from answers. An AI assistant should not be added until its cost, latency, data policy and incremental value are clear.

### Build evidence

Each version needs immutable build metadata: blueprint ID/version, source commit, prompt hash, model/tool/version if applicable, dependency lockfile hash, test timestamp, environment, viewport captures, test outcomes, asset/license inventory and reviewer status.

### Agent integrations

Prioritise in this order: clean Markdown/ZIP exports; GitHub template/repository export; read-only search API; CLI; MCP; specialised agent skill. Keep integrations thin over one stable blueprint schema.

## 5. Differentiation that can compound

- Reusable product and conversion patterns rather than purely aesthetic collections.
- A quality record attached to every build version.
- Fair model comparisons based on controlled runs and transparent limitations.
- Better commercial terms and rights metadata.
- A contributor system that rewards maintained, original, tested assets rather than quantity.
- A growing repository of real implementation and support lessons, improving future blueprint quality.

## 6. Monetisation strategy

Monetise progressively; do not gate discovery before value is proven.

### Stage A — free discovery and activation

Free: search, previews, selected prompts, public quality records and basic local brief generation. Goal: organic discovery, trust and a first useful action. Ads are not an MVP requirement; they can degrade a high-intent professional product and should be evaluated only after meaningful traffic and policy review.

### Stage B — Pro individual subscription

Initial test hypothesis: **US$9/month or an annual equivalent**. Candidate value: full verified blueprint library, complete prompts/design tokens, source kits, commercial use under a clear license, version updates and agent-ready exports. Price only after paid-intent interviews or a small paid pilot; this is not an active offer in the MVP.

### Stage C — Studio / agency

Initial test hypothesis: **US$24/month entry point**, subject to seats and usage. Candidate value: client profiles, reusable brand variables, multiple project workspaces, team sharing, proposal-ready exports, private collections and client handoff documents. Price depends on saved billable hours and support costs.

### Stage D — one-off packs and marketplace

Sell specialist kits where buyers have a discrete need (for example, developer tool launch pack, appointment funnel pack or e-commerce starter). A creator marketplace may later use a transparent revenue share (initial planning assumption 70% creator / 30% platform, before taxes/payment fees only if legally and commercially workable). This is a hypothesis, not a committed contract.

### Stage E — team, education and partners

Team workspace, educational cohort licenses, hosting/design tool integrations and disclosed affiliate partnerships. Never let affiliate commissions dictate independent QA or rankings.

### Payment and legal design

- Compare payment provider availability and merchant-of-record implications for the business's actual jurisdiction before integration.
- Do not store card data; use provider-hosted checkout and webhooks with idempotent entitlement updates.
- Separate personal, client-work, SaaS embedding and redistribution rights. “Commercial use” must not be a vague blanket promise.
- Define refund, renewal, cancellation, tax, privacy, data retention and support terms before accepting money.
- Avoid lifetime subscriptions early: they trade future service liability for one-time cash and can make continual maintenance uneconomic.

## 7. Product analytics and metrics

Instrument a small, privacy-conscious event model only after deciding retention and consent requirements.

| Funnel stage | Events / metric | What it tells us |
|---|---|---|
| Discovery | landing view, source/UTM, organic query landing | Which channels find the right buyer |
| Consideration | search, category filter, blueprint open, compare | Whether users can find a useful match |
| Activation | prompt copy, brief generate, brief download, source download | Whether the product provides tangible value |
| Outcome | build started, build passed, first deployment (when measurable) | Whether the asset works outside the library |
| Monetisation | checkout started, paid, refunded, renewal, failed payment | Actual commercial performance |
| Retention | return to library, update download, repeat purchase | Whether value persists |
| Quality | clean build pass %, escaped defects, accessibility issues, stale package age | Product reliability |

Do not count page views as users, prompt copies as successful builds, or survey votes as benchmark results. Store event schema version and avoid collecting prompts/source code or personal information unnecessarily.

## 8. Initial pricing experiments

Use the current page's $9 and $24 labels only as hypotheses, not an active price list. Test:

- Free vs one-time starter pack to establish the willingness-to-pay boundary.
- $9 individual plan against one-off pack economics.
- $24 studio plan only with agency-specific workflow value.
- Annual discounts only after monthly retention is measurable.

Record sample size, acquisition channel, cohort window, refund rate and support load. A handful of conversations is qualitative evidence, not a conversion rate.

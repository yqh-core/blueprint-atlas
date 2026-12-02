# Project Charter — Blueprint Atlas

- **Status:** approved product direction; MVP in progress
- **Last updated:** 2026-12-02
- **Working repository name:** `blueprint-atlas`
- **Working brand:** Blueprint Atlas
- **Competitor reference:** VibeFather (`https://vibefather.ai/`)
- **Hosting preference:** Cloudflare-first; static deploy as the first release

## 1. Product thesis

AI coding tools make producing a first draft easier. They do not remove the hard parts: choosing the right product shape, translating a business goal into a useful interface, selecting a maintainable implementation, testing behaviour on real viewport sizes, checking rights and dependencies, and proving that a blueprint is worth reusing.

Blueprint Atlas will be a **verified website blueprint and build-workflow library**. It helps a founder, developer, freelancer or small agency move from an idea to a buildable product brief and, over time, to a reproducible tested website kit.

The product is not intended to become another generic AI website generator or a large pile of prompts. Its core asset is the structured connection between:

`buyer problem → product outcome → conversion journey → page map → design system → implementation prompt → runnable source → quality evidence → maintenance notes`.

## 2. Target customers and jobs to be done

### Initial segments

1. **Solo builders and technical founders:** avoid blank-page work and make better first product decisions.
2. **Freelancers and small web studios:** standardise discovery, estimates, reusable foundations and client handoffs.
3. **Developers using coding agents:** get prompts and repository-ready building blocks that work across their preferred tools.
4. **Designers and product people:** connect visual intent with interaction and engineering acceptance criteria.

### High-value jobs

- Find a proven pattern for a specific business model or user journey.
- Adapt a structured brief without rewriting every requirement.
- Reuse a design system, page architecture and implementation decisions.
- Compare two coding approaches with the same inputs and inspect the resulting code.
- Know exactly what was tested, what was reviewed by a person and what remains unknown.

## 3. Positioning

**Category:** evidence-led website blueprint library for AI-assisted building.

**Promise:** build from a better starting point — with business logic, implementation detail and quality evidence together.

**Differentiation to earn:**

- Commercial intent is explicit in every blueprint: audience, desired action, monetisation path and trust requirements.
- A blueprint becomes a versioned build package: prompt, design tokens, page map, source, assets, setup, license and test report.
- Quality is inspectable: build metadata, responsive captures, tests, dependency and asset provenance.
- Comparison is fair: same task and constraints across models/tools, with automated results separate from subjective votes.
- Useful from the developer's existing workflow: Markdown/ZIP first, then CLI/MCP/agent integrations.

## 4. Product scope

### MVP — in the current working tree

- Original brand and visual system.
- Eight structured starter blueprint records.
- Search, category filters, sorting and detail views.
- Copyable implementation prompts.
- Client-side brief composer with Markdown download.
- Explicit business model and price hypotheses.
- Quality standard and roadmap.
- Zero-runtime-dependency build, Node tests, HTTP smoke checks and GitHub Actions workflow source.

### Not in MVP

Accounts, stored projects, user uploads, AI calls, payments, paid downloads, public benchmark claims, creator marketplace, CLI, MCP and community voting. These will be introduced only when a clear user workflow and unit economics justify them.

## 5. Success definition

The project is not successful merely because the home page is live or the template count grows.

**Early product evidence:** a visitor chooses a blueprint, opens its detailed brief, copies/downloads it, and can complete the first build with materially less rework.

**Quality evidence:** a repeatable clean build; functional end-to-end main path; reproducible desktop/mobile test artifacts; no critical accessibility or security issue; and clear rights for all distributed assets.

**Commercial evidence:** buyers who understand the value and actually pay; refund and support burden within sustainable limits; repeat purchase or retention; contribution margin positive after payment, storage, support and acquisition costs.

No revenue, user, conversion or benchmark statistic will be published without a traceable source and collection method.

## 6. Guardrails

- Do not copy VibeFather's page layouts, source, prompt text, brand, screenshot, copy or protected assets.
- Use competitor references only to understand product patterns, buyer expectations and workflow structure. Create original concepts and assets.
- Label concept previews, sample data, simulations and tested builds accurately.
- Never fabricate customers, testimonials, usage numbers, votes, model rankings or income.
- Keep demo forms local until privacy, consent, storage and retention are implemented.
- Do not collect payment card data directly; use a compliant payment provider when ready.
- Define commercial licenses explicitly before offering paid commercial use.
- Do not let a database, AI API or external service become a prerequisite for basic browsing.

## 7. Decision owners and operating style

The product owner sets the product's high-level business priorities. The implementation process should execute low-risk work autonomously, preserve frozen work and avoid repeated status-only audits. Escalate only irreversible decisions such as public pricing, legal license, account/billing configuration, custom domain routing or destructive repository changes.

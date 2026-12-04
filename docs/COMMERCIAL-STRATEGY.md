# Commercial Strategy — Blueprint Atlas

Updated: 2026-12-04. All prices and revenue streams below are hypotheses; no checkout or paid offer is live.

## What customers pay for
Do not charge merely for prompt text. Paid value should save meaningful time and reduce delivery risk:
- Complete runnable source projects rather than snippets.
- Tested, versioned packages with setup, evidence and known limitations.
- Commercial/client-work rights that are easy to understand.
- Brand/brief adaptation and export workflows.
- Updates, compatibility notes and support.
- Team reuse and consistent client handoff for studios.

The free experience must still solve a useful first task and demonstrate trust.

## Candidate revenue streams
1. Individual Pro subscription: full verified library, source downloads, commercial use under a clear license, updates and agent exports.
2. One-off project kits: focused package for users who do not want a subscription; likely a lower-friction first paid product.
3. Studio/agency plan: multi-project client workflow, team seats, private briefs, handoff and license records. Do not sell this before the features exist.
4. Customisation services: fixed-scope implementation only if support capacity and delivery economics are viable.
5. Contributor marketplace: vetted original packages with rights warranties, quality review, takedown process and transparent revenue share; not an MVP dependency.

## Free-to-paid boundary
Free: search, category discovery, real previews, honest descriptions, public evidence summaries, selected complete starter kits, local brief composer and docs.
Paid candidates: full source for premium kits, commercial/client-use grants, version updates, agency workflow, private collections and premium exports.
Do not hide basic information, fake scarcity or make unbuilt features appear purchasable.

## Price discovery
Earlier planning hypotheses were around US$9/month individual and US$24/month studio. These are not live prices. Test willingness to pay with 8–12 structured interviews, a concrete package demonstration and a small paid pilot or one-off kit. Record actual purchases, objections, refund reasons and support time. Estimate margin after payment fees, storage, bandwidth, support and content production.

Delay lifetime access: it creates indefinite update/support obligations and can cannibalise recurring revenue before retention is understood.

## Payment readiness
Before checkout:
- Confirm seller entity, jurisdiction, payout eligibility and tax obligations.
- Compare payment provider and merchant-of-record coverage for the actual seller location.
- Use hosted checkout; never store card details.
- Implement signed webhook verification, idempotency, entitlement revocation, refunds/chargebacks and download controls.
- Publish privacy, terms, refund, renewal, cancellation, support and license terms.
- Test success, failure, duplicate webhook, refund, cancellation and expired entitlement.
- Keep an auditable license grant/version and customer receipt.

VibeFather publicly uses Stripe, but its availability and suitability cannot be assumed for our seller jurisdiction.

## License design
Address personal learning/non-commercial use, one commercial project, one client delivery, multiple client projects, agency seats, SaaS embedding, paid end-user access, source redistribution, resale as a template, attribution, third-party assets, updates and termination.

A license to use a finished site commercially does not automatically permit redistribution of the underlying kit. Explain this distinction on the product page and receipt. Obtain qualified legal review before granting paid commercial rights.

## Funnel and metrics
Track qualified landing visits, search/filter, detail views, preview interaction, prompt copy, brief export, source download, successful build (only when reported or consent-instrumented), checkout start, paid conversion, refunds, renewal/churn, support minutes and gross margin.

Define event names and deduplication before analytics. Never count internal QA as customer activity. Publish no metric without source, date range, denominator and collection method.

## Launch sequence
1. Ship a useful free package with a working browser workflow and evidence.
2. Add source ZIP download and reliable versioning.
3. Publish a clear license matrix and test commercial interest.
4. Sell one paid kit or run a small paid pilot.
5. Add subscription when customers value ongoing updates and library breadth.
6. Add studio and marketplace only when repeated demand and support economics justify them.


## Rights gate — current state (2026-12-02)

The repository root licence is All Rights Reserved. All four runnable kits explicitly withhold external-use and commercial permissions. Public visibility, browser demos, ZIP generation and registry installation do not grant users a right to copy, modify, deploy, redistribute, use for client work or resell the source.

Until a separate licence is approved and attached to each release:
- Do not offer paid downloads or advertise commercial-use rights.
- Do not describe the kits as open source or permissively licensed.
- Do not imply that a free demo grants permission to reuse the code.
- Keep the root licence and package-specific rights notes visible in every product detail.

The licence matrix is documented in `docs/LICENSING-MATRIX.md`. Obtain legal review before introducing any external-use grant.


## Current validation gate — 2026-12-04

The production catalogue has ten runnable packages and four concept briefs. The Agent Skill, ZIP packaging and shadcn Registry are technical distribution paths only; no MCP server or standalone CLI is shipped. All ten package manifests set `commercial.commercialLicense` to `not granted`. There is no live checkout, paid offer, external-use licence, verified customer purchase or revenue evidence.

Next commercial work is evidence collection, not payment implementation: prepare a small set of buyer interviews around one concrete package, test willingness to pay for a clearly scoped licence only after rights are approved, record objections and support cost, and report actual purchase evidence separately from stated intent. Do not collect payments, publish sample prices as live offers, or advertise commercial-use rights before legal approval.


## Buyer validation execution protocol — 2026-12-04

The detailed interview guide and evidence log are in [BUYER-VALIDATION-PLAN.md](BUYER-VALIDATION-PLAN.md). The protocol requires 8–12 target-role interviews grounded in a recent comparable project, an observed task using one relevant demo, documented objections and an explicit next step. Only a paid-pilot commitment or completed purchase under a legally approved licence counts as purchase evidence. Interviews have not yet been conducted; this document is a prepared research instrument, not demand validation.

**Publisher gate:** authorship attestation is still pending. The root and all ten package licences remain All Rights Reserved, with `commercialLicense: not granted`. Do not copy source into customer projects, accept payment, or promise client/commercial use until the publisher confirms ownership and approves the exact written licence. The buyer plan can be used for problem discovery before that gate, but any paid offer test must wait.

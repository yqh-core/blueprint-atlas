> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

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

## Offer architecture (internal design, not a live offer)

Do not publish prices or promise rights until the seller, rights chain, support obligations and package economics are approved. Planned entitlement shapes are personal project, commercial project, client delivery, studio/agency and separately negotiated SaaS or redistribution. Each requires explicit package/version scope and permissions. See docs/ENTITLEMENT-MODEL.md.

External interviews and live-user testing are not prerequisites in the current execution plan. Use public competitor evidence, reproducible package acceptance and clear buyer-facing product information. Automated tests establish engineering behaviour, not demand or willingness to pay.

Delay lifetime access until long-term update, support and compatibility obligations can be costed.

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
1. Ship useful product demos, complete product dossiers and reproducible package verification.
2. Build stable, versioned release assets and traceable SHA-256 manifests; keep publication blocked until rights approval.
3. Finalise personal, commercial, client-delivery and studio rights with explicit package/version limits.
4. Publish seller identity, support scope, update policy, refund/cancellation rules and privacy/terms before payment.
5. Select hosted payment only after seller jurisdiction, payout eligibility and tax obligations are confirmed.
6. Enable one tightly scoped offer only after rights, legal and operational release gates pass.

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

Next commercial work is product and operational readiness, not interviews or payment collection: complete buyer-facing product information, comparison, reproducible package delivery, versioned entitlement design and a transparent rights matrix. Do not make interviews, recruitment or live-user testing prerequisites. Do not collect payments, publish sample prices as live offers, or advertise commercial-use rights before legal approval.


## Buyer validation execution protocol — 2026-12-04

External interviews, recruitment and user testing are not part of the active execution plan and are not release prerequisites. Use public competitor evidence, package-level acceptance, transparent capability boundaries and operational readiness to advance the product. Do not describe automated checks as demand or purchase validation.

**Publisher gate:** authorship attestation is still pending. The root and all ten package licences remain All Rights Reserved, with `commercialLicense: not granted`. Do not copy source into customer projects, accept payment, or promise client/commercial use until the publisher confirms ownership and approves the exact written licence. The buyer plan can be used for problem discovery before that gate, but any paid offer test must wait.


## Stable delivery and entitlement implementation — 2026-12-04

The release pipeline is manual-only and fail-closed. It requires confirmed publisher attestation, external-use rights granted, a non-placeholder licence class, exact versioned licence text bundled in all ten packages and a rights-owner approval reference. It emits per-package ZIPs, SHA-256 sidecars, SHA256SUMS.txt and release-manifest.json. Until these conditions are true, the workflow must not publish a release.

The entitlement evaluator is separate from payment. It checks an explicit grant against package ID, exact package version, licence version, requested permission, validity period and project/seat limits. It denies by default and does not issue grants or authenticate buyers.

Payment remains unimplemented. Seller legal entity and jurisdiction, payout eligibility, tax treatment, merchant-of-record availability, refunds/chargebacks and customer-support capacity must be settled before choosing a provider.

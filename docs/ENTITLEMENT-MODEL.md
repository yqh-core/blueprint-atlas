# Blueprint Atlas — Entitlement and licence model

Updated: 2026-12-04. Design specification only; no grant, payment, or checkout is active.

## Principles
- A payment receipt is not itself a source-code licence. Every entitlement must reference an approved, versioned legal licence.
- Grants bind to a package ID, exact package version, licence version, buyer/account, permitted use cases and any project/seat limits.
- Permissions are explicit. Missing permissions mean denied; commercial use does not imply client delivery, agency reuse, SaaS embedding, redistribution or resale.
- Refund, chargeback, expiry and revocation behaviour must follow the signed licence. The application must not invent post-termination rights.
- Product facts and rights status can be displayed before approval, but purchase CTAs and grant issuance remain disabled.

## Proposed offer-to-rights map (not currently offered)
| Offer shape | Intended scope to decide in the signed licence | Exclusions unless separately granted |
|---|---|---|
| Personal project | One named package/version and one named non-commercial project | Commercial deployment, client delivery, agency reuse, SaaS embedding, source redistribution, resale |
| Commercial project | One named package/version and one named commercial project | Client delivery, extra projects, team seats, SaaS embedding, redistribution, resale |
| Client delivery | One named package/version, one client project and identified delivery party | Reuse across clients, agency-wide access, resale, sublicensing, public redistribution |
| Studio / agency | Named package versions, seats and capped client projects | Unlimited client work, seat transfer, resale, sublicensing, SaaS embedding |
| SaaS / redistribution add-on | Separately negotiated end-user model, source access and redistribution terms | Any permission not stated in the signed addendum |

The table is a design checklist, not a promise or default licence. Do not publish prices until the seller, rights chain, support obligations and unit economics are approved.

## Grant record
A future grant record should include grantId, status, issuedAt, validFrom, expiresAt, buyer/account reference, payment event reference (never card data), packageId, exact packageVersion, licenseVersion, a hash/reference to signed licence text, explicit permissions (personalUse, commercialUse, clientDelivery, agencyUse, saasEmbedding, sourceRedistribution, resale), projectIds, maxProjects, seatIds, maxSeats, updatesThrough, support level and refund/chargeback state.

src/entitlements.mjs is a fail-closed policy evaluator only. It does not issue grants, process payments, authenticate users or decide legal rights. It denies unless package provenance, exact licence version and requested permission match.

## Release and payment gates
- Publisher authorship attestation must be confirmed for each package.
- External-use rights and an exact versioned licence must be approved and bundled in each eligible package.
- Rights-owner approval and legal-review references are required before any release asset is published.
- Payment provider selection waits until the seller's legal entity, country, payout eligibility, currencies, tax obligations, merchant-of-record options and refund/chargeback process are confirmed.
- Use hosted checkout, signed webhooks, idempotency and server-side entitlement issuance. Never store card data.

Current status: All ten packages remain All Rights Reserved; no commercial-use, client-delivery, redistribution or resale grant exists.
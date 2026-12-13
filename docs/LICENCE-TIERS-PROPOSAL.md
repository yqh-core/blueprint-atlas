> **HISTORICAL / SUPERSEDED — 2026-12-13.** The owner has confirmed that all Blueprint Atlas products and user-facing features are free. Google organic Search is the primary acquisition channel; SEO itself is not publisher revenue. Do not execute the paid subscription, paid package, checkout, account upgrade, merchant, refund or paid-entitlement recommendations in this historical document. Any free public source distribution still requires rights-holder approval, third-party provenance review and an approved free-use licence under Issue #61. Current policy: [all-free Google Search model](../ALL-FREE-GOOGLE-SEARCH-STRATEGY-2026-12-13.md). Existing unactivated D1/R2/auth code remains inert; do not delete or activate resources from this policy decision.

---

# Proposed Blueprint Atlas Licence Tiers

Status: **Draft proposal — not a grant of rights and not legal advice.**  
Updated: 2026-12-02

The current root `LICENSE` remains All Rights Reserved. This proposal records a commercially useful permission model for owner approval and qualified legal review. It must not be used to imply that any package is currently licensed.

## Recommended rights architecture

Keep copyright ownership with Blueprint Atlas. Grant narrowly scoped, non-exclusive, non-transferable rights by package ID and version. Do not use an OSI open-source licence if the business model depends on restricting redistribution or resale.

| Tier | Intended buyer | Proposed permissions | Explicit exclusions |
|---|---|---|---|
| Personal | Individual maker | Inspect, modify and deploy one personal/non-commercial project | Client work, paid products, resale, redistribution, sublicensing |
| Commercial single-project | Solo founder or company | Modify and deploy one production project, including revenue-generating use | Client delivery, multi-project reuse, source redistribution, template resale |
| Client delivery | Freelancer/consultant | Use in one named client project; modify and deliver the resulting implementation to that client | Reuse across unrelated clients, resale of the source kit, sublicensing, standalone redistribution |
| Agency | Agency/team | Defined number of seats and client projects; internal collaboration and permitted client deliverables | Transfer outside licensed organisation, resale/marketplace listing, source-kit redistribution |
| Extended / OEM | Product vendor | Separately negotiated embedding or redistribution rights for a defined product and distribution model | Any rights not expressly listed in the signed addendum |

## Recommended common terms

- Licence attaches to a specific package ID, semantic version and purchaser/licensee.
- Source access is not a licence. ZIP, Registry and Skill delivery do not change rights.
- Modified project output may be deployed only within the tier's stated project scope.
- The buyer may provide source to employees or contractors only where necessary to exercise the granted rights and subject to confidentiality.
- The buyer may not publish or sell the unmodified kit, a lightly modified template, a competing template bundle or a package mirror.
- No trademark, brand, domain, testimonial, customer data or third-party asset rights are granted unless separately stated.
- Third-party dependencies/assets remain under their own licences.
- Licence duration, perpetual deployment rights, update entitlement, support, refunds, termination and audit provisions must be explicit.
- Agency tier needs seat/project limits and an overage policy; avoid vague "unlimited" promises.
- Client delivery should distinguish delivery of a completed website from transfer of the reusable source kit itself.

## Product and checkout implications

Before a paid checkout exists, each offer must display: included package/version, permitted production projects, client-delivery permission, seats, source access, update window, support scope, prohibited redistribution, refund policy and the exact licence text.

Store a versioned licence identifier with each entitlement. Webhooks must be signed and idempotent. A successful payment alone must not unlock a different package or broader tier.

## Decisions still required from the rights owner

1. Confirm whether Personal may include one deployed public site or only local experimentation.
2. Confirm whether the Commercial tier includes one organisation-owned production site.
3. Confirm the exact number of client projects and permitted client-source handoff under Client Delivery.
4. Set Agency seats/projects and define contractor access.
5. Decide whether updates are perpetual, time-limited or separately purchased.
6. Confirm governing law, seller identity/jurisdiction, tax handling, refund and consumer-rights requirements with qualified counsel.
7. Audit authorship and third-party notices for every package before replacing the current root licence.

Until those decisions and legal review are complete, retain All Rights Reserved and keep all package manifests at `commercialLicense: not granted`.


## Competitor evidence and proposal implications — 2026-12-03

See Competitor licensing and monetization benchmark. Current observations support a simple first commercial offer: one package/version, one commercial project, explicit no-redistribution terms. Client delivery should be a separate permission. Agency permissions should wait until seat/project limits are supportable. Do not copy VibeFather's $9/month or $199 lifetime pricing: its offer bundles a much larger source library, ongoing new templates and API/CLI/MCP access. Relume sells recurring AI generation and per-site hosting, a different value unit. Framer demonstrates a one-project commercial licence with explicit exclusions.

This is a recommended structure only. It does not change the current root LICENSE or grant any rights. Keep All Rights Reserved until the owner approves the exact permissions and qualified legal review is complete.


## Approval record implementation — 2026-12-05

This proposal remains a non-operative draft. The release gate now requires an evidence-backed rights-owner JSON reference under `rights/approvals/`, bound to the exact package source inventory, root/package licence texts, shared assets and per-package entitlement classes. A template and schema exist, but no actual approval record exists. The implementation does not change the root All Rights Reserved licence, package licences or manifest rights. It does not verify an electronic signature or determine legal authority; those remain human/legal review requirements.

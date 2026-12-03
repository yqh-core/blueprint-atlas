# Decision Log

Accepted decisions are recorded here. Revisit only when evidence or constraints change.

## D-001 — Build an independent blueprint platform, not a VibeFather clone

- **Date:** 2026-12-02
- **Decision:** Create Blueprint Atlas as a separate product with original brand, data, prompts and design.
- **Reason:** Competitor learning is useful, copying protected expression is not. The defensible opportunity is linking business context, runnable source and inspectable quality evidence.
- **Consequences:** Original catalog and illustration system; no competitor assets or copied prompt corpus.

## D-002 — Product wedge is evidence-led website blueprints

- **Date:** 2026-12-02
- **Decision:** A blueprint package includes business outcome, audience, conversion path, page map, design system, implementation prompt, source, verification and license.
- **Reason:** Prompt volume and screenshots alone are easy to commoditise.

## D-003 — Start with a static, zero-runtime-dependency MVP

- **Date:** 2026-12-02
- **Decision:** Use browser ES modules, HTML/CSS and Node built-in scripts/tests for the current slice.
- **Reason:** Fast feedback, low infrastructure cost, portable to Cloudflare Pages/Workers, minimal supply-chain dependencies.
- **Tradeoff:** No authentication, server state, AI generation or checkout yet.

## D-004 — No live payment or active price claim in MVP

- **Date:** 2026-12-02
- **Decision:** Show $9/month and $24/month only as hypotheses marked “not yet for sale”.
- **Reason:** No payment-provider, jurisdiction, rights, refund or demand validation has been completed.

## D-005 — Do not claim the starter catalog is verified inventory

- **Date:** 2026-12-02
- **Decision:** The first eight catalog entries are starter specifications and illustrative previews. Detail pages explicitly disclose that no production build or user conversion is claimed.
- **Reason:** Prevent concept visuals being mistaken for working source templates or benchmark evidence.

## D-006 — CI checks deterministic tests/build/smoke before introducing browser tooling

- **Date:** 2026-12-02
- **Decision:** Use Node's built-in test runner and HTTP smoke test as first automated gate; add Playwright and accessibility scanning in Phase 1 when real runnable blueprint packages are built.
- **Reason:** Avoid external dependency and browser-install cost in the zero-dependency first slice. This is an intentional staged quality plan, not a claim that current UI has passed browser E2E or accessibility audit.

## D-007 — GitHub mutation blocked by current connector visibility/capability

- **Date:** 2026-12-02
- **Decision:** Do not claim a remote GitHub repository was created. Prepare a complete local source tree and docs; record exact connector blocker.
- **Reason:** Authenticated GitHub identity is `helloLincoln-cell`; no org or repository is visible to the connector; prior known `yqh-core/dev-tools` and `yqh-core/digimg` lookups returned 404; available GitHub actions do not include repository creation.
- **Next resolution:** Ensure the desired GitHub account/organisation is connected and visible, create the empty `blueprint-atlas` repository using GitHub's normal repository creation UI, then push/import this package and enable CI. Never assume this app connection is the same account as the user's historical `yqh-core` organisation.


## 2026-12-02 — Consolidated feature batches over frequent Actions runs

**Decision:** Keep the current single-job CI topology and reduce remote push frequency through the development process rather than adding workflow complexity.

**Evidence:** The latest exact PR #6 head completed CI in about 64 seconds. A recent Actions snapshot showed multiple runs cancelled on superseded SHAs during rapid branch updates. This is commit/push churn; there is no evidence from this snapshot that runner queue saturation is the primary bottleneck.

**Consequences:**
- Build a complete vertical slice (UI, copy, tests, package metadata, docs, catalogue and smoke routes) before pushing.
- Use one consolidated commit and one PR per feature slice.
- Keep PR-scoped `cancel-in-progress: true`; stale runs should be cancelled.
- Run the full exact-head CI once; inspect only the failed job when red.
- Do not weaken automated coverage or split the small CI pipeline into more workflows without measured need.
- Keep automated evidence distinct from human visual review and real-user evidence.


## D-008 — Feature-level CI batching, not weaker checks

- **Date:** 2026-12-02
- **Decision:** Complete one product vertical slice in one remote Git-data commit before opening its PR; use one exact-head Actions result as the hosted release gate.
- **Reason:** Observed waste came from superseded commits being pushed repeatedly. The single-job pipeline and approximately one-minute runtime do not justify splitting tests or reducing coverage.
- **Consequence:** Keep existing PR and main-push safety triggers until branch protection can be verified. A PR-only workflow is not safe to assume when required checks/branch protection are not visible. Keep concurrency cancellation for stale refs.


## D-009 — Service-site proof and qualification integrity

- **Date:** 2026-12-02
- **Decision:** The Service & Agency package uses fictional concept projects, explicit sample pricing and a local-only enquiry interaction. It must not invent client logos, metrics, testimonials, addresses, credentials or response-time promises.
- **Reason:** Service buyers need relevant proof and a clear next step, but fabricated proof creates legal and trust risk. A starter must demonstrate the information architecture without pretending to be a live agency.
- **Consequence:** Before commercial use, replace every sample with authorised evidence and connect a secure server-side enquiry endpoint with validation, spam controls, privacy notice and response ownership.


## D-010 — Distribution before catalogue expansion

- **Date:** 2026-12-02
- **Decision:** After four complete runnable packages, prioritise reproducible source distribution and prompt-to-demo traceability before adding more catalogue entries.
- **Implementation order:** versioned ZIP + SHA-256 + immutable commit mapping; GitHub Release asset; prototype shadcn GitHub registry for arbitrary file bundles; Agent Skill; remote MCP only after the read-only catalogue and source API are stable.
- **Reason:** More templates without a reliable way to obtain, install, reproduce and trust the source do not close the buyer journey. shadcn's registry supports universal file bundles and direct GitHub registries; VibeFather demonstrates Skill/MCP/CLI distribution.
- **Guardrails:** Pin tags/commits, validate clean-project installs, never silently overwrite files, preserve licence/provenance and do not expose download/install CTAs without a verified release asset.


## D-011 — Validate the package users actually receive

- **Date:** 2026-12-02
- **Decision:** CI packages every runnable blueprint as ZIP + SHA-256, extracts each archive and runs the existing browser acceptance suite against the extracted source. Registry install is validated with a pinned shadcn CLI version in a clean temporary project.
- **Reason:** Testing only repository folders does not prove the downloadable artifact is complete or installable. Source export must be tested as a real delivery format.
- **Consequence:** GitHub Release assets are published only from immutable version tags. No catalogue download CTA until the corresponding asset exists and checksum verification passes.


## D-012 — Commerce starter stops before payment collection

- **Date:** 2026-12-03
- **Decision:** The commerce package demonstrates discovery, variant choice, cart and order summary, then stops at an explicit hosted-checkout boundary.
- **Reason:** A static client cannot authoritatively price orders, reserve stock, calculate taxes or process payments. Collecting raw card details creates unnecessary security and compliance exposure.
- **Consequence:** Production requires server-side catalogue/price/inventory validation, shipping/tax, hosted checkout, signed webhooks, idempotent order creation, refunds, privacy and fulfilment operations. Replace all sample product and policy content with verified business data.


## D-013 — Operations dashboard is an authenticated-workspace pattern, not a marketing page

- **Date:** 2026-12-03
- **Decision:** Promote the operations dashboard concept to a functional admin-console demo with KPI trends, service status, incident triage, detail, local acknowledgement, reports and CSV export.
- **References:** Kiranism's dashboard starter and shadcn admin dashboard patterns for tables, charts, responsive app shells and interaction states.
- **Boundaries:** The package uses fictional sample data. It does not claim auth, tenant isolation, RBAC, monitoring integrations, alert routing or persistence. Production authorization and mutations must be server-enforced.


## D-014 — Booking demo must not imply a confirmed appointment

- **Date:** 2026-12-03
- **Decision:** The local booking demo ends at a clearly labelled request preview, not a success state claiming that an appointment is booked.
- **Reason:** Availability is static sample data. Without a server-side calendar check and atomic slot reservation, claiming a confirmed booking could create false expectations and double-booking risk.
- **Production gate:** IANA time zones, canonical UTC instants, DST handling, live availability, server revalidation, atomic holds, transactional notifications, cancellation/reschedule and payment only if required.


## D-015 — Portfolio case studies must distinguish concept work from client proof

- **Date:** 2026-12-03
- **Decision:** The portfolio package uses fictional concept case studies and labels them explicitly. No client identity, testimonial, award, conversion uplift, revenue or other outcome claim is invented.
- **Reason:** Portfolio credibility depends on verifiable role, context and outcomes. A beautiful case study is not evidence of a commissioned engagement.
- **Production gate:** Replace the sample profile and projects only with work the owner can substantiate and has permission to publish.

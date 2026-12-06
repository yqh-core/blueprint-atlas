# Blueprint Quality Gates

This standard defines what the project means by built, verified and maintained. A badge is a claim; every claim must be backed by an artifact or review record.

## Evidence levels

| Level | Meaning | Minimum evidence |
|---|---|---|
| Concept | An idea or specification, may include illustrative art | Brief, target user and explicit unverified label |
| Built | Source runs and production bundle builds | Source SHA, setup instructions and successful clean build |
| Automated verified | Defined automated checks pass | Build log, unit/E2E results and environment metadata |
| Reviewed | A person checks the actual running build | Dated review checklist, desktop/mobile screenshots and known issues |
| User observed | Real usage has been observed | Defined collection method, consent where needed, cohort window and sample size |

A higher label does not mean commercial success. “Verified” is not a conversion or revenue claim.

## Gate 1 — Brief and business logic

- Audience and primary user problem are clear.
- Desired action and conversion path are explicit.
- Revenue model and pricing/policy assumptions are disclosed.
- Required pages/sections map to user questions and objections.
- No invented proof, users, product capability or market number.

## Gate 2 — Reproducible source/build

- Fresh checkout and clean install succeed.
- Runtime/tool versions and commands are documented.
- Production build exits successfully.
- Required environment variables have safe sample values; no secrets in repository.
- External services are isolated behind adapters with failure behaviour documented.
- Generated artifact and source commit are linked by checksum/manifest.
- The exact packaged `PROMPT.md` bytes match the manifest SHA-256 fingerprint.
- Generation provenance identifies model/provider, coding agent/version, clean-project state and manual changes—or explicitly says `not-recorded`; no prompt-to-demo causation is inferred from a hash alone.

## Gate 3 — Functional user journey

- Main happy path works end to end.
- Every visible control has a meaningful action.
- Loading, success, invalid, empty and failure states are defined.
- Keyboard flow works and focus is visible.
- Deep links, browser refresh and error routes behave sensibly.
- Forms validate; sensitive or payment data is handled only by appropriate providers.

## Gate 4 — Responsive and accessible experience

Baseline viewports: 390×844 phone, 768×1024 tablet and 1440×900 desktop. Add real device checks when product use justifies them.

- No unintended horizontal overflow or clipped essential controls.
- Navigation, content hierarchy and forms remain usable at phone width.
- Text contrast meets WCAG 2.2 AA target; labels and errors are associated correctly.
- Keyboard and reduced-motion behaviour are checked.
- Automated accessibility scan plus manual keyboard review are recorded.
- Screenshots capture the actual running build, with date, viewport and version.

## Gate 5 — Performance, SEO and reliability

- No unnecessary third-party requests or oversized runtime dependencies.
- Images have appropriate dimensions and modern formats.
- Core Web Vitals/Lighthouse are measured on a representative build when suitable.
- Metadata, canonical strategy, crawlable links and status codes are correct.
- Loading and API failure states degrade gracefully.
- Console errors, failed requests and major layout shifts are reviewed.

## Gate 6 — Security, rights and maintainability

- Dependency and license inventory is present.
- Images, fonts, icons, data and source assets have provenance/usage rights.
- API keys and personal data are not embedded in a static client bundle.
- Auth, permissions, rate limits and webhook verification are tested where relevant.
- CSP/security headers and browser permissions are appropriate for the site.
- Support contact, versioning, changelog and known limitations are documented.

## Evidence bundle format

Suggested per-version package:

```text
/evidence/<blueprint-id>/<version>/
  manifest.json
  prompt-fingerprint.json
  generation-record.json
  build.log
  unit-test.log
  e2e-report/
  accessibility-report.json
  performance-report.json
  screenshots/desktop-1440x900.png
  screenshots/mobile-390x844.png
  dependency-license-report.json
  asset-provenance.md
  human-review.md
```

`manifest.json` should include blueprint ID/version, source commit, prompt hash, generation provenance status and any recorded tool/model versions, runtime versions, test date, viewport sizes, test outcomes, artifact checksum and reviewer. If generation history is missing, record `not-recorded` rather than inferring it. Preserve failed runs; do not publish only the best output.

## Comparison and ranking policy

- Same task, prompt, initial files, runtime and acceptance tests for each model/tool.
- Multiple runs for each candidate; choose repeat count based on cost and decision importance (three is a minimum pilot, not a universal statistical guarantee).
- Report sample size, median, spread, failure count, date and constraints.
- Separate automatic measurements from human preference votes.
- Disclose missing data; no model ranking when evidence is incomplete.


## Automated semantic accessibility smoke — 2026-12-03

The full-site Playwright acceptance script checks visible buttons and links for accessible names, form controls for associated labels or ARIA names, images for explicit alt attributes, navigation landmarks for names, one main landmark and one visible H1 on the homepage, modal, runnable detail, concept detail and methodology surfaces. This catches common regressions without adding a third-party runtime dependency. It is not a complete WCAG 2.2 AA audit: colour contrast, screen-reader usability, zoom/reflow and manual keyboard review still require dedicated checks.


## Catalogue content contract — 2026-12-03

The canonical catalogue is also a quality-controlled content model. The `catalog:check` gate runs before release and requires every runnable entry to provide:
- A named buyer/audience, outcome, conversion path and technical stack/runtime.
- A real local demo route and repository source location.
- Feature and page/workflow maps, plus the complete package file inventory.
- Task-oriented quick-start steps and a guided demo walkthrough.
- Explicit technical boundaries and practical troubleshooting.
- Automated evidence wording and the current rights status.

Concept entries must not expose runnable demo/source/package fields. A catalogue count change must update the homepage count, roadmap and browser assertions in the same delivery batch. This is a static content-integrity check; it does not claim that the prose is persuasive or that a package has been human-reviewed.

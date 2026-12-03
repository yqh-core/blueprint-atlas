# Structured Build Pack Builder

Updated: 2026-12-03  
Scope: browser-local Blueprint Atlas feature; no backend or AI inference.

## Status\n\nShipped in PR #33; exact-head CI Run #224 passed. Cloudflare production deployment/online acceptance must be checked separately.\n\n## Purpose

Turn the existing quick brief form into a practical handoff workflow. One set of project inputs produces five connected artifacts that a founder, designer or coding agent can review independently or download as one Markdown file.

## Outputs

1. **Project brief** — brand, website type, audience, primary outcome, revenue model, required features, trust assumptions and open decisions.
2. **Sitemap and page plan** — a type-specific page sequence with the purpose of each page, navigation rules and conversion path.
3. **Design system direction** — audience-appropriate palette, typography, layout and motion guidance, followed by the tokens that should be defined before implementation.
4. **Agent build prompt** — the existing detailed implementation brief, with the selected options and acceptance criteria.
5. **QA and release checklist** — functional, responsive, accessibility, engineering, rights and release checks.

## Product behaviour

- All generation runs in the visitor's browser from local form inputs.
- No account, network request, model call or server-side data storage is involved.
- The output panel uses five labelled buttons; the selected artifact is editable in one text area, and edits are preserved when switching between artifacts.
- Users can copy the selected artifact, copy all five artifacts or download one combined `blueprint-atlas-build-pack.md` file. Edits made in the text area are included in copy and download output.
- Generated content is a starting point. It does not claim to be a validated business plan, complete design, AI-generated output or production implementation.
- Page plans are deterministic templates keyed by website type. Users must review them against the actual product and content.

## Technical contract

- Source of truth: `buildProjectArtifacts(input)` in `src/catalog.mjs`.
- The existing `buildCustomBrief(input)` remains the implementation-prompt generator and is reused as artifact four.
- UI state and tab rendering live in `src/app.js`; the generated text is never inserted as HTML.
- The output is plain Markdown and the download is a client-generated Blob.
- The feature must respect `prefers-reduced-motion`, keyboard focus, labelled controls and narrow viewport layouts.

## Acceptance

- Node tests verify all five artifacts, type-specific page maps, design guidance and empty-input fallbacks.
- Full-site Chromium acceptance verifies all five artifact tabs, active state, expected content, copy-one, copy-all and the combined Markdown download.
- The browser acceptance checks the actual generated file contents, not only the download event.
- No external network request is introduced by the builder.

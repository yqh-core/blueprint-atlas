# Design System — Hookscope Launch Kit

## Art direction
A precise, dark technical workspace: deep green-charcoal surfaces, warm off-white type, acid-lime action color, soft mint success and restrained coral failure. The visual language should feel like a calm observability console, not a generic AI landing page.

This is an original sample direction. Rebrand and retune tokens for each product.

## Tokens
- Background: #101a1d
- Panels: #172427 and #1c2b2e
- Main text: #eef1e9
- Muted text: #9aa9a2
- Accent: #c8f36b
- Success: #78c8a3
- Failure: #f09a78
- Borders: low-opacity pale green
- Typography: system sans for body/display, system monospace for code and metadata; no remote font dependency.

## Layout
- Max content width 1160px.
- Desktop header 78px; mobile header 66px.
- Large outcome-led hero with product narrative and abstract event motif.
- Product preview uses a light console surface against the dark site shell.
- Feature cards are compact and information-dense.
- Quickstart, pricing and changelog share the same navigation and footer.
- Mobile stacks hero, preview panes, cards and pricing into one column.

## Components
- Lime primary button; transparent secondary link.
- Mono uppercase eyebrow labels.
- Product console with event list, status, metadata and JSON payload.
- Code tabs and copy action.
- Pricing cards with an explicit sample-pricing disclaimer.
- Native details/summary FAQ.
- Mobile nav toggle with aria-expanded.
- Toast feedback for copy/replay actions.

## Interaction states
- Event row: default, hover, selected.
- Delivery status: failed (coral), delivered/replayed (mint).
- Replay: local simulated status and incremented attempt count; no network call.
- Code tabs: active/inactive and aria-selected.
- Pricing: monthly/annual sample values.
- Copy: copied or manual-copy fallback toast.
- Navigation: collapsed/expanded mobile menu.

## Accessibility and motion
- Skip link, semantic landmarks, labelled navigation and status role.
- Visible focus ring for keyboard users.
- Native details/summary for FAQ.
- Reduced-motion media query.
- Do not rely on color alone for status; include text labels.

## Responsive targets
- 390×844 mobile.
- 768×1024 tablet.
- 1440×900 desktop.
- No horizontal overflow at any target width.

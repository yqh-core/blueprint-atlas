# Design System — Blueprint Atlas

- **Version:** 0.1
- **Last updated:** 2026-12-02

## Visual intent

The product interface uses a calm, editorial field-notes aesthetic. It should feel like a well-made technical publication or studio reference book, not a generic AI dashboard.

- Warm paper surfaces provide a quieter backdrop for dense technical metadata.
- Deep ink/navy anchors headings, navigation and important controls.
- Coral is reserved for emphasis, active details and directional cues.
- Sage/blue/sand distinguish preview concepts without turning the interface into a loud rainbow catalogue.
- Serif display headings provide character; a clean sans-serif carries interface text; monospaced labels communicate IDs, categories and build metadata.
- Hairline borders, deliberate spacing and restrained transitions provide hierarchy without excessive shadows or glassmorphism.

This is an independent visual direction. Individual blueprint previews must each have their own original design language; the Atlas shell is not meant to dictate every website's aesthetic.

## Core tokens

The current implementation defines CSS custom properties in `styles.css`. Keep color, typography, spacing and shape values centralised rather than scattering one-off values.

| Token role | Current direction | Usage |
|---|---|---|
| Canvas | Warm off-white | Page background |
| Surface | Lighter warm neutral | Cards and forms |
| Ink | Dark blue-grey | Main text and high-priority controls |
| Muted | Slate grey | Explanatory text and secondary metadata |
| Accent | Coral/orange | CTA emphasis and active markers |
| Support | Sage/blue/sand | Blueprint identity and illustration accents |
| Border | Quiet neutral line | Section and card separation |

## Type hierarchy

- Display: large serif for editorial headlines; keep line length short.
- Section headings: responsive scale, clear hierarchy.
- Body: readable sans-serif with generous line-height.
- Metadata: mono, uppercase and letter-spaced; use sparingly, never for long prose.
- Form controls: at least body-size text on mobile; do not sacrifice legibility for visual density.

## Interaction rules

- Primary CTA is visually unmistakable and has a useful destination/action.
- Secondary actions remain quieter but have visible hover/focus states.
- Search, filters and sort stay grouped as one discovery toolset.
- Detail views must expose business context before deep implementation detail.
- Dialogs close predictably, label their title, and preserve keyboard operation.
- Motion is purposeful and disabled/reduced under `prefers-reduced-motion`.
- Mobile navigation is explicit; do not depend on hover-only affordances.

## Preview-card rules

A preview is a small proxy for information architecture and visual mood, not proof that a product works. Cards must include a short description, category and stable ID. Details disclose evidence status. A verified package can show actual screenshots, but should include viewport and test date.

## Future blueprint screenshot art direction

For every published package, capture the real running site at 1440×900 and 390×844. The image should show real content, not a re-created mock. Provide additional captures for menus, forms, cart/booking interactions or error states if those interactions matter to the product. Use consistent browser, zoom, device scale, font loading and fixture data for comparisons.

## Accessibility floor

- Color contrast target: WCAG 2.2 AA for normal text and meaningful UI states.
- All controls are keyboard reachable with visible focus.
- Forms have persistent labels, descriptions and error associations.
- Headings follow a logical structure; icons are decorative unless labelled.
- Images have useful alternative text or empty alt when decorative.
- Dialogs have an accessible name and focus handling.
- Reduced-motion preference is respected.
- Automated axe scans are necessary but do not replace keyboard and screen-reader review.

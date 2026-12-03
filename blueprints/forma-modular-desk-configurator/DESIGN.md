# Design system — FORMA Modular Desk Configurator

## Visual concept
A premium furniture engineering console: warm mineral surfaces, dark graphite structure, precise product labels and a restrained copper signal colour. The interface should feel like a considered product-selection instrument, not a generic SaaS admin template.

## Tokens
- Canvas: warm stone (#f2f0eb)
- Surface: off-white (#fbfaf7)
- Primary ink: graphite (#20262a)
- Muted text: grey-green (#747b7b)
- Divider: mineral grey (#d9d7d0)
- Accent: copper (#c46b47)
- Positive state: muted green (#567c6a)
- Type: system/installed Inter stack for UI; Georgia for editorial display; monospace for IDs and technical labels.

## Layout
- Header with brand, system identifier and integration-notes anchor.
- Intro explains the buyer task and the three-stage workflow.
- Desktop workspace: option builder, large live preview and sticky specification summary.
- Saved variants and comparison follow the main builder.
- Production integration boundary is explicit and separate from the interactive demo.
- Tablet collapses to two columns; mobile stacks preview, builder and summary.

## Components and states
- Select controls: default, focused, disabled and invalid combination.
- Accessory rows: available, unavailable with reason, selected.
- Validation panel: valid or invalid with actionable text.
- Price: itemised line rows, indicative total and not-a-quote label.
- Saved variant cards: local-only notice, remove action, maximum two.
- Comparison table: same/different values, horizontal scroll only inside the table wrapper.
- Export/copy actions: visible success or failure status.

## Interaction principles
- Never silently rewrite a selection to make it valid.
- Explain why a choice is disabled and what the buyer can change.
- Do not display a total for an invalid configuration.
- Use integer minor-unit arithmetic; format currency only at the presentation layer.
- Keep saved snapshots immutable and versioned.
- Respect reduced motion, keyboard use, visible focus and accessible labels.

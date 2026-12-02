# Design System — JSON Workbench

## Intent

A quiet developer utility: fast to scan, comfortable for long code-like text, and explicit about local processing. The visual system should support the task rather than compete with it.

## Tokens

- Paper: `#f5f2eb`
- Panel: `#fffefa`
- Ink: `#20231f`
- Muted: `#70766e`
- Border: `#deded4`
- Coral action: `#c95f49`
- Success: `#456b55`
- Body font: system sans-serif stack
- Code font: system monospace stack
- Radius: 8px controls, 14px panels

## Layout

- Centered content, max width 1180px.
- Desktop: two equal input/output panes.
- Narrow screens: stack panes vertically.
- Toolbar appears before the workspace.
- Status message remains visible after each action.

## Components

- Header with product identity and kit status.
- Single task-focused headline and concise privacy statement.
- Action buttons: primary format, secondary minify/validate/sample/clear.
- Input textarea and read-only output region.
- Live status feedback for success and errors.

## Interaction rules

- Every visible button has a real action.
- Preserve input when formatting fails.
- Announce status changes through an aria-live region.
- Keep keyboard focus visible.
- Do not add network calls, trackers, hidden persistence or remote fonts without an explicit product decision.

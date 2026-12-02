# Build Prompt — JSON Workbench

Build a small, polished JSON utility for developers. Treat the included `DESIGN.md` as the visual and interaction contract.

## User and job

The user is a developer who needs to inspect a JSON payload quickly. Their immediate job is to paste data, detect syntax errors, format it for reading, or minify it for compact transfer.

## Required workflow

1. Paste or type JSON in the input pane.
2. Choose Format, Minify or Validate.
3. Read a clear result or actionable syntax error.
4. Copy the successful result.
5. Load a sample or clear the workspace.

## Requirements

- Use browser-native JSON parsing and serialization.
- Keep all processing local; no API calls, uploads, analytics, account, or persistence.
- Make the input editable and output read-only.
- Support desktop side-by-side panes and narrow-screen stacked panes.
- Provide accessible labels, visible keyboard focus and live status feedback.
- Every visible control must work.
- Do not claim JSON Schema validation; this kit validates JSON syntax only.
- Do not add dependencies unless a documented requirement cannot be met with browser APIs.

## Acceptance criteria

- Valid nested objects and arrays format correctly.
- Minify removes insignificant whitespace without changing JSON values.
- Validate reports valid JSON without changing the source.
- Invalid JSON reports an error and leaves the source intact.
- Empty input produces a helpful message.
- Copy is only offered for an actual result and reports clipboard failure.
- No network request is required for the core workflow.
- Layout remains usable at 390px viewport width.

Before release, run the acceptance checks in a real browser, record browser/version/date and capture desktop/mobile screenshots. Do not mark the kit reviewed or user-observed without that evidence.

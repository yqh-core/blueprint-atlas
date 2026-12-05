# Design system — Fieldnote Offline Worklog

## Art direction

A calm field-operations workspace with forest-green navigation, mineral-paper surfaces, muted sage states and a restrained citrus accent. It feels like a practical mobile work tool rather than a generic admin dashboard.

## Tokens

- Primary canvas: warm mineral paper (`#f4f2ea`).
- Navigation: deep forest ink (`#17251e`) with soft sage text.
- Cards: near-white (`#fffefa`) with low-contrast borders.
- Accent: muted citrus (`#d8ed83`) for primary actions and completed states.
- Alert: warm clay for offline state; do not rely on color alone.
- Typography: system sans-serif for controls and labels; Georgia for editorial headings; system monospace for small operational metadata.

## Layout

- Desktop: persistent left navigation, central task queue and dedicated quick-capture panel.
- Tablet: compact left navigation, main queue and capture panel below.
- Mobile: stacked workspace, compact navigation, full-width task cards and reachable capture form.
- Tasks expose category, date, title, optional context, completion and delete actions.

## Interaction

The primary loop is capture → review → complete. Buttons and form controls are labelled and keyboard accessible. Filter state uses visible selection and `aria-pressed`; completed tasks use strike-through plus an explicit status state. Connection status is announced through a live region. Installation help is available even where the browser does not emit `beforeinstallprompt`.

## PWA behaviour

A versioned Service Worker precaches the local app shell and returns a cached app entry point when offline. IndexedDB persists task records on the current device. The application does not synchronise data, and no remote fonts, assets or APIs are required. A service-worker update is presented as an explicit user action.

## Accessibility and responsive behaviour

Use semantic headings, explicit form labels, visible focus, readable contrast and a reduced-motion media query. Mobile controls retain touch-friendly dimensions. Check the 320px, 390px and desktop layouts for overflow and clipped content.

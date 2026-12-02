# Hookscope — Developer Tool Launch Kit

A multi-page, dependency-free starter website for a webhook inspection/debugging product.

## Included pages
- index.html — product landing page and interactive local event inspector.
- docs/quickstart.html — three-step setup and copyable example commands.
- pricing.html — editable sample plans and monthly/annual toggle.
- changelog.html — sample public release notes.
- styles.css / app.js — original responsive design system and browser interactions.

## Run locally
Open index.html directly in a browser, or serve the package folder:

```bash
python -m http.server 8080
```

Then open http://127.0.0.1:8080.

No build step, API key, account, framework or third-party runtime dependency is required.

## What works
- Select sample webhook events and inspect their JSON payload.
- Simulate a replay and observe the status/attempt count change.
- Switch Node/Python/cURL code examples.
- Copy payloads and code snippets.
- Toggle monthly/annual example pricing.
- Navigate between product, quickstart, pricing and changelog pages.
- Responsive mobile navigation and FAQ disclosures.

## Important limitations
This is a website template, not a working webhook service. The event inspector is a local simulation. It does not receive, persist, sign, retry or transmit webhook events. No backend, auth, database, API, alerting or real payment checkout is included.

All brand names, URLs, sample event payloads, pricing and release notes are placeholders. Replace them with your own product, real limits and verified claims before launch. Never publish sample pricing as an actual offer.

## Rights
See LICENSE.md. Commercial redistribution rights are not granted by this package note.

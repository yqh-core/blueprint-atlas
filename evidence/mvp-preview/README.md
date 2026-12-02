# MVP browser preview evidence

Captured on 2026-12-02 from the working MVP using Playwright + Chromium with the project's HTML, CSS, catalogue module and app module assembled in an in-memory browser harness. This was used because the container's browser policy blocked direct navigation to the local HTTP server. It tests the actual source UI and interactions, but it is not evidence of a deployed website or a production browser-network test.

- `desktop-fullpage-1440w.png`: 1440px-wide full-page desktop capture.
- `mobile-fullpage-390w.png`: 390px-wide full-page mobile capture.
- `methodology-desktop-1440w.png` and `methodology-mobile-390w.png`: the public methodology page at desktop and phone widths.
- `sample-generated-brief.md`: a sample local brief generated from the form using the example brand “Demo Project”.

Verified interactions: initial 8-card catalogue render; search for a technology term; open/close blueprint detail; generate a brief; download the Markdown brief; expand the mobile navigation and the methodology page. The 390px viewport had no horizontal overflow and no page-level JavaScript errors were captured.

Limitations: no real production server, deployment, payment, backend, authenticated user, AI service or external analytics was involved. These screenshots are current MVP previews, not proof that any starter blueprint is a verified production kit.

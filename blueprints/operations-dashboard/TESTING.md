# Automated acceptance

Run `python browser-check.py --output /tmp/operations-dashboard-evidence` after installing Playwright 1.56.0 and Chromium.

Coverage includes initial dashboard render, date-range changes, incident search and severity/status filters, incident detail drawer, acknowledgement state, CSV export, command palette, theme toggle, mobile navigation, 390px overflow and browser page errors. Screenshots are captured for desktop and mobile.

This proves the deterministic demo interactions only. It is not authentication/RBAC verification, live monitoring integration, WCAG conformance, production security or real operational evidence.

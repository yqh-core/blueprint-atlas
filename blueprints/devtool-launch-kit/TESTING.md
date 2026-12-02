# Browser Acceptance Test

Run from the repository root after installing Playwright Chromium:

```bash
python -m pip install playwright==1.56.0
python -m playwright install chromium
python blueprints/devtool-launch-kit/browser-check.py
```

The test starts a local HTTP server and verifies:
- Homepage, quickstart, pricing and changelog routes.
- Event selection and payload updates.
- Simulated replay feedback.
- Node/Python/cURL code tabs.
- Clipboard actions.
- Monthly/annual sample pricing toggle.
- Mobile layout, navigation and horizontal overflow.
- No unexpected external network requests or JavaScript page errors.

The test uses sample data and a clipboard stub. Passing automation does not prove a real webhook backend, production readiness, human visual approval or user demand.

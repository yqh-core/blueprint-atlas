# JSON Workbench verification

Run the browser acceptance test from the repository root:

```bash
python -m pip install playwright==1.56.0
python -m playwright install chromium
python blueprints/json-workbench/browser-check.py
```

The test serves the actual three-file package over loopback HTTP with the same strict same-origin Content Security Policy used by the site. It checks that the external stylesheet and script load, then verifies sample loading, formatting, minification, syntax validation, invalid/empty input, clipboard feedback, clear, keyboard focus, a 390px mobile viewport, external network requests, HTTP failures and JavaScript page errors.

The test stubs clipboard writing so the test does not depend on browser permissions or a real operating-system clipboard. It does not upload or persist input. Browser automation is not a substitute for a human visual review or real-user evidence.

CI installs Chromium and runs this test on pull requests. Evidence level remains automated-verified only after the CI job passes; human review and real-user validation remain separate.

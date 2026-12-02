# JSON Workbench verification

Run the browser acceptance test from the repository root:

```bash
python -m pip install playwright==1.56.0
python -m playwright install chromium
python blueprints/json-workbench/browser-check.py
```

The test opens the standalone HTML in Chromium and checks sample loading, formatting, minification, syntax validation, invalid/empty input, clipboard feedback, clear, keyboard focus, a 390px mobile viewport, external network requests and JavaScript page errors.

The test stubs clipboard writing so the test does not depend on browser permissions or a real operating-system clipboard. It does not upload or persist input. Browser automation is not a substitute for a human visual review or real-user evidence.

CI installs Chromium and runs this test on pull requests. Evidence level remains automated-verified only after the CI job passes; human review and real-user validation remain separate.

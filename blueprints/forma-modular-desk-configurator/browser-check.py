#!/usr/bin/env python3
"""Package-specific acceptance is implemented in the root scripts/browser-check.py suite.

Run from the repository root after installing Playwright 1.56.0 and Chromium:
    python scripts/browser-check.py --output /tmp/blueprint-atlas-evidence

The root suite injects this package's HTML, CSS and browser modules into an isolated
Chromium context and exercises configuration rules, pricing, preview, local save,
comparison, export, accessibility semantics and responsive behaviour.
"""

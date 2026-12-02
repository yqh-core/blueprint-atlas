# Testing and acceptance

Run from the repository root after installing Playwright and Chromium:

    python blueprints/service-agency-leadgen-kit/browser-check.py --output /tmp/service-agency-evidence

The browser suite verifies all seven routes, case-study filtering, package selection, required-field validation, local-only enquiry confirmation, mobile navigation, mobile overflow, browser errors and external requests. It saves desktop and mobile screenshots when an output directory is supplied.

Automation does not establish design quality, accessibility conformance, buyer comprehension, legal correctness or commercial demand.
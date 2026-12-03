# Testing and acceptance

## Node unit tests
Run from repository root with npm test. Dedicated configurator-core tests cover:
- default configuration validity;
- wide-top/frame compatibility;
- monitor-arm width and drawer-depth constraints;
- integer-minor-unit itemised price arithmetic;
- deterministic, versioned configuration snapshots;
- field-level comparison output;
- unknown option rejection and invalid-price prevention.

## Chromium browser acceptance
Run python browser-check.py from this package folder (or use the extracted package step in CI). It starts a local HTTP server and runs the real package files in Chromium. The root scripts/browser-check.py also checks the integrated demo and detail route. Acceptance covers:
- initial default state and accessible controls;
- width/frame incompatibility and recovery;
- dependent accessory availability;
- live SVG material/frame/accessory updates;
- price updates and invalid-state suppression;
- saving two variants and comparison;
- JSON/text export and clipboard feedback;
- reset behaviour, page errors and 390px mobile overflow.

## Limitations
Automated acceptance is not a WCAG conformance audit, human visual approval, manufacturing validation, supplier quote, security review or evidence of real buyer demand.

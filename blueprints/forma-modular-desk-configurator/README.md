# FORMA Modular Desk Configurator

A browser-only product configurator reference for a premium modular desk system. It demonstrates real option selection, compatibility rules, live SVG preview, itemised indicative pricing, local variant comparison and versioned configuration export.

## Run locally

~~~bash
python -m http.server 8080
~~~

Open http://127.0.0.1:8080. No package installation, build step, account, API key or external service is required.

## What works

- Select tabletop material, width, depth, frame type, frame finish and accessories.
- See incompatible choices disabled with an explanation; invalid combinations are never silently corrected.
- Watch the SVG desk preview update as the configuration changes.
- Review itemised pricing calculated in integer minor currency units.
- Save up to two variants in this browser, compare their specifications and remove saved variants.
- Export a versioned JSON configuration or a human-readable text specification; copy JSON when clipboard access is available.
- Reset to the default configuration without deleting saved variants.

## Boundaries

Catalogue entries, dimensions, prices and compatibility rules are illustrative. This is not a supplier quote, stock check, manufacturing drawing, order, reservation or checkout. Local saved variants stay in browser storage and do not sync. There is no account, cloud persistence, inventory, PIM/BOM, tax, shipping, payment, order or fulfilment backend.

## Before production

Connect a server-authoritative catalogue and SKU map; validate compatibility and pricing on the server; integrate inventory, PIM/BOM, tax, shipping and order APIs; use hosted checkout and signed webhooks; define cancellation/refund, privacy, retention and support workflows. Never trust a browser-calculated total as an order amount.

## Verification

The package core is covered by Node tests in the repository test suite. Run python browser-check.py from this folder to verify the real package in Chromium. The root browser suite also verifies the integrated product detail route and the complete configure → validate → price → preview → save/compare → export journey, keyboard semantics and mobile layout. Automated tests are not human visual review or evidence of buyer demand.

## Rights

All Rights Reserved. No external-use, commercial, client-delivery, redistribution or resale permission is granted.

# FORMA Objects Commerce Storefront

A responsive, browser-only ecommerce starter for a small direct-to-consumer catalogue.

## Run
From this folder run `python -m http.server 8080` and open `http://127.0.0.1:8080`.

## Includes
Six sample products; collection filters; price sorting; finish variants; cart drawer; quantity updates; subtotal; delivery and returns guidance; responsive layouts.

## Boundaries
Product data and prices are fictional samples. Cart state is in memory and resets on reload. No inventory, tax, shipping calculation, account, order API, refund or payment backend exists. Artwork is CSS illustration, not product photography. Checkout only explains the integration boundary and never collects card data.

## Before production
Use server-authoritative product, price and inventory data; calculate tax and shipping server-side; use hosted checkout; verify signed webhooks; create orders idempotently; publish approved policies; test fulfilment and refunds.

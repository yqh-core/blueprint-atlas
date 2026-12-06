# 2026-12-06 — Provider-neutral payment webhook ingress

## Delivered
- A pending order can be bound once to provider, provider account, test/live environment and provider checkout identity.
- The checkout identity is immutable after binding. Composite lookup resolves only to the server-owned order.
- Payment event metadata carries provider account and environment; a database insert trigger requires a matching order checkout binding.
- The generic ingress bounds request size and invokes an injected signature verifier on exact raw bytes before event normalization.
- It checks signed timestamp replay tolerance, provider account and environment against trusted server configuration.
- It ignores payload-supplied internal order IDs and resolves only by provider checkout identity.
- Captured amount/currency are checked against immutable order pricing. Only raw-body SHA-256 and normalized event fields are persisted.
- Duplicate delivery remains idempotent; changed event identity is rejected.

## Automated contract coverage
Valid signature ordering, invalid signature, stale timestamp, account/environment mismatch, payload order-ID spoofing, amount/currency mismatch, duplicate delivery, changed event identity, authentic unsupported events, method and request-body bounds.

The HMAC fixture is synthetic. It tests the adapter boundary; it is not a real payment gateway or provider sandbox integration.

## Not activated
No provider SDK or production signature protocol, production secret, checkout/webhook Worker route, production D1 migration/binding, login provider, settlement endpoint, commercial licence, paid download or public source delivery is enabled. The ingress records a verified event as received and does not grant access.

Automated checks are not provider compatibility, legal authorization, seller readiness, customer demand or revenue proof.

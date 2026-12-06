# 2026-12-06 — Verified commerce event dispatcher

## Scope

The provider-neutral ingress added in PR #88 persists a cryptographically verified, normalized event in `received` state. This batch adds the missing server-side dispatcher that connects those persisted events to the existing atomic commerce lifecycle. It is a library only: no Worker route, production D1 binding or migration, provider SDK, secret or public checkout is added.

## Delivered in this batch

- Reads only persisted payment-event identity and the linked server-owned order; rechecks provider, provider account, test/live environment and immutable checkout binding before processing.
- Routes `payment.succeeded` only to `settleVerifiedPaidOrder()`, which atomically updates the order, finalizes the event, inserts the exact-scope entitlement and writes the settlement receipt.
- Requires the grant and package manifest to match the immutable order snapshot. The settlement repository still requires confirmed publisher attestation and explicitly granted external/commercial rights.
- Routes refund, dispute and chargeback events only to `applyVerifiedCommerceLifecycleEvent()`, preserving its transactional order/grant/audit/outbox behavior.
- Derives deterministic audit/outbox IDs from provider + event ID so retries cannot create duplicate lifecycle side effects.
- A processed success event is considered duplicate only when its settlement receipt, event grant and grant/order linkage agree.
- Unknown event types, mismatched provider context, missing settlement data and unapproved rights fail closed; no invalid transition is silently marked processed.

## Automated tests added

- Successful paid event reaches the existing atomic settlement and emits one grant/receipt.
- Reprocessing a settled event is idempotent and does not rebuild or issue another grant.
- Wrong provider-account context does not invoke the settlement resolver or mutate the event.
- Unapproved rights leave the event `received`, order pending and grant ledger unchanged.
- Refund event uses the atomic lifecycle, creates a single audit/outbox pair and remains idempotent on replay.
- Unsupported events stay in `received` for operator review.

All tests use synthetic SQLite/D1 contracts. They do not represent an actual payment-provider sandbox, legal permission or live payment.

## Not activated

No real provider adapter or SDK, production secret, checkout endpoint, Worker webhook route, production D1 migration/binding, identity provider, R2 binding, customer account route, grant, paid download or commercial licence is activated. All 11 runnable packages remain All Rights Reserved pending genuine rights-owner approval.

## Next gated stages

1. Select a real provider only after seller legal entity, supported payout jurisdiction, account owner, tax/consumer obligations and payment method are confirmed.
2. Add its official signature verifier and sandbox fixture suite; do not replace the synthetic test adapter with pretend provider evidence.
3. After rights approval, add the SKU/manifest resolver and account/customer surfaces; deploy only after migration, identity and private-delivery rollout gates are approved.

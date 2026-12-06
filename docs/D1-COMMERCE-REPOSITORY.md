# D1 commerce repository boundary

**Status:** isolated persistence adapter; no production D1 binding or commerce route is configured.  
**Migration:** `migrations/0001_commerce_ledger.sql` (still unapplied in production).

## Responsibilities

`lib/d1-commerce-repository.mjs` is a provider-neutral persistence boundary over the Cloudflare D1 prepared-statement API. It provides:

- immutable, server-priced order snapshots and order lookup;
- idempotent normalized payment-event insertion keyed by provider/event ID, with digest/identity collision detection;
- one-way payment-event finalization (processed, ignored or failed);
- explicit order lifecycle transitions, including refund and dispute handling;
- entitlement grant persistence only when the supplied package manifest matches the grant and carries confirmed publisher attestation, granted external-use rights and the exact licence version;
- a second database-level guard requiring a paid order with matching licensee/package/version/licence scope;
- a third database-level guard requiring any persisted payment reference to identify a processed event for that same order;
- grant status suspension, reactivation and revocation without mutating the immutable grant scope.

The migration also enforces legal state transitions with SQLite triggers so callers cannot bypass the repository helper and silently reopen terminal payment events or revoked grants.

## Trust boundaries

The adapter does **not**:
- verify a payment-provider webhook signature or replay window;
- create checkout sessions or determine a price/SKU from browser input;
- authenticate a user or establish the licensee ID;
- establish that a publisher attestation is legally genuine;
- select or call a payment provider;
- enable a production D1 binding, R2 bucket, Worker route or paid download.

A future webhook handler must verify the provider signature over the raw request body before calling the normalized event persistence functions. The raw body and secrets must not be persisted. Order creation must use a server-controlled SKU/price map. Grant creation must load the canonical package manifest and independently re-check the signed rights approval before supplying it to the repository.

## Validation

The Node test suite exercises the repository against an in-memory SQLite database using the same migration and D1-compatible prepared-statement contract. It covers duplicate events, event identity collisions, invalid snapshots, state transitions, paid-order grant constraints, rights approval gating, processed-event linkage and grant revocation.

The migration remains unapplied in production until the seller/legal and rights-owner gates are independently resolved. No checkout, customer grant, source artifact or paid entitlement is active.


## Database-enforced settlement commit receipt

A D1 batch transaction does not roll back merely because a guarded statement affects zero rows. The atomic settlement batch therefore ends with an insert into `commerce_settlement_receipts`. Its `BEFORE INSERT` trigger requires the exact paid order, processed provider event and matching immutable grant, including provider/event reference and package/licence scope. If the grant insert returned zero rows or any earlier guard failed, receipt insertion raises a SQL error and the complete D1 batch rolls back. The receipt is unique by provider/event and order, references the immutable grant, and is append-only.

The duplicate-settlement path now requires the receipt and compares the entire immutable grant scope—not only grant/order/account IDs—before reporting an idempotent success. A replay that tries to alter permissions, project/seat scope, versions or expiry cannot be reported as a successful duplicate.

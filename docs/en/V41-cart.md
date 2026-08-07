---
version: V41
title: Cart
locale: en
status: implementation-ready
---
# Cart
## Scope / non-goals
Own guest/authenticated carts, line pricing snapshots, merging, and reservation intent. Excludes payment capture, order fulfillment, and durable stock deduction.
## Actors
Shopper, Cart API, Pricing, Inventory, Promotion, Support.
## Lifecycle / state machine
`ACTIVE -> LOCKED -> CONVERTED | EXPIRED`; `LOCKED -> ACTIVE` on checkout cancellation. Line changes use optimistic version checks.
## Requirements
- **CART-001** Create/retrieve a cart by opaque ID; retries with the same idempotency key return the original result.
- **CART-002** Add, update, and remove lines atomically against `cart_version`; stale writes return `409`.
- **CART-003** Reprice products, promotions, tax estimates, and currency on every material mutation.
- **CART-004** Merge guest and account carts deterministically, deduplicating SKU/options and respecting quantity limits.
- **CART-005** Validate inventory at mutation and checkout lock; concurrent reservations use inventory-side compare-and-set, never oversell.
- **CART-006** Expire abandoned carts and release reservations through idempotent jobs and events.
## Invariants
Quantities are positive integers; one currency per cart; totals equal persisted line components; converted carts are immutable; reservation quantity never exceeds cart quantity.
## API / data impact
`POST /carts`, `GET/PATCH /carts/{id}`, `POST /carts/{id}/merge|lock`. Store cart, line, adjustment, version, expiry, reservation reference, and idempotency record. Publish `CartLocked`, `CartExpired`, `CartConverted`.
## Security / privacy
Authorize account carts; bind guest access to high-entropy tokens; rate-limit mutations; minimize and encrypt customer identifiers; redact tokens and line notes from logs.
## Observability
Measure mutation latency/errors, conflicts, merge outcomes, repricing drift, reservation failures, abandonment, and expiry lag; trace dependency calls by cart ID.
## Failure handling
Rollback atomic mutations; return actionable stock/price conflicts; use bounded retries with jitter; dead-letter failed expiry events; recover locks by lease timeout.
## Testing
Unit-test totals and merges; contract-test dependencies; property-test invariants; load-test hot SKUs; race-test concurrent updates/reservations; replay duplicate commands.
## Measurable acceptance criteria
P95 mutation <300 ms excluding dependencies; 99.9% monthly availability; zero duplicate lines after identical retries; zero oversells in concurrency tests; expired reservations released within 5 minutes in 99.9% of cases.

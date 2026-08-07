---
version: V42
title: Checkout
locale: en
status: implementation-ready
---
# Checkout
## Scope / non-goals
Orchestrates cart validation, address, delivery, tax, consent, and order submission. It does not capture funds or fulfill orders.
## Actors
Shopper, Checkout API, Cart, Inventory, Pricing/Tax, Payment, Order.
## Lifecycle / state machine
`DRAFT -> VALIDATING -> READY -> SUBMITTING -> COMPLETED`; failures return to `DRAFT`, abandonment becomes `EXPIRED`.
## Requirements
- **CHECKOUT-001** Create one checkout per cart/version and return the prior resource for duplicate idempotency keys.
- **CHECKOUT-002** Validate address, delivery eligibility, totals, currency, consent, and inventory before `READY`.
- **CHECKOUT-003** Revalidate price and stock at submission under a versioned cart lock.
- **CHECKOUT-004** Reserve inventory and create the order through a saga with compensating release.
- **CHECKOUT-005** Submit exactly one logical order despite concurrent clicks, retries, or timeout ambiguity.
- **CHECKOUT-006** Expose field-level recoverable errors without leaking internal/provider data.
## Invariants
One checkout references one immutable cart version; accepted totals equal order totals; completion has exactly one order ID; expired sessions cannot submit.
## API / data impact
`POST /checkouts`, `PATCH /checkouts/{id}`, `POST /checkouts/{id}/validate|submit`. Persist steps, versions, consent evidence, totals, expiry, idempotency key, order/reservation references.
## Security / privacy
Encrypt addresses, authorize ownership, tokenize payment references, apply CSRF/rate limits, minimize retention, and audit consent changes.
## Observability
Track funnel conversion, step latency, validation reasons, lock conflicts, saga compensation, dependency errors, and duplicate suppression.
## Failure handling
Use time-bounded calls, durable saga state, safe retry, inventory release, payment-status reconciliation, and user-resumable drafts.
## Testing
Unit, contract, saga fault-injection, duplicate/reordered event, concurrent submit, accessibility, localization, and end-to-end tests.
## Measurable acceptance criteria
P95 validation <1 s; 99.9% duplicate submissions produce one order; 100% failed sagas release reservations within 5 minutes; checkout error rate <0.5%.

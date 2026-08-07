---
version: V43
title: Order Lifecycle
locale: en
status: implementation-ready
---
# Order Lifecycle
## Scope / non-goals
Owns order state, lines, allocation, cancellation, and domain events; excludes payment processing and carrier execution.
## Actors
Customer, Order service, Inventory, Payment, Fulfillment, Support.
## Lifecycle / state machine
`PENDING_PAYMENT -> CONFIRMED -> ALLOCATED -> FULFILLING -> COMPLETED`; allowed exits are `CANCELLED`, `ON_HOLD`, and line-level `RETURNED`.
## Requirements
- **ORDER-001** Create an order once per checkout idempotency key and immutable commercial snapshot.
- **ORDER-002** Enforce a transition matrix with actor, reason, expected version, and audit record.
- **ORDER-003** Allocate inventory atomically per SKU; concurrent commands use optimistic locking and deterministic compensation.
- **ORDER-004** Consume payment/inventory events idempotently using inbox records and publish via transactional outbox.
- **ORDER-005** Permit cancellation only for eligible quantities and coordinate refund and stock release.
- **ORDER-006** Provide customer/support timelines derived from authoritative events.
## Invariants
Line totals reconcile to order total; fulfilled/cancelled/returned quantities never exceed ordered; terminal transitions never regress; each external reference is unique.
## API / data impact
`POST/GET /orders`, `POST /orders/{id}/transitions|cancel`. Persist snapshots, line quantities, state/version, event/audit, inbox/outbox, idempotency records.
## Security / privacy
Object-level authorization, support RBAC, encrypted PII, redacted events, immutable audit, retention/deletion policy.
## Observability
State age, transition failure/conflict, allocation latency, event lag, stuck orders, reconciliation drift, and compensation outcomes.
## Failure handling
Reject stale commands with `409`; retry idempotent consumers; quarantine poison events; reconcile payment/inventory; alert on stuck states.
## Testing
Transition/property tests, concurrent allocation/cancel races, event replay, saga fault injection, reconciliation, authorization, and load tests.
## Measurable acceptance criteria
Zero duplicate orders in retry tests; zero oversell in 10k concurrent allocation runs; 99.9% events published within 60 s; stuck confirmed orders detected within 5 min.

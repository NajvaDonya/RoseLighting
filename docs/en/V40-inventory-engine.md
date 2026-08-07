---
id: V40
title: Inventory Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V40-inventory-engine.md"
---
# Inventory Engine
## Scope and non-goals
Defines stock ledgers, locations, availability, reservations, commits/releases, adjustments, transfers, and reconciliation. Procurement planning, warehouse robotics, and accounting valuation are excluded.
## Actors
Customer, dealer, checkout/order service, warehouse operator, inventory administrator, variant service, and auditor.
## Domain model and lifecycle
`StockLedger`, `StockMovement`, `Availability`, `Reservation`, `Location`, and `Transfer`. Reservation moves `pending → held → committed|released|expired`; transfer moves `planned → in-transit → received|canceled`.
```mermaid
sequenceDiagram
  Order->>Inventory: reserve SKU/location/qty + key
  Inventory->>Inventory: lock/validate available
  Inventory-->>Order: hold + expiry
  Order->>Inventory: commit hold
  Inventory->>Inventory: append movements
  Inventory-->>Order: committed exactly once
```
## Functional requirements
- **V40-FR-01** Every quantity change shall append an immutable movement with SKU, location, quantity, reason, actor/source, and key.
- **V40-FR-02** Availability shall equal on-hand minus active holds and configured safety stock under a declared consistency model.
- **V40-FR-03** Reservation shall atomically prevent oversell, expire automatically, and be idempotent by order/line key.
- **V40-FR-04** Commit and release shall be mutually exclusive terminal operations and safe to retry.
- **V40-FR-05** Adjustments shall require reason, permission, evidence, and approval above configured thresholds.
- **V40-FR-06** Transfers shall debit source and credit destination through traceable in-transit movements.
- **V40-FR-07** Reconciliation shall compare ledger projections to physical/external counts and produce reviewed corrections.
- **V40-FR-08** Availability changes shall emit ordered versioned events and support snapshot rebuild.
## Business invariants
Ledger movements are immutable; committed/released holds never reopen; available quantity cannot fall below allowed oversell floor; movement sums reproduce on-hand; one idempotency key has one semantic result; location/SKU scope is explicit.
## API and data impact
Provide availability, reserve/extend/commit/release, movement, adjustment, transfer, snapshot, reconciliation, and event APIs. Partition ledgers by SKU/location and store sequence/version, hold expiry, and source references.
## Security and privacy
Enforce warehouse/location permissions, bind service identities, require maker-checker for large adjustments, audit all mutations, prevent quantity tampering, redact supplier references, and sign external feeds.
## Reliability and observability
Track reservation latency/conflicts, oversell attempts, hold expiry lag, ledger/projection drift, negative stock, transfer age, event lag, and reconciliation variance. Use transactional ledger writes, outbox, and repairable projections.
## Failure modes
Concurrent reserve grants only available capacity; duplicate commit returns original; expired hold cannot commit without new reservation; event outage retries from outbox; transfer loss requires exception adjustment; corrupt projection rebuilds from ledger.
## Tests
Property-test conservation; stress concurrent reserves; test idempotency, expiry races, commit/release exclusion, adjustment approval, transfers, event ordering/replay, reconciliation, projection rebuild, isolation, and disaster recovery.
## Measurable acceptance criteria
- **V40-AC-01** Zero oversell beyond configured floor in concurrency tests.
- **V40-AC-02** p99 reservation latency is ≤250 ms at target contention.
- **V40-AC-03** Ledger replay reproduces 100% of sampled on-hand balances.
- **V40-AC-04** 99.9% of availability events reach consumers within 10 seconds.

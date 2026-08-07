---
id: V11
title: "Inventory Foundation"
locale: en
status: baseline
owner: Inventory
version: 1.0.0
counterpart: "../fa/V11-inventory-foundation.md"
---
# V11 — Inventory Foundation
## Purpose/scope/actors
Own warehouse balances, reservations, movements, adjustments, and availability; forecasting is out. Commerce reserves/releases; operators adjust with reason; Ordering consumes.
## Requirements/rules
- **DOM-11-FR-001:** Reserve, release, consume, and adjust MUST be atomic, idempotent, and ledger-backed.
- **DOM-11-FR-002:** Reservations MUST expire by policy and publish state changes.
- **DOM-11-BR-001:** `available = onHand - activeReservations`; neither on-hand nor available may violate approved nonnegative policy.
## Data/API/security/observability
Unique warehouse/variant balance and immutable movement ledger; scoped adjustment permission and audit. Monitor contention, reservation age, drift, oversell, queue lag, and command percentiles.
## Failure/verification
Concurrent shortage rejects safely; expiry job replay is harmless; external mismatch enters reconciliation; adjustment error uses reversal. Verify DB concurrency, property invariants, job replay, and ledger reconciliation.
## Acceptance
- **DOM-11-AC-001:** 1,000 concurrent purchase trials cause zero oversell/negative balance.
- **DOM-11-AC-002:** Ledger-derived balances reconcile exactly to stored balances after each test batch.
## Dependencies/traceability
V03, V09–V10, V14, V17. FR-001→concurrency/ledger; FR-002→expiry replay.

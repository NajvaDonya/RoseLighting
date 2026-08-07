---
id: V03
title: "Database Design and ERD"
locale: en
status: baseline
owner: Data Architecture
version: 1.0.0
counterpart: "../fa/V03-database-design-and-erd.md"
---

# V03 — Database Design and ERD

## Purpose, outcomes, and scope
Define authoritative relational ownership, invariants, indexing, and safe evolution for Identity, Catalog, Pricing, Inventory, Commerce, Ordering, Fulfilment, Content, AI, and Platform. Search/analytics projections and physical tuning beyond measured needs are out of scope.

## Actors
Application use cases transact through owned repositories; migration jobs evolve/backfill schemas; analysts consume governed projections; operators restore and diagnose; no module reads another module's tables directly.

```mermaid
erDiagram
  USER ||--o{ ORDER : places
  CATEGORY ||--o{ PRODUCT : classifies
  PRODUCT ||--|{ PRODUCT_VARIANT : has
  PRODUCT_VARIANT ||--o{ INVENTORY : stocked
  WAREHOUSE ||--o{ INVENTORY : contains
  CART ||--o{ CART_ITEM : contains
  ORDER ||--|{ ORDER_ITEM : snapshots
  ORDER ||--o{ PAYMENT : attempts
  ORDER ||--o{ SHIPMENT : fulfills
  USER ||--o{ VISUALIZER_PROJECT : owns
  VISUALIZER_PROJECT ||--o{ AI_RUN : executes
```

## Functional requirements
- **PRD-03-FR-001:** Business tables MUST use UUID keys, UTC audit timestamps, explicit status, and version where concurrent editing is possible.
- **PRD-03-FR-002:** Category cycles, negative on-hand stock, duplicate SKU/provider event, and invalid lifecycle transitions MUST be rejected by constraints plus application policy.
- **PRD-03-FR-003:** Order lines and financial records MUST preserve immutable commercial snapshots; corrections use reversal/adjustment entries.
- **PRD-03-FR-004:** Migrations MUST follow expand/migrate/contract with resumable metered backfills and forward recovery.

## Business rules
- **PRD-03-BR-001:** Available stock equals on-hand minus active reservations and cannot be negative.
- **PRD-03-BR-002:** Product publication requires active category, sellable variant, media, and valid price.
- **PRD-03-BR-003:** Foreign-key deletion defaults to `RESTRICT`; soft delete applies only where restoration has a use case.

## Data/API/security/observability
PII classification controls column access, encryption, retention, and anonymization. Query APIs use allow-listed stable sorting and unique tiebreakers. Every index supports a named query and is validated using `EXPLAIN (ANALYZE, BUFFERS)` on production-like volume; speculative indexes are prohibited. Observe slow-query percentiles, lock waits, pool saturation, replication lag, dead tuples, migration progress, and constraint failures without logging sensitive values.

## Failure modes and verification
Deadlock retries only whole idempotent transactions; lock-risk migration is paused; duplicate callbacks hit unique keys and replay prior outcome; failed backfills resume from checkpoints; restore validates application invariants. Verify schema constraints, concurrent reservation/property tests, migration rehearsal, query plans, PITR restore, retention deletion, and cross-module access checks.

## Measurable acceptance criteria
- **PRD-03-AC-001:** On a production-like dataset, named critical queries meet documented p95/p99 budgets with no sequential scan on tables above the approved threshold unless plan review accepts it.
- **PRD-03-AC-002:** 100 concurrent reservation trials never produce negative available stock or oversell.
- **PRD-03-AC-003:** Each migration records lock estimate, batch/rate controls, resumability, backup check, and rehearsal; rollback or forward-recovery reaches a consistent schema within its runbook RTO.
- **PRD-03-AC-004:** Quarterly restore proves declared RPO/RTO and reconciles order/payment/inventory invariants with zero unexplained mismatch.

## Dependencies and traceability
Depends on V02, domain policies V09–V14, security V15, and recovery V16–V17. FR-001/002→schema/concurrency tests; FR-003→ledger tests; FR-004→migration rehearsal. Schema exceptions require ADRs.

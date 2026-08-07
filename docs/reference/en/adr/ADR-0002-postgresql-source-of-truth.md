---
id: ADR-0002
locale: en
status: accepted
---
# ADR-0002: PostgreSQL Source of Truth
## Context and decision
Orders, prices, identity references, and transitions require durable constraints and transactions. PostgreSQL is authoritative; Redis, Elasticsearch, CDN, and queues are derived or transport systems.
## Consequences
Transactions write aggregates and outbox together. Derived stores must rebuild, tolerate duplicate events, expose freshness, and never authorize durable state. This adds replication/reindex work but gives one reconciliation point. PITR, constraints, isolation tests, and restore exercises verify the decision.

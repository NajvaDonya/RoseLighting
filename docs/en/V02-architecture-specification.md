---
id: V02
title: "Architecture Specification"
locale: en
status: baseline
owner: Architecture
version: 1.0.0
counterpart: "../fa/V02-architecture-specification.md"
---

# V02 — Architecture Specification

## Purpose, outcomes, and scope
Establish deployable boundaries that favor correctness and evolvability. Phase 1 is a TypeScript monorepo: Next.js website/admin, NestJS modular monolith, PostgreSQL authoritative storage, Redis ephemeral cache/coordination, and BullMQ asynchronous execution. Microservice extraction is out of scope until measured scaling, isolation, or team-autonomy pressure exists.

## Actors
Web/admin clients call published API contracts; bounded-context modules own use cases and tables; workers consume versioned jobs/events; providers are isolated by adapters; operators deploy and recover through runbooks.

```mermaid
flowchart LR
  Web[Next.js Website] --> API[NestJS API]
  Admin[Next.js Admin] --> API
  API --> PG[(PostgreSQL)]
  API --> Redis[(Redis)]
  API --> Outbox[(Outbox)]
  Outbox --> Workers[BullMQ Workers]
  Workers --> Providers[External Providers]
```

## Functional requirements
- **PRD-02-FR-001:** Each bounded context MUST own domain, application, infrastructure, presentation, and persistence boundaries.
- **PRD-02-FR-002:** Cross-context collaboration MUST use application interfaces, published queries, or versioned domain events, never direct table access.
- **PRD-02-FR-003:** Durable side effects MUST use transactional outbox plus idempotent consumers.
- **PRD-02-FR-004:** Authentication-sensitive data MUST NOT enter shared Next.js or Redis caches.

## Business and architecture rules
- **PRD-02-BR-001:** PostgreSQL is authoritative; Redis/search/analytics projections are rebuildable.
- **PRD-02-BR-002:** Domain code imports no framework/ORM; application use cases own authorization and transaction boundaries.
- **PRD-02-BR-003:** Services are extracted only through an ADR with measured benefit, contract, data ownership, failure model, and migration plan.

## Data/API/security/observability
UUIDs and UTC timestamps are standard; module-owned schemas enforce foreign keys and optimistic versions. OpenAPI is contract source; breaking changes need compatibility strategy. Trust boundaries cover browser, API, DB, Redis, workers, object storage, and providers. Trace/correlation context crosses HTTP, SQL, queue, and provider calls. Journey SLOs use p50/p95/p99 and error-budget burn, not a universal latency claim.

## Failure modes and verification
Redis loss degrades performance, not correctness; queue duplicates are deduplicated; unavailable providers trigger timeout/circuit/bounded retry; partial deployment preserves backward compatibility; migration failure uses forward recovery. Verify dependency rules, architecture tests, outbox crash/replay tests, cache-loss drills, contract tests, migration rehearsal, and production-like load tests.

## Measurable acceptance criteria
- **PRD-02-AC-001:** Static dependency checks report zero prohibited cross-context or domain-to-framework imports.
- **PRD-02-AC-002:** In 10,000 injected worker crashes/replays, every accepted event produces exactly one business effect and remains traceable.
- **PRD-02-AC-003:** Redis deletion during load causes no durable-data loss or authorization bypass and restores ≥95% baseline throughput within 15 minutes.
- **PRD-02-AC-004:** Every production component exposes readiness/liveness, ownership, dashboard, alert, and runbook before launch.

## Dependencies and traceability
Depends on V01, V03, V05, V15–V17 and ADRs for modular monolith, PostgreSQL authority, and API-first delivery. FR-001/002→dependency tests; FR-003→outbox integration suite; FR-004→cache security tests.

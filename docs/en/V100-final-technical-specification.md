---
id: V100
title: Final Technical Specification
locale: en
status: baseline
counterpart: ../fa/V100-final-technical-specification.md
---

# Final Technical Specification

## Scope and non-goals
Consolidates the delivery baseline for Rose Commerce Platform (RCP): modular NestJS monolith, Next.js website/admin, PostgreSQL as truth, API-first interfaces, rebuildable derived stores, and operated production. It does not override approved ADRs or product policy. Multi-tenancy is out of scope for Phase 1.

## Requirements
- **V100-REQ-001:** The system MUST implement versioned OpenAPI contracts, validated inputs, stable errors, idempotent mutations, and locale parity.
- **V100-REQ-002:** PostgreSQL MUST own transactional truth; Redis, search, CDN, and queues MUST remain rebuildable or safely degradable.
- **V100-REQ-003:** Every critical flow MUST enforce RBAC authorization, audit privileged actions, and meet documented SLOs.
- **V100-REQ-004:** Delivery MUST use tested migrations, immutable artifacts, progressive release, monitoring, backup, and rehearsed recovery.

## Invariants
Money uses integer minor units and currency; IDs are opaque UUIDs; timestamps are UTC; state transitions are validated; English/Farsi requirement IDs match; inventory cannot go negative.

## Security
Apply defense in depth: OTP/JWT auth, least privilege RBAC, encryption in transit, managed secrets, OWASP controls, supply-chain verification, data minimization, and incident response.

## Observability
Correlate metrics, logs, and traces by request/event ID; own SLOs for browse, cart, checkout, background jobs, and platform dependencies.

## Failure modes
Dependencies use timeout, retry budget, circuit breaker, backpressure, and explicit degraded behavior. No fallback may weaken authorization or invent durable success.

## Tests
Gate delivery with static, unit, integration, contract, E2E, accessibility/RTL, performance, security, migration, restore, and resilience tests.

## Acceptance criteria
- **V100-AC-001:** All V01–V100 locale pairs, requirement IDs, and local links pass documentation validation.
- **V100-AC-002:** Critical API availability is at least 99.9% monthly and p95 latency meets V96.
- **V100-AC-003:** A production-like release and disaster-recovery exercise passes with no unresolved critical finding.

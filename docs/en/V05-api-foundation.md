---
id: V05
title: "API Foundation"
locale: en
status: baseline
owner: Platform API
version: 1.0.0
counterpart: "../fa/V05-api-foundation.md"
---
# V05 — API Foundation

## Purpose/outcomes
Provide predictable, secure, evolvable HTTP contracts for first-party clients and integrations.

## Scope/actors
**In:** `/api/v1`, OpenAPI, errors, auth, filtering, pagination, concurrency, idempotency. **Out:** provider-specific internals. Web/mobile/admin and partners are clients; controllers translate transport; application use cases authorize.

## Requirements/rules
- **PLT-05-FR-001:** OpenAPI MUST define every operation, schema, security mode, and stable error code.
- **PLT-05-FR-002:** Retriable mutations MUST use `Idempotency-Key`; payload mismatch returns `409`.
- **PLT-05-FR-003:** Mutable lists MUST use cursor pagination with stable unique tiebreakers; bounded admin reports MAY use offset.
- **PLT-05-BR-001:** Errors use `application/problem+json`; validation returns field paths without secrets.
- **PLT-05-BR-002:** Breaking changes require compatibility/versioning decision and consumer migration.

## Data/security/observability
DTOs are allow-listed; `ETag`/`If-Match` or version protects edits. Short-lived access and rotating refresh tokens follow V15. Per-operation p50/p95/p99, error code, rate-limit, payload size, and dependency traces exclude sensitive fields.

## Failure modes
Invalid input→422/no write; stale version→409; expired identity→401; hidden resource→404; risk quota→429; dependency outage→503 with safe retry semantics.

## Verification/acceptance
Contract, negative authorization, fuzz, replay, pagination, and compatibility tests.
- **PLT-05-AC-001:** OpenAPI lint and consumer contract suites pass with zero undocumented production operation.
- **PLT-05-AC-002:** 10,000 identical mutation replays yield one effect and compatible original response.
- **PLT-05-AC-003:** Pagination under concurrent inserts produces no duplicate item and documented consistency behavior.

## Dependencies/traceability
Depends on V02–V04, V15, V17. FR-001→spec/lint; FR-002→replay suite; FR-003→pagination property tests.

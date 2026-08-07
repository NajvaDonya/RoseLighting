---
id: V81
title: Caching
locale: en
status: baseline
---
# Caching
## Scope and non-goals
Defines cache ownership, keys, freshness, invalidation, and safe degradation for API and rendered data. It does not make caches authoritative or prescribe client browser caching.
## Requirements
- **V81-REQ-001:** Every cache entry MUST name an owner, source query, TTL, key version, and invalidation event.
- **V81-REQ-002:** Reads MUST tolerate misses and rebuild from PostgreSQL; writes MUST commit the source of truth before invalidation.
- **V81-REQ-003:** Sensitive or tenant-scoped entries MUST include tenant and authorization dimensions in the key and MUST NOT contain credentials.
- **V81-REQ-004:** Stampede-prone keys MUST use request coalescing, bounded locking, or stale-while-revalidate.
## Invariants
Cache deletion is idempotent; a cache hit never grants permissions not established by the request; key formats are versioned; TTL is finite.
## Security
Encrypt traffic to remote caches, restrict network access, redact values from diagnostics, and cap payload size. Permission revocation triggers invalidation.
## Observability
Publish hit ratio, latency, evictions, memory, stale serves, lock waits, rebuild failures, and cardinality by cache namespace.
## Failure modes
On timeout or outage, bypass with a circuit breaker and protect the database with concurrency limits. Corrupt values are discarded. Invalidation failure is retried through the queue and alerted.
## Tests
Unit-test key builders and TTL policy; integration-test miss/hit/invalidation and tenant isolation; load-test hot keys; inject cache loss and malformed values.
## Acceptance criteria
- **V81-AC-001:** Critical namespaces sustain at least 80% hit ratio under the reference workload.
- **V81-AC-002:** Cache failure adds no more than 100 ms application overhead and never causes incorrect authorization.
- **V81-AC-003:** A committed update is visible within 5 seconds for event-invalidated entries.

---
id: V83
title: Redis Strategy
locale: en
status: baseline
---
# Redis Strategy
## Scope and non-goals
Defines Redis use for cache, rate limiting, ephemeral coordination, and queues. Redis is not the system of record, a credential store, or a substitute for PostgreSQL constraints.
## Requirements
- **V83-REQ-001:** Each key MUST follow `<env>:<service>:<purpose>:<version>:<identity>` and have an explicit expiry unless approved.
- **V83-REQ-002:** Logical purposes MUST use separate ACL users and key prefixes; production MUST use replication, persistence, and automated failover.
- **V83-REQ-003:** Commands with unbounded complexity, wildcard scans, and blocking operations MUST NOT run on request paths.
- **V83-REQ-004:** Memory policy and capacity headroom MUST be documented and tested per workload.
## Invariants
Loss or eviction cannot corrupt durable state; locks use unique tokens and compare-and-delete release; cross-slot atomicity is not assumed.
## Security
Require TLS, ACL least privilege, private networking, credential rotation, and log redaction. Tenant data is namespaced.
## Observability
Track memory, fragmentation, evictions, hit ratio, command latency, blocked clients, replication lag, failovers, and rejected connections.
## Failure modes
On failover, clients reconnect with bounded exponential backoff. OOM triggers admission control. Split-brain or stale replicas never authorize durable writes.
## Tests
Exercise ACLs, key expiry, eviction, replica promotion, reconnect storms, lock expiry, large payload rejection, and restore from persistence.
## Acceptance criteria
- **V83-AC-001:** Failover restores service within 60 seconds without durable-state loss.
- **V83-AC-002:** Production maintains at least 30% memory headroom at forecast peak.
- **V83-AC-003:** No request-path command exceeds O(log N) without written approval.

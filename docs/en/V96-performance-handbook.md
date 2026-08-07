---
id: V96
title: Performance Handbook
locale: en
status: baseline
---
# Performance Handbook
## Scope and non-goals
Defines budgets, profiling, capacity tests, and regression control; optimization without measurement is out of scope.
## Requirements
- **V96-REQ-001:** Critical endpoints MUST have p50/p95/p99 latency, throughput, payload, query-count, and resource budgets.
- **V96-REQ-002:** Tests MUST model realistic data size, concurrency, cache state, network, and user mix.
- **V96-REQ-003:** Changes exceeding a budget MUST block release or have an approved expiring exception.
- **V96-REQ-004:** Capacity plans MUST include peak forecast, 30% headroom, bottleneck, and scaling trigger.
## Invariants
Correctness and security are not traded for speed; benchmarks are reproducible; pagination and work are bounded.
## Security
Load environments use synthetic data and protected targets; tests are rate-controlled; caches cannot bypass authorization.
## Observability
Correlate latency with traces, DB queries, CPU, memory, GC, event-loop lag, IO, cache, and downstream time.
## Failure modes
Overload uses admission control, timeouts, backpressure, and graceful degradation; test anomalies invalidate results.
## Tests
Run baseline, stress, spike, soak, scalability, cold-cache, dependency-slowdown, and frontend Web Vitals tests.
## Acceptance criteria
- **V96-AC-001:** Read API p95 is below 400 ms and write p95 below 700 ms at reference load.
- **V96-AC-002:** Error rate stays below 1% with 30% capacity headroom.
- **V96-AC-003:** Performance variance across three runs is below 10%.

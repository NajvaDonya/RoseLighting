---
id: V84
title: Search Engine
locale: en
status: baseline
---
# Search Engine
## Scope and non-goals
Defines product discovery, indexing, ranking, filters, and query safety. Search is a derived read model, not the transactional source of truth.
## Requirements
- **V84-REQ-001:** Documents MUST be built from versioned domain events and support full deterministic reindexing.
- **V84-REQ-002:** Queries MUST enforce tenant, visibility, availability, and permission filters server-side.
- **V84-REQ-003:** Ranking inputs, analyzers, synonyms, and index aliases MUST be version controlled.
- **V84-REQ-004:** Query length, clauses, pagination depth, and execution time MUST be bounded.
## Invariants
Database IDs remain canonical; deleted or forbidden entities cannot appear; index swaps are atomic; results declare freshness.
## Security
Escape query syntax, allowlist fields, prevent inference through counts, redact sensitive terms, and audit administrative search changes.
## Observability
Measure query latency, zero-result rate, click-through, freshness lag, indexing failures, rejected queries, and ranking version.
## Failure modes
On search outage, return a bounded database fallback or explicit degraded response. Failed events retry; drift triggers reindex.
## Tests
Test relevance fixtures, Persian/English normalization, permissions, deletion, typo handling, deep-page rejection, reindex, and outage behavior.
## Acceptance criteria
- **V84-AC-001:** p95 query latency is below 300 ms at reference load.
- **V84-AC-002:** 99% of committed searchable changes appear within 60 seconds.
- **V84-AC-003:** Permission and deletion leakage is zero in automated isolation tests.

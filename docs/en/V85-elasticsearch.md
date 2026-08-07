---
id: V85
title: Elasticsearch
locale: en
status: baseline
---
# Elasticsearch
## Scope and non-goals
Defines cluster, mappings, lifecycle, aliases, and recovery for Elasticsearch. It does not hold authoritative business state.
## Requirements
- **V85-REQ-001:** Index templates MUST use explicit mappings, disabled dynamic fields for controlled objects, and versioned aliases.
- **V85-REQ-002:** Shard count, replica count, refresh interval, retention, and rollover MUST be capacity-tested.
- **V85-REQ-003:** Writes MUST target a write alias; incompatible mapping changes MUST use a new index and atomic alias swap.
- **V85-REQ-004:** Snapshots MUST be encrypted, automated, monitored, and restored quarterly.
## Invariants
Primary IDs equal database IDs; one alias identifies the active version; mappings never mutate incompatibly in place.
## Security
Use TLS, role-based index privileges, private endpoints, field minimization, audit logs, and no public cluster access.
## Observability
Track cluster health, pending tasks, JVM heap, disk watermarks, shard balance, indexing/query latency, rejected tasks, and snapshot age.
## Failure modes
Disk watermark pauses writes; red health pages operators; mapping rejection quarantines documents; total loss rebuilds from PostgreSQL plus events.
## Tests
Validate mappings, aliases, rollover, snapshot restore, node loss, disk pressure, rejected documents, and zero-downtime reindex.
## Acceptance criteria
- **V85-AC-001:** Cluster remains green after one data-node loss.
- **V85-AC-002:** Latest snapshot RPO is at most 24 hours and restore succeeds within 4 hours.
- **V85-AC-003:** Reindex alias cutover causes zero failed reads.

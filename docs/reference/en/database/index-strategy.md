---
id: REF-DB-INDEX
locale: en
---
# Index Strategy
Indexes begin with tenant and equality predicates, then range/sort columns; unique indexes enforce invariants. Add an index only from measured query plans and production-scale tests. Review selectivity, write amplification, size, locks, and duplicate coverage; create large indexes concurrently where supported. Alert on slow queries, scans, bloat, and unused indexes; quarterly review must remove redundant indexes through a reversible migration.

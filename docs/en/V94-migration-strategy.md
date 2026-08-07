---
id: V94
title: Migration Strategy
locale: en
status: baseline
---
# Migration Strategy
## Scope and non-goals
Defines safe schema, data, API, and platform migrations; it forbids unreviewed production mutation.
## Requirements
- **V94-REQ-001:** Migrations MUST use expand-migrate-contract, stable identifiers, ownership, and rollback/forward plan.
- **V94-REQ-002:** Large backfills MUST be resumable, idempotent, throttled, observable, and checkpointed.
- **V94-REQ-003:** Destructive contract steps MUST wait until old readers/writers are absent and retention expires.
- **V94-REQ-004:** Preflight MUST estimate lock, duration, capacity, replication lag, and data validation.
## Invariants
Deploys remain backward compatible; one migration runs once; schema history is append-only; backups precede irreversible work.
## Security
Use dedicated least-privilege roles, approved data handling, masked rehearsals, audited execution, and no secrets in scripts.
## Observability
Track progress, rate, ETA, errors, locks, lag, CPU/IO, row counts, checksum, and reconciliation.
## Failure modes
Threshold breach pauses safely; crash resumes from checkpoint; dual-write divergence blocks contract; irreversible failure uses restore/forward fix.
## Tests
Rehearse on production-scale data; test rerun, interruption, old/new binaries, rollback, constraints, and reconciliation.
## Acceptance criteria
- **V94-AC-001:** Critical migrations complete rehearsal within 120% of the maintenance budget.
- **V94-AC-002:** Rerunning any backfill changes no completed result.
- **V94-AC-003:** Post-migration reconciliation reports zero unexplained differences.

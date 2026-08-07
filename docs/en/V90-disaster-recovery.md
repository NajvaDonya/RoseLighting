---
id: V90
title: Disaster Recovery
locale: en
status: baseline
---
# Disaster Recovery
## Scope and non-goals
Defines recovery of production data and service after regional or systemic loss; it does not cover routine incidents.
## Requirements
- **V90-REQ-001:** Tier-1 services MUST document dependencies, RTO, RPO, backup owner, restore order, and communication path.
- **V90-REQ-002:** PostgreSQL backups MUST be encrypted, immutable, cross-region, and support point-in-time recovery.
- **V90-REQ-003:** Infrastructure and configuration MUST be reproducible from version control without production hosts.
- **V90-REQ-004:** Full restore exercises MUST run at least twice yearly and record evidence and remediation.
## Invariants
Restores never overwrite surviving production without approval; credentials rotate after compromise; reconciliation precedes reopening writes.
## Security
Use isolated backup identities, MFA/break-glass audit, encrypted copies, restore-environment isolation, and controlled evidence access.
## Observability
Monitor backup age, success, replication lag, restore duration, checksum verification, dependency readiness, and RTO/RPO breach.
## Failure modes
Corrupt backup falls back to prior verified recovery point; unavailable region activates alternate region; partial restore remains read-only.
## Tests
Test PITR, object restore, secret recreation, DNS failover, dependency order, reconciliation, communications, and rollback.
## Acceptance criteria
- **V90-AC-001:** Tier-1 RPO is 15 minutes and RTO is 4 hours.
- **V90-AC-002:** Every restore verifies checksums and business reconciliation.
- **V90-AC-003:** Exercise actions and gaps are closed within 30 days.

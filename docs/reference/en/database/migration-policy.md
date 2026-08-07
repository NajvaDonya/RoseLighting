---
id: REF-DB-MIGRATION
locale: en
---
# Migration Policy
Use append-only, reviewed, uniquely named migrations and expand-migrate-contract. Rehearse with production-scale masked data; measure locks, duration, lag, and disk. Backfills are idempotent, resumable, throttled, and reconciled. Destructive steps wait for old code and retention to expire. Production execution uses least privilege, backup/PITR verification, owner, stop thresholds, evidence, and a tested rollback or forward-fix plan.

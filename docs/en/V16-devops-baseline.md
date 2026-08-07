---
id: V16
title: "DevOps Baseline"
locale: en
status: baseline
owner: Platform Operations
version: 1.0.0
counterpart: "../fa/V16-devops-baseline.md"
---
# V16 — DevOps Baseline
## Purpose/scope/actors
Deliver reproducible, secure, reversible builds and deployments across environments. Developers produce changes; CI verifies; release owners approve; operators recover.
## Requirements/rules
- **QLT-16-FR-001:** CI MUST build immutable artifacts, SBOM, dependency/image scans, signatures, tests, and provenance; the same digest is promoted.
- **QLT-16-FR-002:** Deployment MUST gate migrations, readiness, canary/rolling health, automated rollback, and smoke verification.
- **QLT-16-BR-001:** Database rollback never assumes destructive downgrade; expand/migrate/contract and forward recovery apply.
## Data/API/security/observability
Secrets come from managed stores; least-privilege workload identity. Release telemetry links commit/digest/migration/flag to p50/p95/p99, errors, saturation, and error-budget burn.
## Failure/verification
Failed gate blocks promotion; canary burn rolls back artifact/flag; migration issue follows forward recovery; unavailable registry uses documented continuity. Verify clean rebuild, signature, ephemeral environment, migration rehearsal, rollback, restore, and chaos drills.
## Acceptance
- **QLT-16-AC-001:** Rebuilding a release from source yields verifiably equivalent artifact/provenance.
- **QLT-16-AC-002:** Quarterly exercise restores prior healthy application behavior within declared RTO without data loss beyond RPO.
## Dependencies/traceability
V02–V03, V15, V17–V18. FR-001→CI attestations; FR-002→deployment exercise.

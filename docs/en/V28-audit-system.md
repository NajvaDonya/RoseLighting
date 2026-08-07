---
id: V28
title: Audit System
language: en
status: specification
version: 1.0
counterpart: "../fa/V28-audit-system.md"
---
# Audit System
## Scope and non-goals
Defines immutable security/business audit capture, integrity, query, export, retention, and access. Debug logs, analytics, and user-facing activity feeds are separate.
## Actors
Application service, auditor, security officer, compliance administrator, subject user, and archive store.
## Domain model and lifecycle
`AuditEvent`, `EvidenceChain`, `RetentionPolicy`, `LegalHold`, `ExportJob`, and `AccessRecord`. Events move `accepted → sealed → archived → disposed`, except held evidence cannot be disposed.
```mermaid
sequenceDiagram
  Service->>Audit: signed event + idempotency key
  Audit->>Audit: validate, sequence, hash-chain
  Audit->>Archive: seal batch
  Auditor->>Audit: authorized query/export
  Audit->>Audit: record evidence access
```
## Functional requirements
- **V28-FR-01** Services shall emit actor, action, tenant, target, result, timestamp, correlation ID, and schema version.
- **V28-FR-02** Ingestion shall be durable, idempotent, time-normalized, and reject invalid tenant or schema data.
- **V28-FR-03** Stored evidence shall be append-only and integrity-verifiable through signed/hash-chained batches.
- **V28-FR-04** Queries shall enforce tenant, purpose, permission, time range, and field redaction.
- **V28-FR-05** Exports shall be asynchronous, encrypted, checksummed, expiring, and themselves audited.
- **V28-FR-06** Retention policies shall dispose evidence reproducibly unless an active legal hold applies.
- **V28-FR-07** Authorized users shall verify a batch or export and receive a machine-readable result.
- **V28-FR-08** Clock anomalies, sequence gaps, ingestion lag, and integrity failures shall alert operators.
## Business invariants
Accepted events are never updated; integrity metadata is immutable; legal hold overrides disposal; evidence access is audited; source secrets and prohibited payload fields are never accepted.
## API and data impact
Provide event ingest, constrained search, export job, verification, retention, and legal-hold APIs. Partition by tenant/time, store canonical payload hashes, sequence, signer key ID, and archive locator.
## Security and privacy
Separate audit administration from viewing, encrypt in transit/at rest, use managed signing keys, redact/tokenize sensitive fields, prevent bulk exfiltration, bind exports to requester, and document lawful retention.
## Reliability and observability
Track acceptance durability, queue lag, sequence gaps, archive replication, verification failures, search latency, export SLA, and disposal backlog. Buffer producers and replicate sealed batches.
## Failure modes
Archive outage retains durable local batches; duplicate event returns prior ID; invalid payload quarantines safely; signing outage blocks sealing but not durable acceptance; corrupted batch is isolated and alerted; hold race favors preservation.
## Tests
Test canonicalization, chain verification/tampering, idempotency, tenant isolation, redaction, legal hold precedence, disposal, key rotation, export expiry, restore, load, and disaster recovery.
## Measurable acceptance criteria
- **V28-AC-01** 99.99% of acknowledged events survive a simulated node loss.
- **V28-AC-02** Any one-byte mutation in sealed evidence is detected by verification.
- **V28-AC-03** Legal-held events have zero automated disposal.
- **V28-AC-04** p95 constrained search is ≤2 seconds for the documented 90-day target dataset.

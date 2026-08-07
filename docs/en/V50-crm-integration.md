---
version: V50
title: CRM Integration
locale: en
status: implementation-ready
---
# CRM Integration
## Scope / non-goals
Synchronizes consented customer profiles, commerce events, segments, and service cases with CRM; CRM is not commerce system of record.
## Actors
Customer, Integration service, CRM, Commerce services, Marketing, Support, Privacy officer.
## Lifecycle / state machine
Sync item: `PENDING -> VALIDATED -> SENT -> ACKNOWLEDGED`; exceptions `RETRYING`, `QUARANTINED`, `DELETED`.
## Requirements
- **CRM-001** Define field ownership and map versioned canonical schemas to CRM adapters.
- **CRM-002** Upsert using stable external IDs and deduplicate events idempotently.
- **CRM-003** Propagate consent/purpose changes before marketing data and suppress revoked contacts.
- **CRM-004** Handle updates with version/timestamp conflict policy and preserve source audit.
- **CRM-005** Backfill and replay within rate limits without re-triggering customer actions.
- **CRM-006** Propagate access/deletion requests and prove completion across replicas.
## Invariants
Commerce remains authoritative for orders/payments; revoked purposes receive no new data; external identity mapping is unique; deletion tombstones prevent resurrection.
## API / data impact
Outbox consumers, CRM webhooks, admin replay API. Store mappings, schema version, cursor, consent snapshot, delivery attempts, tombstones, dead letters.
## Security / privacy
Purpose limitation, least-privilege OAuth, encrypted secrets/PII, signed webhooks, regional routing, retention and DSR audit.
## Observability
Sync lag/success, API quota, mapping errors, conflicts, consent suppression, deletion SLA, quarantine depth by entity.
## Failure handling
Exponential backoff, circuit breaker, dead-letter with redrive, checkpointed backfill, schema quarantine, operator reconciliation.
## Testing
Adapter contracts, schema compatibility, duplicate/reorder, consent races, deletion propagation, rate limiting, backfill and disaster recovery.
## Measurable acceptance criteria
99% events synced <5 min; zero sends after processed revocation; 99.9% deletion propagation <24 h; duplicate CRM records <0.01%.

---
version: V46
title: Shipment
locale: en
status: implementation-ready
---
# Shipment
## Scope / non-goals
Owns shipment planning, labels, tracking, carrier events, and delivery evidence; excludes warehouse picking logic and carrier operations.
## Actors
Customer, Fulfillment, Shipment service, Carrier, Support.
## Lifecycle / state machine
`PLANNED -> LABELLED -> DISPATCHED -> IN_TRANSIT -> DELIVERED`; exceptions: `DELAYED`, `LOST`, `RETURN_TO_SENDER`, `CANCELLED`.
## Requirements
- **SHIP-001** Split eligible order quantities into uniquely identified shipments.
- **SHIP-002** Purchase labels idempotently and retain carrier request/response references.
- **SHIP-003** Normalize signed/polled carrier events and deduplicate/reorder by event time.
- **SHIP-004** Expose tracking timeline and estimated delivery without leaking internal notes.
- **SHIP-005** Record delivery evidence, recipient rules, and dispute-safe audit.
- **SHIP-006** Trigger configurable delay/loss/return workflows and notifications.
## Invariants
Shipped quantity never exceeds allocated quantity; one active label per package; terminal delivery cannot regress without audited correction; carrier IDs are unique per carrier.
## API / data impact
`POST/GET /shipments`, `POST /{id}/label|cancel`, carrier webhook. Store packages, quantities, address snapshot, label, tracking events, evidence, version.
## Security / privacy
Encrypt addresses, signed webhooks/downloads, least-privilege carrier credentials, redact labels/logs, retention limits for delivery evidence.
## Observability
Label latency/error, event lag, delivery SLA, exception rates by carrier/lane, duplicate events, webhook health.
## Failure handling
Query carrier after ambiguous timeout; idempotent retries; quarantine invalid events; polling fallback; manual support queue for lost/divergent status.
## Testing
Carrier contracts, duplicate/reordered events, split quantities, timeout recovery, webhook security, label snapshots, accessibility and load.
## Measurable acceptance criteria
99.9% no duplicate label charges; 99% valid carrier events visible within 2 min; quantity invariant violations zero; delay alerts within 10 min.

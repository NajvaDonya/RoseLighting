---
version: V49
title: Warranty
locale: en
status: implementation-ready
---
# Warranty
## Scope / non-goals
Manages entitlement, claims, diagnosis, repair/replacement, and evidence; excludes manufacturer policy authorship and refund settlement.
## Actors
Customer, Warranty service, Support, Technician, Manufacturer, Inventory.
## Lifecycle / state machine
`SUBMITTED -> ELIGIBILITY_REVIEW -> DIAGNOSIS -> APPROVED | REJECTED -> REPAIRING | REPLACING -> RESOLVED -> CLOSED`.
## Requirements
- **WAR-001** Resolve entitlement from product/serial, purchase, geography, and versioned policy.
- **WAR-002** Deduplicate claims and prevent overlapping active claims for the same defect/serial.
- **WAR-003** Capture symptoms, diagnostics, attachments, consent, and chain of custody.
- **WAR-004** Record explainable approval/rejection and escalation with immutable audit.
- **WAR-005** Coordinate parts reservation, repair SLAs, replacement order, and return logistics.
- **WAR-006** Expose status/communications and manufacturer integration through adapters.
## Invariants
Every decision references evidence/policy; serial identity is unique where required; replacement quantity <= approved quantity; closed claims are immutable.
## API / data impact
`POST/GET /warranty-claims`, `POST /{id}/diagnose|decide|resolve`. Store entitlement snapshot, serial, evidence, custody, tasks, parts, audit/events.
## Security / privacy
Owner/RBAC controls, encrypted serial and PII, safe uploads, consented diagnostics, limited retention, manufacturer data minimization.
## Observability
Eligibility and resolution latency, repeat defect rate, SLA breach, parts shortage, vendor errors, reopen/escalation and customer updates.
## Failure handling
Durable tasks, adapter retries/circuit breakers, manual queue, parts compensation, offline technician sync with conflict review.
## Testing
Policy boundaries, duplicate claims, custody audit, upload security, adapter contracts, offline conflicts, SLA timers and E2E.
## Measurable acceptance criteria
95% eligibility decisions <2 s; zero overlapping approved quantities; 99% SLA breaches alerted within 5 min; 100% decisions traceable.

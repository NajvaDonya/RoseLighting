---
version: V47
title: Returns
locale: en
status: implementation-ready
---
# Returns
## Scope / non-goals
Manages return eligibility, authorization, receipt, inspection, and disposition; excludes refund execution and warranty repair.
## Actors
Customer, Returns service, Support, Warehouse, Order, Refund.
## Lifecycle / state machine
`REQUESTED -> AUTHORIZED -> IN_TRANSIT -> RECEIVED -> INSPECTED -> APPROVED | REJECTED -> CLOSED`; cancellation is allowed before receipt.
## Requirements
- **RET-001** Evaluate policy version, window, item condition, quantity, and channel with explainable reasons.
- **RET-002** Create one RMA per idempotency key and prevent overlapping return quantities.
- **RET-003** Generate instructions/labels and track customer deadlines.
- **RET-004** Capture receipt and inspection evidence with actor/time/reason audit.
- **RET-005** Determine restock, refurbish, quarantine, or disposal disposition.
- **RET-006** Emit approved refundable amounts and fees to Refund without directly moving money.
## Invariants
Returned quantities never exceed fulfilled minus prior returns; decisions reference a policy version; evidence is immutable; closed RMAs do not reopen silently.
## API / data impact
`POST/GET /returns`, `POST /{id}/authorize|receive|inspect|cancel`. Store RMA lines, eligibility snapshot, evidence, disposition, deadlines, version, events.
## Security / privacy
Object authorization, support/warehouse RBAC, malware-safe uploads, encrypted customer data, evidence retention and redacted logs.
## Observability
Eligibility rejection reasons, cycle time, inspection disagreement, return rate by SKU/reason, label failures, aging backlog.
## Failure handling
Optimistic locking; duplicate scan suppression; offline warehouse queue; retry events; manual review for evidence/policy conflicts.
## Testing
Policy boundaries, concurrent quantities, duplicate scans, evidence security, transition properties, event contracts, warehouse offline and E2E.
## Measurable acceptance criteria
Zero excess-return approvals in race tests; 95% eligibility responses <500 ms; 99% receipts processed <10 min; aged backlog alerted daily.

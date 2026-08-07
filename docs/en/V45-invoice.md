---
version: V45
title: Invoice
locale: en
status: implementation-ready
---
# Invoice
## Scope / non-goals
Generates legally traceable invoices, credit notes, numbering, PDFs, and delivery; excludes tax-policy authorship and payment collection.
## Actors
Customer, Billing service, Order, Tax, Finance, Support.
## Lifecycle / state machine
`DRAFT -> ISSUED -> DELIVERED -> PAID`; corrections use `VOIDED -> CREDITED`, never edit an issued invoice.
## Requirements
- **INV-001** Build invoices from immutable order/payment snapshots.
- **INV-002** Allocate gap-audited jurisdiction/year number sequences atomically.
- **INV-003** Persist exact tax basis, rounding, seller/buyer identity, currency, and line adjustments.
- **INV-004** Render versioned accessible PDF and structured machine format from one canonical model.
- **INV-005** Issue linked credit notes for corrections and preserve the original.
- **INV-006** Deliver asynchronously with retry, customer download, and immutable audit evidence.
## Invariants
Issued documents are immutable; totals reconcile; invoice numbers are unique; credits never exceed eligible invoiced amount; all versions remain retrievable.
## API / data impact
`POST/GET /invoices`, `POST /invoices/{id}/issue|deliver|credit`. Store canonical snapshot, sequence, tax evidence, render checksum, delivery/audit records.
## Security / privacy
Authorize owner/finance roles, encrypt PII, signed expiring downloads, retention by jurisdiction, redact logs, audit all access.
## Observability
Issuance/render latency, sequence conflicts, delivery failures, credit ratio, checksum mismatch, tax-service error, queue age.
## Failure handling
Transactional number allocation; resumable rendering/delivery; quarantine malformed snapshots; never reuse voided numbers; manual finance workflow.
## Testing
Golden tax/rounding cases, sequence concurrency, PDF snapshots, accessibility, duplicate issue, delivery retries, authorization, retention tests.
## Measurable acceptance criteria
Zero duplicate numbers under 10k concurrent issues; 100% total reconciliation; 99.5% PDFs ready within 60 s; 99% deliveries within 5 min.

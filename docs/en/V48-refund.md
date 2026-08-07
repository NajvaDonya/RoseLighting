---
version: V48
title: Refund
locale: en
status: implementation-ready
---
# Refund
## Scope / non-goals
Owns refund calculation, approval, execution, ledger linkage, and status; excludes return inspection and chargeback adjudication.
## Actors
Customer, Refund service, Returns, Payment, Finance, Support.
## Lifecycle / state machine
`REQUESTED -> VALIDATED -> APPROVED -> PROCESSING -> SUCCEEDED | FAILED`; `FAILED -> PROCESSING` only by safe retry; approval may become `REJECTED`.
## Requirements
- **REF-001** Create one refund per source/idempotency key and persist request hash.
- **REF-002** Calculate item, tax, shipping, discount, fee, and currency allocation reproducibly.
- **REF-003** Ensure concurrent refunds cannot exceed captured eligible amount using versioned balance reservation.
- **REF-004** Submit provider refunds idempotently and reconcile ambiguous timeout before retry.
- **REF-005** Link refund ledger entries, credit notes, return lines, and payment capture.
- **REF-006** Provide reasoned approval, customer status, and immutable operator audit.
## Invariants
Total successful/pending reserved refund <= captured eligible amount; currency is unchanged; ledger balances; success is terminal except audited reversal.
## API / data impact
`POST/GET /refunds`, `POST /{id}/approve|retry|cancel`. Store allocation snapshot, balance reservation, provider reference, idempotency, ledger/audit/events.
## Security / privacy
Finance/support RBAC and dual approval thresholds, encrypted PII, redacted provider data, signed callbacks, anti-fraud controls.
## Observability
Success/latency by provider, aging, duplicate suppression, balance conflicts, reconciliation mismatch, manual approval rate, customer notifications.
## Failure handling
Unknown provider state triggers query/reconciliation; release failed reservations transactionally; retry bounded errors; quarantine mismatches.
## Testing
Allocation golden cases, concurrent partial refunds, duplicate commands, provider timeout/replay, ledger properties, authorization, reconciliation and E2E.
## Measurable acceptance criteria
Zero over-refunds in 100k races; zero duplicate provider refunds; 99% statuses reconciled within 15 min; 100% totals match ledger/credit note.

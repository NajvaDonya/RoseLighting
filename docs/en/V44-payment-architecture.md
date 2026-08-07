---
version: V44
title: Payment Architecture
locale: en
status: implementation-ready
---
# Payment Architecture
## Scope / non-goals
Defines payment intent, authorization, capture, void, webhook, ledger, and provider adapters. Card storage and accounting close are excluded.
## Actors
Customer, Payment API, Order, PSP, Risk, Finance.
## Lifecycle / state machine
`CREATED -> REQUIRES_ACTION -> AUTHORIZED -> CAPTURED`; exits: `FAILED`, `CANCELLED`, `VOIDED`, `PARTIALLY_REFUNDED`, `REFUNDED`.
## Requirements
- **PAY-001** Create one intent per merchant idempotency key; persist request hash and return the original response on retry.
- **PAY-002** Serialize authorization/capture/refund commands by intent version; reject conflicting concurrent amounts.
- **PAY-003** Verify signed webhooks, deduplicate provider event IDs, and tolerate reordering.
- **PAY-004** Keep an append-only double-entry payment ledger reconcilable to provider settlements.
- **PAY-005** Isolate providers behind capability-based adapters with normalized errors and routing controls.
- **PAY-006** Never mark an order paid from client redirect alone; confirm server-side provider state.
## Invariants
Captured <= authorized; refunded <= captured; ledger balances; money uses integer minor units/currency; terminal failures do not silently succeed.
## API / data impact
`POST /payment-intents`, `POST /{id}/confirm|capture|void|refund`, webhook endpoints. Store intent/version, attempts, tokens, ledger, idempotency, inbox/outbox, reconciliation.
## Security / privacy
PCI scope minimization, hosted fields/tokenization, encryption, secret rotation, webhook replay windows, least privilege, audit, no PAN/CVV logs.
## Observability
Authorization/capture success by provider, latency, 3DS rate, duplicates, webhook lag, ledger drift, reconciliation breaks, and cost.
## Failure handling
Treat timeouts as unknown; query provider before retry; circuit-break adapters; queue webhooks; reconcile and manually quarantine irrecoverable mismatches.
## Testing
Adapter contracts, duplicate/concurrent commands, webhook reorder/replay, timeout ambiguity, ledger properties, provider sandbox, security and failover tests.
## Measurable acceptance criteria
Zero double captures in 100k retry/race tests; 100% ledger balance; 99.9% webhooks applied within 2 min; reconciliation mismatch <0.01%.

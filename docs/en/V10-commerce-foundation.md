---
id: V10
title: "Commerce Foundation"
locale: en
status: baseline
owner: Commerce
version: 1.0.0
counterpart: "../fa/V10-commerce-foundation.md"
---
# V10 — Commerce Foundation
## Purpose/scope/actors
Own carts, offers, checkout orchestration, order placement, payment intent, and totals; shipment execution is out. Customers/dealers submit intent; Pricing/Inventory validate; Ordering snapshots.
## Requirements/rules
- **DOM-10-FR-001:** Checkout MUST revalidate identity, offer, tax, discount, stock, address, and payment method before atomic order acceptance.
- **DOM-10-FR-002:** Cart/order/payment commands MUST be idempotent and expose recoverable status.
- **DOM-10-BR-001:** Server totals are authoritative; accepted orders are immutable snapshots.
## Data/API/security/observability
Money is integer minor units/currency; cart expires by policy; payment data is tokenized. Observe funnel, p50/p95/p99, decline reason, abandoned state, reconciliation age without card/PII logs.
## Failure/verification
Price/stock drift requests confirmation; ambiguous payment reconciles by provider ID; duplicate callback replays; partial checkout compensates reservation. Verify property totals, concurrency, provider contracts, replay, and E2E.
## Acceptance
- **DOM-10-AC-001:** Generated totals match approved oracle for 100,000 combinations with zero rounding mismatch.
- **DOM-10-AC-002:** 10,000 command/callback replays create one order and at most one captured charge.
## Dependencies/traceability
V05, V09, V11, V14–V17. FR-001→checkout suite; FR-002→replay/reconciliation.

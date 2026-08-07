---
id: V37
title: Discount Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V37-discount-engine.md"
---
# Discount Engine
## Scope and non-goals
Defines automatic discount rules, eligibility, stacking, allocation, caps, effective periods, and explanations. Coupon issuance, base prices, taxes, and loyalty accounting are excluded.
## Actors
Promotion manager, customer, cart/checkout, pricing engine, discount engine, and finance auditor.
## Domain model and lifecycle
`DiscountCampaign`, `Rule`, `Benefit`, `EligibilityContext`, `DiscountApplication`, and `BudgetCounter`. Campaign lifecycle is `draft → approved → scheduled → active → paused → ended`.
```mermaid
sequenceDiagram
  Checkout->>Discount: priced cart + context
  Discount->>Discount: qualify candidates
  Discount->>Discount: resolve priority/stacking/caps
  Discount-->>Checkout: allocations + reasons + version
  Checkout->>Discount: commit usage idempotently
```
## Functional requirements
- **V37-FR-01** Campaigns shall define scope, interval, eligibility, benefit, priority, stacking group, cap, and owner.
- **V37-FR-02** Rules shall use a versioned safe expression model with type checking and no arbitrary code.
- **V37-FR-03** Evaluation shall be deterministic for identical cart, context, instant, and rule versions.
- **V37-FR-04** Stacking and exclusivity shall resolve by explicit priority and stable tie-break rules.
- **V37-FR-05** Discounts shall be capped at eligible line value and allocated using documented rounding.
- **V37-FR-06** Budget/usage commits shall be idempotent and concurrency-safe, with release on canceled reservations.
- **V37-FR-07** Responses shall explain applied and material rejected campaigns without exposing confidential rules.
- **V37-FR-08** Publication shall support simulation, approval, scheduling, pause, rollback, and impact monitoring.
## Business invariants
Total discount never exceeds eligible amount; usage never exceeds hard cap after committed concurrency control; evaluation uses server time; published rules are immutable; one checkout key commits once.
## API and data impact
Provide campaign/rule, simulate/validate/publish, evaluate, usage commit/release, pause, explanation, and event APIs. Store immutable rule versions, allocations, counters, and decision evidence.
## Security and privacy
Restrict rule publication and cost data, bind customer/dealer context server-side, prevent expression injection, minimize segmentation data, audit changes, and detect promotion abuse.
## Reliability and observability
Measure evaluation latency, application rate, discount value, cap contention, rule errors, budget drift, pause propagation, and anomalous usage. Cache active immutable rules and reconcile counters.
## Failure modes
Rule error excludes campaign and alerts; cap race allows only reserved capacity; dependency outage fails to no discount unless policy says otherwise; duplicate commit returns original result; stale cart requires reevaluation.
## Tests
Property-test nonnegative totals/caps; test stacking, rounding, boundaries, concurrency, idempotency, expressions, simulation parity, pause, abuse limits, counter reconciliation, and load.
## Measurable acceptance criteria
- **V37-AC-01** p99 evaluation for 100 lines and 500 candidates is ≤500 ms.
- **V37-AC-02** No committed order exceeds campaign hard caps in concurrency tests.
- **V37-AC-03** Replaying identical inputs reproduces allocations exactly.
- **V37-AC-04** Emergency pause reaches 99.9% of evaluators within 30 seconds.

---
id: V39
title: Dealer Pricing
language: en
status: specification
version: 1.0
counterpart: "../fa/V39-dealer-pricing.md"
---
# Dealer Pricing
## Scope and non-goals
Defines dealer-specific price agreements, tiers, eligibility, volume breaks, effective periods, quote visibility, and approval. Retail promotions, taxes, credit limits, and settlement are excluded.
## Actors
Dealer buyer, account manager, pricing administrator, approval officer, pricing engine, checkout, and finance auditor.
## Domain model and lifecycle
`DealerAccount`, `PriceAgreement`, `Tier`, `VolumeBreak`, `DealerQuote`, and `Approval`. Agreement lifecycle is `draft → pending-approval → scheduled → active → suspended → expired|terminated`.
```mermaid
sequenceDiagram
  Dealer->>Pricing: quote items + authenticated account
  Pricing->>Pricing: verify eligibility and agreement precedence
  Pricing-->>Dealer: confidential quote + expiry
  Checkout->>Pricing: revalidate and bind order
  Pricing-->>Checkout: accepted/repriced
```
## Functional requirements
- **V39-FR-01** Agreements shall define dealer/group scope, products, currency, price/tier formula, volume basis, interval, and precedence.
- **V39-FR-02** Activation shall require configured approvals and separation between author and approver.
- **V39-FR-03** Dealer identity and account status shall be server-bound; callers cannot supply arbitrary dealer IDs.
- **V39-FR-04** Resolution shall deterministically choose among contract, group, tier, and fallback price sources.
- **V39-FR-05** Volume breaks shall declare aggregation window, qualifying units, boundary behavior, and reset policy.
- **V39-FR-06** Quotes shall include source agreement/version, confidential visibility, expiry, components, and revalidation token.
- **V39-FR-07** Suspension/termination shall block new quotes while preserving accepted-order evidence.
- **V39-FR-08** Bulk agreement changes shall support dry-run, impact report, scheduling, atomic publication, and rollback.
## Business invariants
Dealer prices never leak across accounts; one deterministic winning source per line; currency is explicit; unapproved agreements cannot activate; historical accepted quotes remain reproducible; volume counters do not double count.
## API and data impact
Provide agreement/tier, validate/approve/publish, dealer quote/revalidate, volume snapshot, suspend/terminate, bulk job, and audit APIs. Store source versions, account binding, approvals, and quote evidence.
## Security and privacy
Apply object/field authorization, confidential caching headers, signed/server-held quote tokens, tenant/account binding, export controls, maker-checker approval, and redacted telemetry.
## Reliability and observability
Track quote latency, fallback/missing rate, agreement conflicts, approval SLA, volume drift, repricing rate, access denials, and projection lag. Cache immutable active agreements and reconcile volume counters.
## Failure modes
Account service outage fails closed for confidential quotes; overlap blocks publication; stale quote reprices visibly; counter lag follows declared consistency rule; suspension invalidates cache; duplicate order commit is idempotent.
## Tests
Test account isolation, precedence, tier boundaries, currencies/rounding, approval separation, intervals/time zones, quote tampering, suspension, counter concurrency, bulk atomicity, audit, and load.
## Measurable acceptance criteria
- **V39-AC-01** Adversarial tests produce zero cross-dealer price disclosure.
- **V39-AC-02** p99 quote calculation for 100 lines is ≤400 ms.
- **V39-AC-03** 100% of active agreements have required independent approvals.
- **V39-AC-04** Sampled accepted quotes reproduce exact totals from retained versions.

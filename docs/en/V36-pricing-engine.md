---
id: V36
title: Pricing Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V36-pricing-engine.md"
---
# Pricing Engine
## Scope and non-goals
Defines base price books, scoped prices, effective periods, currency/rounding, quote calculation, and publication. Discounts, coupons, taxes, payment capture, and inventory are separate.
## Actors
Pricing administrator, storefront, dealer service, checkout, finance auditor, and pricing engine.
## Domain model and lifecycle
`PriceBook`, `PriceEntry`, `Money`, `PriceContext`, `PriceQuote`, and `Publication`. Entry lifecycle is `draft → scheduled → active → expired|withdrawn`.
```mermaid
sequenceDiagram
  Client->>Pricing: items + context + instant
  Pricing->>Pricing: select book/entry, currency, rounding
  Pricing-->>Client: signed/versioned quote
  Checkout->>Pricing: revalidate quote
  Pricing-->>Checkout: valid or replacement
```
## Functional requirements
- **V36-FR-01** Money shall use integer minor units/approved decimal precision and ISO currency.
- **V36-FR-02** Entries shall identify item, scope, price book, amount, currency, effective interval, and version.
- **V36-FR-03** Publication shall reject overlapping ambiguous entries at equal precedence.
- **V36-FR-04** Resolution shall use documented deterministic precedence and caller-supplied business instant.
- **V36-FR-05** Quotes shall include components, source versions, expiry, rounding, and correlation ID.
- **V36-FR-06** Checkout shall revalidate stale/expired quotes and require explicit acceptance of changed totals.
- **V36-FR-07** Bulk price changes shall support dry-run, approval, scheduling, atomic activation, and rollback.
- **V36-FR-08** Price events shall be versioned, idempotent, and reconciled with storefront projections.
## Business invariants
Amounts never use binary floating point; currency is never implicitly converted; equal-precedence overlaps are invalid; active quotes are reproducible from retained versions; negative base prices are prohibited unless explicitly modeled.
## API and data impact
Provide price-book/entry, validation/publication, bulk jobs, current/as-of quote, revalidation, and event APIs. Persist effective intervals, precedence, precision policy, source versions, and quote evidence.
## Security and privacy
Restrict publication and margin fields, bind tenant/channel/dealer context server-side, sign or server-store quotes, audit approvals, prevent parameter tampering, and redact confidential price books.
## Reliability and observability
Track quote latency/error, missing prices, overlap rejection, stale quote rate, publication lag, projection drift, and rounding anomalies. Cache immutable versions and serve last-known-good active books.
## Failure modes
Missing price returns explicit unavailable; overlapping publication fails atomically; clock skew uses server instant; cache outage reads source; changed quote requires reconfirmation; projection lag never overrides checkout authority.
## Tests
Property-test money/rounding; test precedence, boundaries/time zones, overlaps, concurrency, bulk atomicity, quote expiry/revalidation, authorization, event replay, reconciliation, and load.
## Measurable acceptance criteria
- **V36-AC-01** p99 quote calculation for 100 lines is ≤300 ms at target load.
- **V36-AC-02** Zero published equal-precedence interval overlaps exist.
- **V36-AC-03** Recalculation from retained inputs reproduces 100% of sampled quote totals.
- **V36-AC-04** 99.9% of price publications reach read projections within 60 seconds.

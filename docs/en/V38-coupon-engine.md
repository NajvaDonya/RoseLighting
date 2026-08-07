---
id: V38
title: Coupon Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V38-coupon-engine.md"
---
# Coupon Engine
## Scope and non-goals
Defines coupon campaigns, secure code generation, assignment, validation, reservation, redemption, release, and revocation. Automatic discounts and gift-card stored value are excluded.
## Actors
Promotion manager, customer, dealer, checkout, coupon service, support agent, and fraud analyst.
## Domain model and lifecycle
`CouponCampaign`, `CouponCode`, `Assignment`, `RedemptionReservation`, and `Redemption`. Code lifecycle is `generated → issued → reserved → redeemed`, with `expired|revoked` terminal alternatives.
```mermaid
stateDiagram-v2
  Generated --> Issued
  Issued --> Reserved: eligible checkout
  Reserved --> Issued: timeout/release
  Reserved --> Redeemed: order commit
  Issued --> Revoked
  Issued --> Expired
```
## Functional requirements
- **V38-FR-01** Codes shall use cryptographically strong generation, normalized comparison, and nonreversible storage where lookup design permits.
- **V38-FR-02** Campaigns shall define validity, benefit reference, eligibility, assignment mode, per-code/user/global limits, and channel.
- **V38-FR-03** Validation shall return generic failure externally and structured authorized reason internally.
- **V38-FR-04** Checkout shall reserve eligible redemption atomically with expiry and idempotency key.
- **V38-FR-05** Order commit shall convert one reservation to redemption exactly once; cancellation policy shall govern release.
- **V38-FR-06** Revocation shall block new reservations without invalidating completed order evidence.
- **V38-FR-07** Imports/exports shall encrypt code material, validate duplicates, and use restricted audited jobs.
- **V38-FR-08** Rate limits and anomaly signals shall detect enumeration, sharing, and redemption bursts.
## Business invariants
A single-use code has at most one committed redemption; reservations cannot exceed limits; expired/revoked codes cannot reserve; campaign benefit version is fixed for a reservation; code comparison is canonical.
## API and data impact
Provide campaign, generate/import, assign, validate, reserve, commit/release, revoke, status, and fraud-event APIs. Store code digest/index, limits, reservation expiry, order link, actor, and evidence.
## Security and privacy
Treat codes as bearer secrets, redact logs/UI, encrypt exports, use constant-time comparisons where applicable, bind assigned coupons to identity, restrict support views, and audit every reveal/export/revoke.
## Reliability and observability
Track validation rate/reasons, reservation age, redemption conversion, conflicts, enumeration blocks, limit drift, and job failures. Use transactional counters, expiry sweeps, and reconciliation.
## Failure modes
Concurrent redemption grants one winner; commit retry returns original redemption; abandoned reservation expires; clock uses server time; imported duplicate quarantines row; fraud control can temporarily deny without leaking validity.
## Tests
Test entropy/collisions, normalization, enumeration resistance, limits under concurrency, reservation expiry, idempotency, revocation race, assignment privacy, import/export controls, reconciliation, and load.
## Measurable acceptance criteria
- **V38-AC-01** Concurrency tests produce zero double redemption for single-use codes.
- **V38-AC-02** p99 validation/reservation latency is ≤300 ms at target load.
- **V38-AC-03** Codes are absent from application logs and unauthorized support responses.
- **V38-AC-04** Expired reservations release capacity within 60 seconds of configured expiry.

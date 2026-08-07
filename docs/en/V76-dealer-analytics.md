---
id: V76
title: "Dealer Analytics"
locale: en
status: baseline
owner: Dealer Operations
version: 1.0.0
counterpart: "../fa/V76-dealer-analytics.md"
---
# V76 — Dealer Analytics
## Purpose
Measure B2B dealer activation, sales and service fairly across authorized territories.
## Scope / non-goals
Includes onboarding, activity, pipeline, orders, service and territory benchmarks; excludes opaque punitive scoring and cross-dealer data exposure.
## Roles
Dealer views own data; Regional Manager views scope; Metric Owner certifies; Analyst models; Steward governs; Auditor reviews fairness.
## Lifecycle
Data `ingested → validated → scoped → certified → retained`; benchmark `draft → fairness_review → published → retired`.
## Requirements
- **ANL-76-FR-001:** Metrics MUST declare owner, definition, dealer/event grain, window/time zone and anti-gaming guardrail.
- **ANL-76-FR-002:** Tenant and territory scope MUST be enforced before aggregation and caching.
- **ANL-76-FR-003:** Benchmarks MUST meet minimum cohort size and disclose inclusion/normalization rules.
- **ANL-76-FR-004:** Dealer activation MUST use documented milestones, not mere login count.
- **ANL-76-FR-005:** Rankings MUST show confidence/coverage and MUST NOT drive adverse action without human review.
- **ANL-76-FR-006:** Corrections to territory/dealer history MUST be temporally effective and auditable.
## Business and data rules
- **ANL-76-BR-001:** `dealer_activation_rate`: owner Dealer Ops; approved dealers completing profile, training and first qualified quote/order; grain dealer; 30-day cohort; guardrail excludes staff/test actions and tracks cancellation/support burden.
- Cross-dealer results are aggregated/suppressed; order attribution follows event-time territory.
## APIs
`/api/v1/analytics/dealers/summary`, `/benchmarks`, `/pipeline`, `/quality`; scope claims are server-derived; exports are async and audited.
## Security and privacy
Strict tenant RLS, least privilege, step-up export and audit apply. Contact PII is masked and purpose-limited. Behavioral analytics requires applicable consent; retention, revocation/deletion and contractual/legal records are explicitly separated.
## Observability
Track scope denials, cohort suppression, attribution unknowns, source lag, benchmark drift and fairness alerts.
## Failure modes
Scope ambiguity denies access; small cohort suppresses; territory correction triggers restatement; source outage marks stale; quality failure blocks benchmark.
## Tests
Tenant-isolation, temporal attribution, metric golden sets, suppression, fairness, consent/deletion and export tests.
## Measurable acceptance
- **ANL-76-AC-001:** 100% of active dealer metrics have complete five-field contracts.
- **ANL-76-AC-002:** Cross-tenant access succeeds zero times in the authorization suite.
- **ANL-76-AC-003:** Benchmark cells below policy threshold are always suppressed.

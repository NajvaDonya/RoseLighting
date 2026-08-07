---
id: V75
title: "Customer Analytics"
locale: en
status: baseline
owner: Customer Insights
version: 1.0.0
counterpart: "../fa/V75-customer-analytics.md"
---
# V75 — Customer Analytics
## Purpose
Understand customer journeys and value while protecting identity and consent.
## Scope / non-goals
Includes cohorts, retention, lifecycle, segmentation and journey funnels; excludes sensitive-trait inference, individual scoring for unfair treatment and covert tracking.
## Roles
Insight Analyst analyzes; Metric Owner certifies; Privacy Owner approves purpose; Marketer consumes allowed segments; Steward governs; Auditor reviews.
## Lifecycle
Events `collected → validated → consent-filtered → modeled → aggregated → expired/deleted`; segments `draft → approved → active → retired`.
## Requirements
- **ANL-75-FR-001:** Each metric MUST have owner, definition, person/event grain, window/time zone and anti-gaming guardrail.
- **ANL-75-FR-002:** Identity stitching MUST use approved deterministic keys and expose confidence/source.
- **ANL-75-FR-003:** Consent state at event time MUST gate behavioral ingestion and downstream activation.
- **ANL-75-FR-004:** Cohorts MUST pin eligibility, anchor event, observation window and censoring policy.
- **ANL-75-FR-005:** Segments MUST enforce minimum size, purpose, expiry and destination allow-list.
- **ANL-75-FR-006:** Access/deletion/revocation MUST propagate through profiles, events, segments and exports.
## Business and data rules
- **ANL-75-BR-001:** `90d_repeat_purchase_rate`: owner CRM; customers with second qualified purchase/customers with first; grain customer; 90-day observation; guardrail excludes test/fraud/refunded orders and tracks margin/complaints.
- Anonymous and known identities remain separate until lawful approved linkage; aggregates suppress small cells.
## APIs
`/api/v1/analytics/customers/cohorts`, `/funnels`, `/segments`, `/profiles/{id}/lineage`; activation is asynchronous, idempotent and audited.
## Security and privacy
Purpose-bound RBAC/RLS, pseudonymization, encryption and export step-up apply. PII is minimized/masked. Granular analytics/marketing consent, revocation, retention, subject access/deletion and legal holds are enforced; sensitive attributes are prohibited unless explicitly lawful and approved.
## Observability
Track consent coverage, identity conflicts, deletion SLA, segment size/drift, event lag, suppression and unauthorized access.
## Failure modes
Consent service outage fails closed for optional collection; stitch conflict remains separate; deletion dependency retries; low-count cells suppress; stale segment blocks activation.
## Tests
Consent-time, identity, cohort math, suppression, RLS, purpose/expiry, deletion propagation and adversarial re-identification tests.
## Measurable acceptance
- **ANL-75-AC-001:** 100% of active metrics have complete five-field contracts.
- **ANL-75-AC-002:** Verified deletion propagates to eligible stores within the legal SLA.
- **ANL-75-AC-003:** No below-threshold cohort is returned in privacy test queries.

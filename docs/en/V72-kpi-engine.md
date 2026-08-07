---
id: V72
title: "KPI Engine"
locale: en
status: baseline
owner: Data Governance
version: 1.0.0
counterpart: "../fa/V72-kpi-engine.md"
---
# V72 — KPI Engine
## Purpose
Define, compute, version and certify enterprise KPIs consistently.
## Scope / non-goals
Includes metric contracts, dimensions, targets, lineage, computation and certification; excludes arbitrary spreadsheet definitions.
## Roles
Metric Owner defines; Steward validates; Engineer implements; Analyst consumes; Approver certifies; Auditor inspects lineage.
## Lifecycle
`proposed → implemented → validated → certified → active → deprecated → retired`; versions never mutate historical results.
## Requirements
- **ANL-72-FR-001:** Each KPI MUST have owner, definition, grain, window/time zone and anti-gaming guardrail.
- **ANL-72-FR-002:** Formulas MUST be versioned, typed, dependency-checked and reproducible as-of a data cutoff.
- **ANL-72-FR-003:** Dimensions MUST define keys, slowly-changing behavior, null policy and allowed aggregation.
- **ANL-72-FR-004:** Backfills MUST be resumable, bounded and distinguish restatement from late data.
- **ANL-72-FR-005:** Certification MUST require golden-data reconciliation and documented tolerance.
- **ANL-72-FR-006:** Consumers MUST receive deprecation notice and migration mapping before retirement.
## Business and data rules
- **ANL-72-BR-001:** Ratios aggregate from numerator/denominator, not averages of ratios, unless contract explicitly proves otherwise.
- Example `qualified_conversion_rate`: owner Growth; qualified orders/consented eligible sessions; grain session; rolling 7 days local business TZ; guardrail bot/test exclusion and cancellation-quality countermetric.
## APIs
`/api/v1/analytics/metrics`, `/versions`, `/compute`, `/lineage`, `/certifications`; responses expose units, cutoff, quality state and contract hash.
## Security and privacy
Least privilege, code review and immutable certification audit apply. PII dimensions require approved purpose and masking. Consent applies to eligible behavioral inputs; deletion/revocation and retention are reflected in recomputation policy.
## Observability
Track compute lag, data quality, lineage breaks, version adoption, reconciliation error, backfill cost and guardrail breaches.
## Failure modes
Dependency cycle rejects publish; late data marks provisional; source outage preserves last certified value; divide-by-zero returns defined null state; backfill failure resumes.
## Tests
Formula/property, golden dataset, lineage, SCD, late-data/backfill, access/privacy and compatibility tests.
## Measurable acceptance
- **ANL-72-AC-001:** 100% of active KPIs contain all five contract fields and lineage.
- **ANL-72-AC-002:** Golden reconciliation stays within each KPI’s approved tolerance.
- **ANL-72-AC-003:** A historical version reproduces the same result from its pinned cutoff/input set.

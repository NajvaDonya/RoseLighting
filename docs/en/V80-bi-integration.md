---
id: V80
title: "BI Integration"
locale: en
status: baseline
owner: Data Platform
version: 1.0.0
counterpart: "../fa/V80-bi-integration.md"
---
# V80 — BI Integration
## Purpose
Expose governed semantic data to approved BI tools through stable, secure contracts.
## Scope / non-goals
Includes semantic models, read-only connectivity, SSO, RLS, refresh, lineage and change management; excludes direct production OLTP querying and unmanaged desktop extracts.
## Roles
BI Consumer explores; Modeler builds; Metric Owner certifies; Data Steward governs; Platform Admin connects; Security Auditor reviews.
## Lifecycle
Model `draft → validated → certified → published → deprecated → retired`; connection `requested → approved → active → suspended → revoked`.
## Requirements
- **ANL-80-FR-001:** Every exposed metric MUST declare owner, definition, grain, window/time zone and anti-gaming guardrail.
- **ANL-80-FR-002:** BI access MUST use read-only governed marts/semantic APIs, never production OLTP credentials.
- **ANL-80-FR-003:** SSO identity and group claims MUST map to server-enforced RLS and object permissions.
- **ANL-80-FR-004:** Semantic models MUST version measures, dimensions, joins, units and compatibility policy.
- **ANL-80-FR-005:** Refresh MUST publish cutoff/freshness, retry idempotently and retain last certified model on failure.
- **ANL-80-FR-006:** Breaking changes MUST provide impact analysis, notice, migration window and usage-based retirement check.
## Business and data rules
- **ANL-80-BR-001:** `certified_net_sales`: owner Finance; captured sales less certified adjustments; grain order line; accounting period in business TZ; guardrail ledger reconciliation and refund/margin countermetrics.
- Joins must declare cardinality and prevent fan-out; unknown/null/suppressed are distinct; extract retention is bounded.
## APIs
`/api/v1/bi/models`, `/metrics`, `/lineage`, `/freshness`, `/usage`; integrations may use governed SQL, ODBC/JDBC or semantic endpoints with short-lived credentials and query limits.
## Security and privacy
SSO/MFA, RLS, least privilege, network controls, credential rotation, query audit and egress limits apply. PII columns are denied/masked by purpose. Analytics consent governs eligible behavioral data; deletion/revocation/retention propagate to marts/extracts, with documented legal exceptions.
## Observability
Track refresh/query latency, failures, RLS denials, extract age, lineage break, fan-out anomalies, usage and credential expiry.
## Failure modes
Warehouse outage serves labeled last certified data; SSO/RLS failure denies access; schema break quarantines refresh; runaway query is cancelled; deletion propagation failure alerts.
## Tests
Metric reconciliation, join-cardinality, SSO/RLS, contract compatibility, refresh recovery, load/limits, PII masking and consent/deletion tests.
## Measurable acceptance
- **ANL-80-AC-001:** 100% of published BI metrics have complete five-field contracts and lineage.
- **ANL-80-AC-002:** Cross-role/tenant leakage succeeds zero times in automated tests.
- **ANL-80-AC-003:** Freshness breaches alert within one refresh interval and stale status is visible to consumers.

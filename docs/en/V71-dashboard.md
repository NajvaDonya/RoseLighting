---
id: V71
title: "Dashboard"
locale: en
status: baseline
owner: Analytics Experience
version: 1.0.0
counterpart: "../fa/V71-dashboard.md"
---
# V71 — Dashboard
## Purpose
Deliver trusted, role-aware operational and executive views from governed metrics.
## Scope / non-goals
Includes widgets, filters, freshness, drill-down, sharing and alerts; excludes ad-hoc SQL and replacing source systems.
## Roles
Viewer reads; Analyst configures; Metric Owner certifies; Data Steward governs; Administrator grants access; System refreshes.
## Lifecycle
`draft → reviewed → certified → published → stale|deprecated → archived`; snapshots are immutable.
## Requirements
- **ANL-71-FR-001:** Every widget MUST reference a versioned metric contract and display freshness/window.
- **ANL-71-FR-002:** Filters and drill-downs MUST preserve metric grain and row-level authorization.
- **ANL-71-FR-003:** Dashboards MUST distinguish zero, null, suppressed and unavailable values.
- **ANL-71-FR-004:** Sharing/export MUST re-evaluate recipient permissions and record an audit event.
- **ANL-71-FR-005:** Refresh jobs MUST be idempotent and retain the last certified snapshot on failure.
- **ANL-71-FR-006:** Alerts MUST define threshold, evaluation window, cooldown, owner and recovery state.
## Business and data rules
- **ANL-71-BR-001:** A metric contract requires owner, precise definition, event/entity grain, time window/time zone and anti-gaming guardrail; uncertified metrics are visibly labeled.
- Example: `orders_completed`, owner Sales Ops; paid non-cancelled orders; grain order; trailing day UTC; guardrail excludes test/self-orders and monitors refund rate.
## APIs
`GET /api/v1/analytics/dashboards/{id}`, `/snapshots`, `/drilldowns`; admin widget/certify/publish endpoints; responses include contract version, as-of time and suppression reason.
## Security and privacy
RBAC/RLS, tenant isolation, signed share links, export step-up and audit apply. PII is masked/minimized. Analytics consent limits user-level events; revocation/deletion propagates to eligible stores while required aggregates use documented lawful basis and thresholds.
## Observability
Track freshness lag, query p95, cache hit, contract drift, suppression, alert delivery and authorization denials.
## Failure modes
Warehouse outage serves last snapshot marked stale; metric mismatch blocks certification; unauthorized drill-down returns `403`; partial widget failure is isolated; timezone ambiguity is rejected.
## Tests
Metric golden sets, RLS/RBAC, filter/grain, stale fallback, accessibility/RTL, alert, consent/deletion and load tests.
## Measurable acceptance
- **ANL-71-AC-001:** 100% of published widgets reference a certified five-field metric contract.
- **ANL-71-AC-002:** Dashboard loads within 2 seconds at p95 for the reference layout.
- **ANL-71-AC-003:** Freshness breach is visible and alerted within one refresh interval.

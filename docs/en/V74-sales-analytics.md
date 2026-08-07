---
id: V74
title: "Sales Analytics"
locale: en
status: baseline
owner: Sales Operations
version: 1.0.0
counterpart: "../fa/V74-sales-analytics.md"
---
# V74 — Sales Analytics
## Purpose
Measure sales performance with ledger-reconciled, temporally correct definitions.
## Scope / non-goals
Includes orders, revenue, discounts, tax, refunds, channels, products and forecasts; excludes statutory accounting and salesperson surveillance.
## Roles
Sales Leader consumes; Finance Owner certifies; Analyst explores; Steward governs dimensions; Engineer pipelines; Auditor reconciles.
## Lifecycle
`raw → validated → reconciled → certified → restated`; forecasts are `draft → approved → superseded`.
## Requirements
- **ANL-74-FR-001:** Every metric MUST declare owner, definition, grain, window/time zone and anti-gaming guardrail.
- **ANL-74-FR-002:** Revenue MUST distinguish ordered, authorized, captured, recognized, refunded and net states.
- **ANL-74-FR-003:** Order/product/channel dimensions MUST use event-time-valid attributes and preserve history.
- **ANL-74-FR-004:** Refunds/cancellations MUST restate or offset periods according to the certified accounting policy.
- **ANL-74-FR-005:** Currency conversion MUST pin source rate, timestamp, base currency and rounding rule.
- **ANL-74-FR-006:** Forecasts MUST expose model/version, horizon, interval and backtest accuracy.
## Business and data rules
- **ANL-74-BR-001:** `net_captured_sales`: owner Finance; captured item amounts minus discounts/refunds, tax/shipping per policy; grain order line; accounting day UTC; guardrail ledger reconciliation plus refund/margin countermetrics.
- Test/fraudulent orders are flagged, never silently deleted; late events use event and processing timestamps.
## APIs
`/api/v1/analytics/sales/metrics`, `/series`, `/breakdowns`, `/reconciliation`, `/forecasts`; responses include contract/version/cutoff/currency/quality.
## Security and privacy
RLS by organization/channel, least privilege and export audit apply. Customer PII is unnecessary for standard views and masked in drill-down. Behavioral analytics requires applicable consent; deletion and retention policies propagate without corrupting required financial records.
## Observability
Track source lag, reconciliation variance, late/refund rates, dimension unknowns, forecast drift and query latency.
## Failure modes
Ledger variance marks data uncertified; missing FX blocks converted totals; late refund triggers governed restatement; source outage shows stale cutoff; small cohorts suppress.
## Tests
Ledger golden sets, lifecycle/property, FX/rounding, temporal dimensions, late data, RLS/privacy and forecast backtests.
## Measurable acceptance
- **ANL-74-AC-001:** Certified daily sales reconcile to the source ledger within approved tolerance.
- **ANL-74-AC-002:** 100% of exposed sales metrics have complete five-field contracts.
- **ANL-74-AC-003:** Data freshness is under 15 minutes at p95 for near-real-time views.

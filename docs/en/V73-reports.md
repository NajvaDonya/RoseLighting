---
id: V73
title: "Reports"
locale: en
status: baseline
owner: Reporting Platform
version: 1.0.0
counterpart: "../fa/V73-reports.md"
---
# V73 — Reports
## Purpose
Generate governed, repeatable operational and regulatory reports.
## Scope / non-goals
Includes templates, parameters, schedules, snapshots, distribution and retention; excludes unrestricted query execution.
## Roles
Viewer runs; Designer builds; Metric Owner certifies; Approver authorizes sensitive reports; Recipient receives; Admin schedules.
## Lifecycle
Template `draft → certified → active → deprecated`; run `queued → running → completed|failed → expired`.
## Requirements
- **ANL-73-FR-001:** Report measures MUST reference contracts with owner, definition, grain, window and anti-gaming guardrail.
- **ANL-73-FR-002:** Runs MUST pin template, parameters, data cutoff, locale and authorization context.
- **ANL-73-FR-003:** Large reports MUST execute asynchronously with progress, cancellation and bounded resources.
- **ANL-73-FR-004:** Distribution MUST verify recipients at delivery time and use expiring access.
- **ANL-73-FR-005:** Suppression, rounding, currency and time-zone rules MUST be explicit in output.
- **ANL-73-FR-006:** Scheduled retries MUST be idempotent and never send duplicate reports.
## Business and data rules
- **ANL-73-BR-001:** Historical snapshots are immutable; regenerated outputs are new runs.
- Example `net_sales`: owner Finance; captured sales less refunds/discounts excluding tax per policy; grain order line; accounting month; guardrail reconciliation to ledger and return-rate countermetric.
## APIs
`/api/v1/reports/templates`, `/runs`, `/schedules`, `/artifacts`; create-run returns `202`; downloads use short-lived signed references.
## Security and privacy
RBAC/RLS, step-up for sensitive schedules, encryption and audit apply. PII is masked by purpose and recipient. User-level analytics requires applicable consent; retention, legal hold, revocation/deletion and export logging apply.
## Observability
Track queue/run latency, failure, resource use, delivery, duplicate suppression, freshness and download access.
## Failure modes
Warehouse outage fails or serves labeled snapshot by policy; revoked recipient blocks delivery; timeout cancels safely; artifact failure retries; stale contract blocks certification.
## Tests
Golden outputs, parameter/RLS, scheduling/idempotency, locale/RTL, large-run cancellation, delivery, privacy and retention tests.
## Measurable acceptance
- **ANL-73-AC-001:** 100% of certified report metrics have complete five-field contracts.
- **ANL-73-AC-002:** Standard reports finish within 60 seconds at p95 on the reference dataset.
- **ANL-73-AC-003:** Replay produces no duplicate delivery and identical pinned output checksum.

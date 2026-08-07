---
id: V88
title: Monitoring
locale: en
status: baseline
---
# Monitoring
## Scope and non-goals
Defines service health, SLI/SLO dashboards, alerts, and ownership; it does not replace debugging logs or business analytics.
## Requirements
- **V88-REQ-001:** Every production service MUST expose availability, latency, traffic, errors, and saturation.
- **V88-REQ-002:** Alerts MUST map to user impact or imminent exhaustion and identify owner, severity, runbook, and escalation.
- **V88-REQ-003:** SLOs MUST use windowed error budgets with burn-rate alerts.
- **V88-REQ-004:** Synthetic checks MUST cover critical purchase paths from two locations.
## Invariants
Monitoring failure cannot fail requests; metric labels are bounded; paging alerts are actionable and deduplicated.
## Security
Protect telemetry endpoints, remove personal data, restrict dashboards, audit changes, and separate tenant labels.
## Observability
Monitor the monitoring stack: ingestion lag, dropped series, evaluator failures, notification delivery, and collector health.
## Failure modes
Telemetry loss raises a distinct alert; noisy pages are suppressed only with expiry; provider loss uses a secondary status path.
## Tests
Test alert rules, routing, synthetic journeys, dashboard queries, cardinality budgets, notification failure, and game-day paging.
## Acceptance criteria
- **V88-AC-001:** Critical incidents page an owner within 5 minutes.
- **V88-AC-002:** Synthetic purchase checks run every minute with 99% execution success.
- **V88-AC-003:** Quarterly alert tests achieve 100% correct routing.

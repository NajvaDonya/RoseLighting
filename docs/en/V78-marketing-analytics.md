---
id: V78
title: "Marketing Analytics"
locale: en
status: baseline
owner: Marketing Operations
version: 1.0.0
counterpart: "../fa/V78-marketing-analytics.md"
---
# V78 — Marketing Analytics
## Purpose
Measure campaign reach, acquisition and incrementality under consent and attribution constraints.
## Scope / non-goals
Includes campaign taxonomy, spend, sessions, leads, conversions, experiments and attribution; excludes fingerprinting, dark patterns and claiming causal lift from observational attribution.
## Roles
Marketer tags; Channel Owner supplies spend; Analyst evaluates; Metric Owner certifies; Privacy Owner approves; Finance reconciles.
## Lifecycle
Campaign `planned → active → ended → reconciled`; data `collected → consent-filtered → attributed → certified → expired`.
## Requirements
- **ANL-78-FR-001:** Metrics MUST declare owner, definition, touchpoint/entity grain, window/time zone and anti-gaming guardrail.
- **ANL-78-FR-002:** Campaigns MUST use validated immutable IDs and governed source/medium taxonomy.
- **ANL-78-FR-003:** Attribution MUST expose model, lookback window, eligible touches and unattributed share.
- **ANL-78-FR-004:** Incrementality claims MUST require randomized or approved quasi-experimental evidence with uncertainty.
- **ANL-78-FR-005:** Spend/revenue MUST reconcile currency, tax, credits and provider cutoff.
- **ANL-78-FR-006:** Activation destinations MUST enforce consent, purpose, expiry and suppression lists.
## Business and data rules
- **ANL-78-BR-001:** `incremental_conversion_rate`: owner Growth Science; treatment-minus-control qualified conversion; grain eligible visitor; experiment window plus declared maturation; guardrail SRM/bot exclusions and margin/unsubscribe countermetrics.
- Direct/unknown remains explicit; last-click is descriptive, not causal; late conversions follow pinned windows.
## APIs
`/api/v1/analytics/marketing/campaigns`, `/attribution`, `/experiments`, `/spend`, `/activation`; responses include model/window/cutoff/quality.
## Security and privacy
Consent management gates cookies/events/activation; Global Privacy Control is honored where applicable. PII is pseudonymized/minimized, never placed in campaign URLs, and subject to access/deletion/retention. Destination credentials and exports are restricted/audited.
## Observability
Track consent rate, tag loss, unattributed share, spend variance, sample-ratio mismatch, activation rejects and deletion propagation.
## Failure modes
Consent unknown fails closed for optional tracking; provider lag marks provisional; taxonomy error quarantines events; SRM invalidates experiment; destination outage retries safely.
## Tests
Tag taxonomy, attribution golden sets, experiment/SRM, spend FX reconciliation, consent/GPC, suppression, deletion and tenant-access tests.
## Measurable acceptance
- **ANL-78-AC-001:** 100% of active marketing metrics have complete five-field contracts.
- **ANL-78-AC-002:** No optional event or activation occurs without required consent in automated journeys.
- **ANL-78-AC-003:** Spend reconciles to provider statements within the approved tolerance.

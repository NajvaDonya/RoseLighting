---
version: V59
title: AI Monitoring
locale: en
status: implementation-ready
---
# AI Monitoring
## Scope / non-goals
Detects AI reliability, quality, safety, privacy, drift, and cost incidents; excludes replacing product-domain monitoring or automatic retraining.
## Actors
On-call, AI platform, Product owner, Data/ML, Security, Privacy, Provider, FinOps.
## Lifecycle / state machine
Signal: `HEALTHY -> WARNING -> INCIDENT -> MITIGATED -> RECOVERED -> REVIEWED`; false signals become `DISMISSED`.
## Requirements
- **AIM-001** Collect consent-compatible minimized telemetry with purpose tags and no raw sensitive prompts by default.
- **AIM-002** Enforce trace/sample/incident retention, regional storage, deletion propagation, and access expiry.
- **AIM-003** Monitor versioned evaluation datasets and live slices for quality, bias, safety, grounding, privacy, and drift.
- **AIM-004** Provide safety thresholds, human on-call escalation, kill switches, and auditable mitigation.
- **AIM-005** Normalize provider metrics and support provider/model failover plus deterministic product fallback.
- **AIM-006** Alert on token/compute/unit-cost anomalies, budgets, cardinality, sampling cost, and monitoring overhead.
## Invariants
Every production model has owner/runbook; alerts identify exact versions; telemetry cannot bypass consent; critical safety alerts are never cost-sampled away.
## API / data impact
Telemetry ingest, health, incident, mute/resolve APIs. Store redacted traces, consent/retention class, eval baselines, thresholds, incidents, provider/cost dimensions.
## Security / privacy
Redaction/DLP, encryption, tenant isolation, scoped on-call access, immutable incident audit, signed alerts, secret scanning.
## Observability
Coverage, alert latency/noise, drift and safety rates, provider health, fallback, deletion backlog, telemetry loss, monitoring cost.
## Failure handling
Independent watchdogs, local buffering, redundant alert channels, conservative kill switch, last-good model/provider and non-AI fallback.
## Testing
Synthetic canaries, consent/deletion, redaction, eval drift, adversarial safety, provider outage, alert routing, chaos and cost limits.
## Measurable acceptance criteria
100% active models covered; critical detection <2 min; false-positive rate <5%; fallback <60 s; telemetry deletion <24 h; overhead <3%.

---
id: V77
title: "AI Analytics Platform"
locale: en
status: baseline
owner: AI Insights
version: 1.0.0
counterpart: "../fa/V77-ai-analytics-platform.md"
---
# V77 — AI Analytics Platform
## Purpose
Evaluate AI quality, safety, adoption, latency and cost with reproducible evidence.
## Scope / non-goals
Includes run telemetry, datasets, evaluations, human review, experiments and cost; excludes training on customer data without separate approval and using conversion alone as quality.
## Roles
AI Owner defines; Evaluator reviews; Data Steward approves datasets; Engineer instruments; Product Analyst consumes; Auditor inspects.
## Lifecycle
Dataset/model/prompt `draft → validated → approved → active → superseded`; evaluation `queued → running → reviewed → accepted|rejected`.
## Requirements
- **ANL-77-FR-001:** Every metric MUST specify owner, definition, run/item grain, window and anti-gaming guardrail.
- **ANL-77-FR-002:** Runs MUST trace model, prompt, retrieval corpus, parameters, feature flag, latency, tokens and cost.
- **ANL-77-FR-003:** Evaluations MUST pin versioned datasets, rubric, reviewer protocol, baseline and threshold.
- **ANL-77-FR-004:** Human ratings MUST measure agreement and separate quality, safety and policy dimensions.
- **ANL-77-FR-005:** Online experiments MUST predeclare assignment, primary metric, guardrails and stopping rules.
- **ANL-77-FR-006:** Release gates MUST block versions that regress required safety/quality/cost thresholds.
## Business and data rules
- **ANL-77-BR-001:** `task_success_rate`: owner AI Product; accepted task outcomes/rated eligible runs; grain run; rolling 7 days; guardrail fixed reference set, complaint/safety/cost countermetrics and no cherry-picking.
- Advisory output and uncertainty remain visible; deleted/opted-out content is removed from eligible datasets and future retrieval.
## APIs
`/api/v1/ai-analytics/runs`, `/evaluations`, `/datasets`, `/metrics`, `/release-gates`; raw prompts/outputs require privileged scoped access.
## Security and privacy
Encrypt/redact prompts, isolate tenants, resist prompt injection in analytics views and audit dataset access. PII and images require explicit purpose, consent and retention; analytics consent, revocation/deletion and dataset lineage apply. No sensitive inference without approval.
## Observability
Track evaluation lag, safety incidents, drift, latency, cost, token anomalies, reviewer agreement and gate status.
## Failure modes
Evaluator outage queues; missing lineage blocks acceptance; cost feed marks provisional; unsafe sample escalates; deletion rebuilds affected dataset/projection.
## Tests
Reference-set regression, rubric agreement, lineage, gate, adversarial safety, tenant/privacy, consent/deletion and cost reconciliation tests.
## Measurable acceptance
- **ANL-77-AC-001:** 100% of release metrics have complete five-field contracts.
- **ANL-77-AC-002:** No model version deploys while a mandatory gate is failed or unknown.
- **ANL-77-AC-003:** Every sampled production run resolves to model/prompt/corpus versions and consent-safe lineage.

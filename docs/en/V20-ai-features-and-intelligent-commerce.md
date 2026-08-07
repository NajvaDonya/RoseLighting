---
id: V20
title: "AI Features and Intelligent Commerce"
locale: en
status: baseline
owner: AI Product
version: 1.0.0
counterpart: "../fa/V20-ai-features-and-intelligent-commerce.md"
---
# V20 — AI Features and Intelligent Commerce

## Purpose and outcomes
Deliver advisory visualizer, recommendation, and search capabilities with deterministic commercial constraints, measurable quality, privacy, cost control, and safe rollback. Autonomous purchasing and unsupported claims are out of scope.

## Actors and scope
Customers consent and submit room/project data; merchandisers define compatibility; reviewers label evaluation sets; AI services retrieve/generate/rank; operators monitor, disable, and investigate; vendors process only contracted purposes.

```mermaid
flowchart LR
  Consent --> Asset[Encrypted Asset]
  Asset --> Run[Versioned AI Run]
  Catalog[Eligible Catalog] --> Filter[Deterministic Constraints]
  Filter --> Rank[Model Ranking]
  Run --> Eval[Quality/Safety Evaluation]
  Rank --> Disclosure[Advisory Result + Uncertainty]
```

## Functional requirements
- **QLT-20-FR-001:** Every run MUST record consent purpose, actor/project, input/output references, prompt/model/retrieval versions, parameters, latency, cost, safety result, and deletion/retention state.
- **QLT-20-FR-002:** Recommendations MUST apply deterministic compatibility, eligibility, price/locale, and availability filters before ranking; unavailable products MUST be excluded before ranking.
- **QLT-20-FR-003:** Visualizer/search/recommendation MUST disclose advisory status and uncertainty, preserve source material, support feedback, and provide non-AI fallback.
- **QLT-20-FR-004:** Release MUST use versioned representative evaluation datasets with provenance, consent/license, segmentation, leakage checks, baselines, metrics, thresholds, and reviewer protocol.

## Business rules
- **QLT-20-BR-001:** Room images require purpose-specific consent, configurable retention, user deletion, vendor deletion propagation, and prohibition on unrelated training unless separately opted in.
- **QLT-20-BR-002:** Conversion alone cannot establish quality; evaluation also measures constraints, relevance, diversity, harmful artifacts, fairness segments, and user complaints.
- **QLT-20-BR-003:** Model/prompt/index changes are versioned releases behind feature flags with budget and kill switch.

## Data, API, security, and observability
Assets are encrypted, tenant-scoped, malware-checked, access-logged, and deleted through verifiable jobs. APIs submit idempotent jobs and expose status/cancel/delete without provider internals. Logs contain IDs, not raw prompts/images/PII. Observe queue-time and run-time p50/p95/p99 separately, success/timeout/safety refusal, constraint violations, drift, cost per accepted result, deletion lag, and vendor failure.

## Failure modes
Provider outage preserves project and offers retry/fallback; unsafe output is suppressed and reviewed; budget breach throttles/disables; stale inventory is filtered again before display; deletion failure retries to dead letter and pages privacy owner; model regression automatically rolls back flag/version.

## Verification
Offline reference-set evaluation, blinded human review, adversarial/privacy tests, prompt-injection/data-exfiltration tests, retrieval/availability property tests, contract/load/cost tests, deletion propagation exercise, canary/A-B guardrails, and production drift review.

## Measurable acceptance criteria
- **QLT-20-AC-001:** Visualizer reference set meets approved per-segment thresholds for placement, scale, perspective, lighting, and harmful-artifact rate; no aggregate score may hide a failing protected/high-risk segment.
- **QLT-20-AC-002:** Recommendation evaluation reports constraint satisfaction =100%, excludes unavailable items =100%, and meets approved nDCG/diversity baselines on the versioned dataset.
- **QLT-20-AC-003:** 100% sampled AI runs are reproducible to recorded configuration and have consent/retention lineage; deletion completes within policy SLA and vendor confirmation is retained.
- **QLT-20-AC-004:** Load report separates queue/run p50/p95/p99 and proves cost per accepted result stays below the release budget with kill-switch drill completed.

## Dependencies and traceability
Depends on V01–V05, V09–V11, V13, V15–V18. FR-001→run lineage schema; FR-002→constraint property tests; FR-003→UX/fallback E2E; FR-004→dataset card/evaluation report. Privacy, model, and threshold changes require named approval and evidence.

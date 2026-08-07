---
id: V18
title: "Enterprise Testing Strategy"
locale: en
status: baseline
owner: Quality Engineering
version: 1.0.0
counterpart: "../fa/V18-enterprise-testing-strategy.md"
---
# V18 — Enterprise Testing Strategy

## Purpose and outcomes
Provide risk-based evidence that RCP preserves commercial, security, privacy, accessibility, and reliability invariants. A global line-coverage percentage is diagnostic only and MUST NOT be used as proof of quality.

## Scope and actors
**In:** unit, property/mutation, integration, API/contract, E2E, accessibility/visual, security, performance, resilience, migration, and AI evaluation tests. **Out:** duplicating every assertion at every layer. Developers own component evidence; QA owns strategy/journeys; security owns abuse cases; SRE owns recovery/load; product owns acceptance examples.

## Functional requirements
- **QLT-18-FR-001:** Each changed requirement MUST receive a risk score from impact, likelihood, detectability, and change complexity, with a documented test selection.
- **QLT-18-FR-002:** Critical pricing, inventory, authorization, payment, privacy, and order-state rules MUST have branch/boundary tests plus mutation-sensitive or property/concurrency evidence.
- **QLT-18-FR-003:** Integration/API tests MUST use disposable PostgreSQL/Redis-compatible infrastructure; provider tests use contract-compliant sandboxes or recorded deterministic fakes when no sandbox exists.
- **QLT-18-FR-004:** E2E MUST cover critical Persian RTL mobile/desktop journeys while lower layers cover combinatorial policy.

## Business rules
- **QLT-18-BR-001:** Flaky tests are defects: quarantine requires owner, issue, expiry, and preserved signal; critical gates cannot be silently retried to green.
- **QLT-18-BR-002:** Test data is synthetic/minimized; production data requires approved anonymization and purpose.

## Data/API/security/observability
Datasets and fixtures are versioned with provenance. Contract suites validate OpenAPI, provider callbacks, idempotency, error codes, pagination, and compatibility. CI publishes duration, failure class, flake rate, mutation score for selected critical modules, escaped defects, and requirement coverage—without secrets or customer content.

## Failure modes
Unavailable sandbox uses approved deterministic fake and records limitation; nondeterminism freezes clock/randomness; environment drift invalidates result; load test without named dataset/concurrency is rejected; a failing critical invariant blocks release.

## Verification
Risk review, test-code review, mutation sampling, seed replay, clean-environment execution, defect injection, migration rehearsal, accessibility/manual screen reader checks, and chaos/game-day evidence.

## Measurable acceptance criteria
- **QLT-18-AC-001:** 100% of release-critical requirements map to passing evidence or an approved time-bounded exception.
- **QLT-18-AC-002:** Changed critical-rule modules achieve ≥90% branch coverage and an approved mutation score threshold (initially ≥70%), while teams investigate surviving high-risk mutants; these thresholds do not replace scenario review.
- **QLT-18-AC-003:** Main-branch critical-suite flake rate is <0.5% over 30 days; no quarantined critical test exceeds seven days.
- **QLT-18-AC-004:** Performance reports name build, environment, dataset, concurrency, warm-up, duration, p50/p95/p99, errors, and saturation.

## Dependencies and traceability
Depends on V01–V17 and V19–V20. FR-001→risk matrix; FR-002→critical policy suites/mutation report; FR-003→test environment/contracts; FR-004→Playwright/a11y evidence.

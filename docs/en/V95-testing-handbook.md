---
id: V95
title: Testing Handbook
locale: en
status: baseline
---
# Testing Handbook
## Scope and non-goals
Defines risk-based unit, integration, contract, end-to-end, performance, and security testing; coverage percentage alone is not quality.
## Requirements
- **V95-REQ-001:** Tests MUST be deterministic, isolated, independently repeatable, and own their data.
- **V95-REQ-002:** Each critical journey MUST have API contract, integration, and production-like end-to-end coverage.
- **V95-REQ-003:** Defect fixes MUST add a failing regression test before or with the fix.
- **V95-REQ-004:** CI MUST quarantine no test silently; flaky tests have owner, ticket, and expiry.
## Invariants
Production is never test data; clocks/network/external systems are controlled; assertions test behavior, not implementation trivia.
## Security
Use synthetic/masked fixtures, scan dependencies and code, test authorization boundaries, and protect test credentials.
## Observability
Publish duration, pass/fail, flake rate, retries, coverage trends, escaped defects, and slowest suites.
## Failure modes
Infrastructure failures are distinguished from product failures; unavailable dependencies use explicit stubs only at intended boundaries.
## Tests
The test system self-tests fixtures, cleanup, parallel isolation, reports, timeouts, mutation sensitivity, and failure capture.
## Acceptance criteria
- **V95-AC-001:** Critical suites have below 0.5% flake rate over 30 days.
- **V95-AC-002:** PR verification completes within 15 minutes at p95.
- **V95-AC-003:** 100% of critical authorization routes have negative tests.

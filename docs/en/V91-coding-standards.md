---
id: V91
title: Coding Standards
locale: en
status: baseline
---
# Coding Standards
## Scope and non-goals
Defines maintainable TypeScript, API, database, and UI conventions; it does not mandate personal editor preferences.
## Requirements
- **V91-REQ-001:** Code MUST pass formatting, linting, type checking, tests, and dependency checks in CI.
- **V91-REQ-002:** Modules MUST expose narrow interfaces, validate external input, and avoid circular dependencies.
- **V91-REQ-003:** Errors MUST be typed, contextual, safely surfaced, and never silently swallowed.
- **V91-REQ-004:** Public behavior, non-obvious tradeoffs, migrations, and security assumptions MUST be documented.
## Invariants
Business rules live outside controllers/components; time and randomness are injectable; unsafe casts require justification.
## Security
Use parameterized queries, output encoding, secret-free code, approved cryptography, dependency pinning, and threat-aware review.
## Observability
New critical paths add structured events, metrics, trace spans, and ownership without high-cardinality labels.
## Failure modes
CI blocks violations; emergency exceptions are time-bounded and tracked; deprecations include migration and removal dates.
## Tests
Require unit tests for rules, integration tests at boundaries, regression tests for defects, and static analysis.
## Acceptance criteria
- **V91-AC-001:** Main branch has zero formatter, lint, type, or test failures.
- **V91-AC-002:** Changed critical code receives two-person review.
- **V91-AC-003:** Approved exceptions expire within 30 days.

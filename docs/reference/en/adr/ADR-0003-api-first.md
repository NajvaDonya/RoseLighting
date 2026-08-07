---
id: ADR-0003
locale: en
status: accepted
---
# ADR-0003: API First
## Context and decision
Web, automation, and future clients need one reviewable interface. OpenAPI is designed before implementation and is the baseline for typed clients, validation, examples, and contract tests.
## Consequences
Stable errors, idempotency, pagination, locale, auth, and compatibility become explicit. CI detects implementation/contract drift and consumer breakage. Breaking changes require versioning and migration; additive changes still need review. This adds design effort but reduces integration ambiguity and enables independent client work.

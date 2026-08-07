---
version: V60
title: AI SDK
locale: en
status: implementation-ready
---
# AI SDK
## Scope / non-goals
Provides typed clients for governed inference, streaming, tools, evaluation, telemetry, and budgets; excludes embedding provider-specific APIs in products.
## Actors
Application developer, Product service, SDK, AI gateway, Provider, Security, Privacy, FinOps.
## Lifecycle / state machine
SDK release: `DRAFT -> TESTED -> APPROVED -> STABLE -> DEPRECATED -> UNSUPPORTED`; request: `CREATED -> VALIDATED -> RUNNING -> COMPLETED | FAILED | CANCELLED | FALLBACK`.
## Requirements
- **SDK-001** Require purpose/consent context and reject calls missing mandated consent evidence.
- **SDK-002** Expose retention/training-opt-out/data-region controls and propagate deletion/cancellation where supported.
- **SDK-003** Include test harnesses for versioned evaluation datasets, fixtures, safety assertions, and reproducible provider comparisons.
- **SDK-004** Default to safe timeouts, output schemas, injection/tool boundaries, redaction, human escalation, and cancellation.
- **SDK-005** Offer provider-neutral interfaces, capability discovery, adapter conformance, exportable traces, and configured deterministic fallback.
- **SDK-006** Return token/compute/cost estimates and actuals; enforce per-call/session budgets, caching, and retry ceilings.
## Invariants
Secrets never serialize to logs; consent/policy accompanies every call; retries are bounded/idempotent where declared; provider types do not leak into domain APIs.
## API / data impact
Typed `generate`, `stream`, `embed`, `evaluate`, `cancel` clients and middleware. Metadata includes request ID, consent/retention, model/prompt/policy versions, usage/cost, fallback.
## Security / privacy
Secure credential providers, TLS, redaction hooks, tenant isolation, signed packages/SBOM, dependency scanning, least-privilege tools and audit.
## Observability
OpenTelemetry spans/metrics for latency, error, safety, eval, fallback, provider, tokens/compute/cost without sensitive payloads.
## Failure handling
Typed errors, cancellation, backoff/circuit breaker, unknown-state guidance, provider failover, deterministic fallback, no silent unsafe downgrade.
## Testing
Unit/types, adapter contracts, consent/retention, eval fixtures, injection/tools, provider parity, fallback, retry/cancel, compatibility, load and budgets.
## Measurable acceptance criteria
100% calls carry policy metadata; >=95% API compatibility coverage; fallback <2 s; zero secret leaks in scans; cost estimate error <10%; critical CVEs zero.

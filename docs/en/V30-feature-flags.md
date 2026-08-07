---
id: V30
title: Feature Flags
language: en
status: specification
version: 1.0
counterpart: "../fa/V30-feature-flags.md"
---
# Feature Flags
## Scope and non-goals
Defines flag declaration, targeting, deterministic evaluation, rollout, kill switches, exposure events, and retirement. General settings and full statistical experimentation are excluded.
## Actors
Product owner, release operator, developer, application service, flag service, user, and auditor.
## Domain model and lifecycle
`FlagDefinition`, `Rule`, `Variation`, `Environment`, `EvaluationContext`, and `Exposure`. Flag lifecycle is `draft → active → fully-rolled-out|disabled → archived`.
```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Active: approve
  Active --> Disabled: kill switch
  Active --> FullyRolledOut
  Disabled --> Active: authorized restore
  FullyRolledOut --> Archived: code removed
```
## Functional requirements
- **V30-FR-01** Flags shall declare owner, type, variations, default, environments, expiry, and safe fallback.
- **V30-FR-02** Evaluation shall be deterministic for identical flag version and normalized context.
- **V30-FR-03** Targeting shall use allowlisted attributes and stable percentage bucketing.
- **V30-FR-04** Production changes shall support preview, approval, staged rollout, scheduled activation, and immediate disable.
- **V30-FR-05** SDKs shall cache signed/versioned snapshots and use the declared fallback during service outage.
- **V30-FR-06** Exposure events shall deduplicate per evaluation unit and exclude raw sensitive attributes.
- **V30-FR-07** Flag dependencies shall reject cycles and evaluate fail-safe when prerequisites are unmet.
- **V30-FR-08** Expired, permanently on/off, and unused flags shall be reported for code removal.
## Business invariants
Unknown flags return explicit fallback; bucketing never changes without salt/version change; environment data is isolated; disabled kill switches override targeting; archived flags cannot reactivate.
## API and data impact
Provide flag CRUD, validate, evaluate/bulk-evaluate, publish, rollback, kill, snapshot, and exposure APIs. Store immutable versions, targeting hashes, approvals, and lifecycle metadata.
## Security and privacy
Restrict production publication, sign snapshots, validate environment/tenant context, minimize targeting attributes, prevent client-side secret flags, redact audit, and rate-limit evaluation abuse.
## Reliability and observability
Track evaluation latency/error, fallback rate, snapshot age, distribution by variation, publication lag, kill-switch propagation, exposure loss, and stale flags. Data-plane evaluation remains local when possible.
## Failure modes
Control-plane outage uses last-known-good; corrupt snapshot uses fallback and alerts; rule error blocks publish; context omission follows explicit rule; exposure pipeline loss does not alter evaluation; rollback restores version.
## Tests
Golden-test rules, property-test bucketing, test dependency cycles, environment isolation, snapshots/signatures, fallback, propagation, approvals, concurrency, SDK parity, and flag retirement.
## Measurable acceptance criteria
- **V30-AC-01** p99 local evaluation is ≤5 ms.
- **V30-AC-02** Emergency disable reaches 99.9% of healthy instances within 30 seconds.
- **V30-AC-03** SDK implementations produce identical outcomes for the shared conformance suite.
- **V30-AC-04** Every active flag has owner and expiry; stale-flag reports run at least weekly.

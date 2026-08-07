---
id: V21
title: Mobile App Architecture
language: en
status: specification
version: 1.0
counterpart: "../fa/V21-mobile-app-architecture.md"
---
# Mobile App Architecture
## Scope and non-goals
Defines native iOS/Android layering, synchronization, navigation, releases, and telemetry. It does not prescribe visual design, store marketing, or backend internals.
## Actors
Customer, dealer, support agent, mobile client, API gateway, push provider, and release operator.
## Domain model and lifecycle
`AppInstallation` owns device metadata, push token, consent, app version, and session references. `SyncCursor` advances per resource; `OfflineMutation` moves `queued → sending → applied|conflicted|failed`; `Release` moves `internal → staged → general → retired`.
```mermaid
stateDiagram-v2
  [*] --> Queued
  Queued --> Sending
  Sending --> Applied
  Sending --> Conflicted
  Sending --> Failed
  Failed --> Queued: retry
```
## Functional requirements
- **V21-FR-01** The client shall separate presentation, application, domain, and infrastructure modules with dependency direction toward domain.
- **V21-FR-02** The client shall persist only explicitly cacheable responses and encrypt session material at rest.
- **V21-FR-03** The sync worker shall use idempotency keys, cursors, bounded retries, and deterministic conflict rules.
- **V21-FR-04** Universal/deep links shall validate route parameters and require authorization before protected screens render.
- **V21-FR-05** Push tokens shall be registered per installation, rotated safely, and removed after logout or provider rejection.
- **V21-FR-06** Release configuration shall support minimum-version enforcement, staged rollout, remote kill switches, and rollback.
- **V21-FR-07** Accessibility, localization, and right-to-left layout shall be testable properties of every screen.
- **V21-FR-08** Telemetry shall correlate crashes and network calls without recording secrets or sensitive field values.
## Business invariants
One active refresh credential per installation/session pair; server state wins for authorization and prices; duplicate offline mutations have one effect; unsupported app versions cannot perform writes.
## API and data impact
Requires installation registration, bootstrap/config, token refresh, cursor-based sync, mutation idempotency, and push acknowledgement endpoints. Store schema versions and migration outcomes locally.
## Security and privacy
Use platform keystores, certificate validation, PKCE, short-lived access tokens, rooted-device risk signals, consent-aware analytics, and remote logout. Never log tokens, passwords, precise location, or message bodies.
## Reliability and observability
Expose cold-start, crash-free session, ANR, sync lag, mutation failure, API latency, and adoption metrics by version/OS. Offline reads degrade to labeled cached data; queues apply exponential backoff with jitter.
## Failure modes
Expired credentials trigger one refresh then reauthentication; schema migration failure preserves recoverable data and blocks writes; token rejection re-registers; conflict presents a safe resolution; bad release is disabled by kill switch.
## Tests
Unit-test reducers, conflict rules, migrations, and route guards; contract-test API models; integration-test offline/online transitions and token rotation; UI-test RTL/accessibility; chaos-test packet loss and process death.
## Measurable acceptance criteria
- **V21-AC-01** ≥99.8% crash-free sessions and p95 warm start ≤1.5 seconds on supported reference devices.
- **V21-AC-02** 99% of queued mutations synchronize within 60 seconds after connectivity returns, with no duplicate effects.
- **V21-AC-03** All protected deep links deny unauthorized access and all automated accessibility checks pass.
- **V21-AC-04** A staged release can be halted or feature-disabled within 10 minutes without a store release.

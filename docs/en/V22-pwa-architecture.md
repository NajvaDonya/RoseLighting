---
id: V22
title: PWA Architecture
language: en
status: specification
version: 1.0
counterpart: "../fa/V22-pwa-architecture.md"
---
# PWA Architecture
## Scope and non-goals
Defines installable web application boundaries, service-worker caching, offline behavior, updates, and browser compatibility. It excludes native wrappers, SEO content strategy, and backend implementation.
## Actors
Visitor, authenticated user, browser, service worker, web server, API gateway, push provider, and release operator.
## Domain model and lifecycle
`WebInstallation` records browser capabilities and consent. `CacheEntry` has policy, revision, expiry, and integrity; `PendingRequest` moves `queued → replaying → applied|rejected`; `WorkerVersion` moves `installing → waiting → active → redundant`.
```mermaid
stateDiagram-v2
  [*] --> Installing
  Installing --> Waiting
  Waiting --> Active: user-approved activation
  Active --> Redundant: successor activated
```
## Functional requirements
- **V22-FR-01** The app shall use an application shell whose domain modules do not depend on browser adapters.
- **V22-FR-02** The service worker shall precache revisioned static assets and apply explicit runtime policies by resource class.
- **V22-FR-03** Sensitive or user-specific responses shall not enter shared caches and shall be purged on logout.
- **V22-FR-04** Offline writes shall use idempotency keys and expose queued, applied, rejected, and conflicted status.
- **V22-FR-05** Worker updates shall avoid mixed asset versions and prompt before disrupting an active transaction.
- **V22-FR-06** Install and push prompts shall follow capability detection, user intent, and consent.
- **V22-FR-07** Navigation fallback shall serve only valid app routes and never mask API or asset failures.
- **V22-FR-08** The app shall support documented browser/version thresholds, RTL, keyboard use, and WCAG checks.
## Business invariants
Authorization is always server-validated; cached prices are visibly stale and never final at checkout; one replay key has one effect; a page and its loaded chunks belong to one compatible release.
## API and data impact
Requires a versioned manifest, bootstrap/config endpoint, cursor sync, idempotent mutation API, push subscription endpoints, and cache-control/Vary contracts. IndexedDB schemas require forward migrations.
## Security and privacy
Enforce TLS, CSP, Trusted Types where supported, secure cookies or protected token storage, CSRF defenses, dependency integrity, cache partitioning, and analytics consent. Service workers must not cache credentials or PII exports.
## Reliability and observability
Measure Core Web Vitals, install success, worker activation, cache hit ratio, replay age/failures, and errors by browser/release. Cap cache and queue sizes; use jittered replay and online probes.
## Failure modes
Quota exhaustion evicts nonessential caches; corrupt IndexedDB triggers recoverable reset; incompatible worker waits or rolls back; revoked push subscriptions are removed; offline checkout is blocked with a clear reason.
## Tests
Unit-test cache routing and serializers; contract-test headers/manifests; integration-test update races and replay; browser-test supported matrix, RTL, keyboard and offline states; security-test CSP and cache leakage.
## Measurable acceptance criteria
- **V22-AC-01** Lighthouse PWA installability passes and p75 LCP is ≤2.5 seconds on the reference profile.
- **V22-AC-02** 99% of queued eligible writes replay within 60 seconds of stable connectivity without duplicate effects.
- **V22-AC-03** Automated tests prove no authenticated response remains accessible after logout.
- **V22-AC-04** A worker rollout can be stopped within 10 minutes and produces zero mixed-version asset failures in testing.

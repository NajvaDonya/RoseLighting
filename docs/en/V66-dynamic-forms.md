---
id: V66
title: "Dynamic Forms"
locale: en
status: baseline
owner: Experience Platform
version: 1.0.0
counterpart: "../fa/V66-dynamic-forms.md"
---
# V66 — Dynamic Forms
## Purpose
Build governed, accessible forms with secure submission workflows.
## Scope / non-goals
Includes schema, conditional fields, localization, validation, consent, routing and retention; excludes payment-card capture and executable custom code.
## Roles
Builder designs; Privacy Owner approves collection; Editor localizes; Publisher activates; Operator handles submissions; Admin grants access.
## Lifecycle
Form `draft → review → active → paused → retired`; submission `received → validated → routed → resolved|rejected → retained|deleted`.
## Requirements
- **CMS-66-FR-001:** Forms MUST use versioned schemas with stable field IDs and localized labels/errors.
- **CMS-66-FR-002:** Server validation MUST be authoritative and conditional logic deterministic.
- **CMS-66-FR-003:** Required purpose, privacy notice and consent evidence MUST be captured separately from marketing consent.
- **CMS-66-FR-004:** Submission retries MUST deduplicate without losing the original outcome.
- **CMS-66-FR-005:** Routing MUST use allow-listed destinations with bounded retries and dead-letter recovery.
- **CMS-66-FR-006:** Operators MUST export/delete only within field-level permissions and retention policy.
## Business and data rules
- **CMS-66-BR-001:** A published schema version is immutable; sensitive fields require classification, owner and retention before activation.
- Encrypt sensitive values; store consent text/version/time/source; files remain quarantined until scanned.
## APIs
`GET /api/v1/forms/{key}`, `POST /api/v1/forms/{key}/submissions`; admin schema/version/publish/submission endpoints; submit accepts idempotency key and returns opaque receipt.
## Security and privacy
CSRF/bot/rate controls, RBAC, upload scanning and output encoding apply. Minimize PII, prohibit secrets/card data, separate analytics consent, honor revocation/access/deletion, and redact logs/events.
## Observability
Track validation, completion, spam, routing lag/failure, consent version, deletion SLA and queue depth without field values.
## Failure modes
Stale schema returns refresh guidance; destination outage queues safely; malware rejects attachment; duplicate returns original receipt; deletion dependency is retried/audited.
## Tests
Schema/property, conditional logic, a11y/RTL, abuse/upload, idempotency, routing, consent and privacy-right tests.
## Measurable acceptance
- **CMS-66-AC-001:** 100% of active sensitive fields have purpose, owner and retention.
- **CMS-66-AC-002:** Accepted submissions receive a receipt within 2 seconds at p95.
- **CMS-66-AC-003:** Verified deletion requests complete within the configured legal SLA with audit evidence.

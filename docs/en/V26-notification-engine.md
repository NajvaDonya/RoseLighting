---
id: V26
title: Notification Engine
language: en
status: specification
version: 1.0
counterpart: "../fa/V26-notification-engine.md"
---
# Notification Engine
## Scope and non-goals
Defines event-triggered email, SMS, push, and in-app delivery, templates, preferences, retries, and receipts. Marketing campaign planning and provider procurement are excluded.
## Actors
Recipient, producing service, notification engine, template administrator, channel provider, and support operator.
## Domain model and lifecycle
`NotificationIntent`, `TemplateVersion`, `RecipientPreference`, `Delivery`, and `ProviderReceipt`. Delivery moves `queued → rendered → submitted → delivered|failed|suppressed`.
```mermaid
sequenceDiagram
  Producer->>Engine: intent + idempotency key
  Engine->>Engine: policy, consent, render
  Engine->>Provider: submit
  Provider-->>Engine: receipt
  Engine-->>Producer: terminal status event
```
## Functional requirements
- **V26-FR-01** Producers shall submit versioned intents with event ID, recipient, purpose, locale, and idempotency key.
- **V26-FR-02** The engine shall select channels using mandatory-policy rules, consent, preference, and verified reachability.
- **V26-FR-03** Templates shall be versioned, localized, previewable, approved, and escaped by channel.
- **V26-FR-04** Duplicate intents shall create no duplicate delivery for the same channel and purpose.
- **V26-FR-05** Transient provider failures shall retry with bounded exponential backoff; permanent failures shall suppress retry.
- **V26-FR-06** Provider callbacks shall be authenticated, idempotent, and map to normalized delivery statuses.
- **V26-FR-07** Users shall manage nonmandatory channel preferences and quiet hours.
- **V26-FR-08** Operators shall replay eligible dead letters without changing original evidence.
## Business invariants
Mandatory transactional notices cannot be opted out of where legally required; unverified contacts receive no sensitive content; one intent/channel has one terminal delivery; template variables are declared and validated.
## API and data impact
Provide intent, preview, template publication, preferences, status, callback, and replay APIs. Store payload references, rendered hash, provider ID, attempts, timestamps, consent decision, and retention class.
## Security and privacy
Minimize payloads, encrypt sensitive destinations/content, sign callbacks, prevent template injection, restrict previews, redact logs, enforce retention, and prohibit secrets in URLs.
## Reliability and observability
Track queue age, throughput, provider latency/errors, delivery rate, suppression, retries, and template failures by channel. Use durable queues, circuit breakers, provider failover where approved, and dead-letter alerts.
## Failure modes
Missing template quarantines intent; invalid destination suppresses delivery; provider outage queues within SLA; duplicate receipt is ignored; locale fallback is explicit; preference service outage fails safe by purpose.
## Tests
Test policy selection, consent, template escaping/locales, idempotency, retry classification, callback signatures, out-of-order receipts, failover, quiet hours, load, and dead-letter replay.
## Measurable acceptance criteria
- **V26-AC-01** 99% of accepted transactional intents reach a provider within 30 seconds.
- **V26-AC-02** Duplicate submissions and callbacks produce zero duplicate deliveries.
- **V26-AC-03** 100% of template versions pass variable, escaping, locale, and approval checks before publication.
- **V26-AC-04** Provider outages alert within 5 minutes and preserve all accepted intents.

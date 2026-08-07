---
id: V89
title: Logging
locale: en
status: baseline
---
# Logging
## Scope and non-goals
Defines structured application, audit, and access logs. Logs are diagnostic records, not a transactional database or metrics substitute.
## Requirements
- **V89-REQ-001:** Logs MUST be JSON with timestamp, level, service, environment, event name, correlation and trace IDs.
- **V89-REQ-002:** Secrets, tokens, credentials, payment data, and unnecessary personal data MUST NOT be logged.
- **V89-REQ-003:** Audit events MUST identify actor, action, target, outcome, source, and immutable event ID.
- **V89-REQ-004:** Level, sampling, retention, and access policy MUST be centrally controlled.
## Invariants
Request bodies are denied by default; correlation survives async boundaries; logging failure does not expose or fail business operations.
## Security
Redact at source and collector, encrypt transit/storage, enforce least privilege, make audit retention tamper-evident, and record access.
## Observability
Track ingestion rate, dropped events, parsing failures, delivery lag, storage use, redaction matches, and query latency.
## Failure modes
Collector loss uses bounded buffering; pressure drops debug before security/error events; malformed entries enter quarantine.
## Tests
Test schema, redaction corpus, correlation, audit immutability, backpressure, retention deletion, and access control.
## Acceptance criteria
- **V89-AC-001:** Secret-scanner fixtures produce zero leaked values.
- **V89-AC-002:** 99% of production logs are searchable within 60 seconds.
- **V89-AC-003:** Critical audit events are retained for the approved period with verified integrity.

---
id: REF-API-ERRORS
locale: en
---
# Error Catalog
Stable codes: `VALIDATION_FAILED` (400), `AUTHENTICATION_REQUIRED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `IDEMPOTENCY_CONFLICT` (409), `RATE_LIMITED` (429), `DEPENDENCY_UNAVAILABLE` (503), and `INTERNAL_ERROR` (500). Responses expose safe localized detail and trace ID, never stack, SQL, secret, or object existence across authorization boundaries. Every code has owner, metric, runbook mapping, and contract tests.

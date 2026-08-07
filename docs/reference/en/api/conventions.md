---
id: REF-API-CONVENTIONS
locale: en
---
# API Conventions
The normative contract is [openapi.yaml](../../../shared/openapi.yaml). APIs use `/api/v1`, JSON, UTC ISO-8601, UUIDs, integer money, cursor pagination, `Accept-Language: en|fa`, bearer auth, and `Idempotency-Key` for retried mutations. Validate and reject unknown fields; return RFC 9457-style problems with stable codes and trace IDs. Breaking changes require a new version, migration window, metrics, and consumer contract tests.

---
id: V87
title: CDN
locale: en
status: baseline
---
# CDN
## Scope and non-goals
Defines edge delivery, cache policy, purge, and origin protection; authorization remains at trusted application or signed-edge controls.
## Requirements
- **V87-REQ-001:** Cache keys MUST include every response-varying dimension and exclude untrusted noise.
- **V87-REQ-002:** Private responses MUST use `no-store`; immutable assets MUST be content-addressed with one-year caching.
- **V87-REQ-003:** Origins MUST accept only CDN/private traffic and validate signed requests.
- **V87-REQ-004:** Purges MUST be authenticated, audited, rate-limited, and support surrogate keys.
## Invariants
Personalized data is never shared; TLS is mandatory; stale serving has bounded duration; origin is authoritative.
## Security
Enable WAF, DDoS protection, TLS 1.2+, secure headers, signed URLs for restricted assets, and log minimization.
## Observability
Measure hit ratio, edge/origin latency, 4xx/5xx, purge completion, bandwidth, WAF actions, and origin request rate.
## Failure modes
On edge outage use DNS/provider failover or controlled origin bypass. Purge delay uses short TTL for high-risk content.
## Tests
Test key variation, private leakage, purge, stale policy, signed expiry, origin denial, compression, and failover.
## Acceptance criteria
- **V87-AC-001:** Static asset hit ratio exceeds 95%.
- **V87-AC-002:** Global purge completes within 120 seconds.
- **V87-AC-003:** Origin rejects 100% of unsigned public requests.

---
id: REF-TEST-MATRIX
locale: en
---
# Test Matrix
Domain rules: unit/property tests each PR. PostgreSQL/Redis/queue/search/storage: integration and failure injection each PR/nightly. OpenAPI: provider/consumer contracts each PR. Purchase and admin journeys: bilingual E2E each PR. RTL/WCAG: automated each PR and manual per release. Performance/security: baseline nightly and full pre-release. Migration/restore/resilience: staging per release and scheduled game days. Critical failures block; flakes require owner and expiry.

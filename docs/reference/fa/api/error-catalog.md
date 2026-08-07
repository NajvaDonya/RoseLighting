---
id: REF-API-ERRORS
locale: fa
---
# فهرست خطا
codeهای ثابت: `VALIDATION_FAILED` (400)، `AUTHENTICATION_REQUIRED` (401)، `FORBIDDEN` (403)، `NOT_FOUND` (404)، `CONFLICT` و `IDEMPOTENCY_CONFLICT` (409)، `RATE_LIMITED` (429)، `DEPENDENCY_UNAVAILABLE` (503) و `INTERNAL_ERROR` (500). پاسخ detail محلی‌سازی‌شده امن و trace ID دارد، نه stack، SQL، secret یا افشای وجود object. هر code مالک، metric، runbook و contract test دارد.

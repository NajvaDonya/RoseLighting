---
id: REF-API-CONVENTIONS
locale: fa
---
# قراردادهای API
قرارداد معتبر [openapi.yaml](../../../shared/openapi.yaml) است. API از `/api/v1`، JSON، زمان UTC ISO-8601، UUID، پول صحیح، cursor pagination، `Accept-Language: en|fa`، bearer auth و `Idempotency-Key` استفاده می‌کند. field ناشناخته رد و problem استاندارد با code ثابت و trace ID بازگردد. breaking change نسخه تازه، پنجره migration، metric و consumer contract test می‌خواهد.

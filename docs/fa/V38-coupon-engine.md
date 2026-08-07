---
id: V38
title: موتور کوپن
language: fa
status: specification
version: 1.0
counterpart: "../en/V38-coupon-engine.md"
direction: rtl
---
# موتور کوپن
## دامنه و خارج از دامنه
تولید، تخصیص، رزرو، redemption و revoke کد؛ discount خودکار و gift card خارج است.
## بازیگران
مدیر، مشتری، dealer، checkout، سرویس، support و fraud.
## مدل دامنه و چرخه‌عمر
`Campaign/Code/Assignment/Reservation/Redemption`؛ `generated → issued → reserved → redeemed|expired|revoked`.
```mermaid
stateDiagram-v2
 Issued --> Reserved
 Reserved --> Issued: release
 Reserved --> Redeemed
 Issued --> Revoked
```
## نیازمندی‌های کارکردی
- **V38-FR-01** generation رمزنگاری‌شده، comparison normalized و storage غیرقابل‌بازگشت.
- **V38-FR-02** interval/benefit/eligibility/limits/channel تعریف شود.
- **V38-FR-03** failure بیرونی عمومی و داخلی structured.
- **V38-FR-04** reservation اتمی، expiring و idempotent.
- **V38-FR-05** commit دقیقاً یک‌بار؛ release طبق policy.
- **V38-FR-06** revoke رزرو جدید را ببندد و history نگه دارد.
- **V38-FR-07** import/export encrypted، duplicate-checked و audited.
- **V38-FR-08** rate limit و anomaly برای enumeration/sharing.
## قواعد کسب‌وکار
single-use یک redemption؛ limit رعایت؛ expired/revoked بدون reserve؛ compare canonical.
## اثر API و داده
campaign/generate/assign/validate/reserve/commit/release/revoke API.
## امنیت و حریم خصوصی
کد bearer secret؛ log redact؛ export encrypted؛ support محدود.
## قابلیت اطمینان و مشاهده‌پذیری
validation، reservation age، conflict و fraud؛ sweep/reconcile.
## حالت‌های شکست
race یک winner؛ retry همان نتیجه؛ abandoned expire؛ duplicate import quarantine.
## آزمون‌ها
entropy، normalization، limits، expiry race، revoke و privacy.
## معیار پذیرش قابل‌اندازه‌گیری
- **V38-AC-01** double redemption صفر.
- **V38-AC-02** p99 ≤300ms.
- **V38-AC-03** code در log/response نامجاز صفر.
- **V38-AC-04** release ظرفیت ≤60s پس از expiry.

---
id: V79
title: "سامانه خروجی"
locale: fa
direction: rtl
status: baseline
owner: Data Platform
version: 1.0.0
counterpart: "../en/V79-export-system.md"
---
# V79 — سامانه خروجی
## هدف
export امن، محدود و ممیزی‌شونده data productهای حاکمیت‌شده.
## محدوده / اهداف خارج از محدوده
شامل jobهای CSV/XLSX/JSON/Parquet، snapshot، delivery، retention و revocation است؛ dump پایگاه و extraction آزاد PII خام خارج است.
## نقش‌ها
Requester تنظیم؛ Approver scope حساس؛ Data Owner certify؛ System تولید؛ Recipient download و Auditor review می‌کند.
## چرخه عمر
`requested → approved|denied → queued → generating → ready → downloaded → expired|revoked|deleted`؛ artifact immutable است.
## نیازمندی‌ها
- **ANL-79-FR-001:** metric exportشده باید metadata مالک، definition، grain، window و guardrail ضد دست‌کاری داشته باشد.
- **ANL-79-FR-002:** request باید field، filter، authorization، schema version، cutoff، locale و format را pin کند.
- **ANL-79-FR-003:** export حساس/بزرگ باید approval، step-up authentication و quota بخواهد.
- **ANL-79-FR-004:** generation باید async، idempotent، resumable و resource-bounded باشد.
- **ANL-79-FR-005:** artifact باید encrypted و با access کوتاه‌عمر single-purpose قابل revocation تحویل شود.
- **ANL-79-FR-006:** CSV/XLSX باید formula injection را منع و type/time zone را صریح حفظ کند.
## قواعد کسب‌وکار و داده
- **ANL-79-BR-001:** authorization هنگام generation و download دوباره ارزیابی می‌شود؛ revocation بر ready قبلی مقدم است.
- metadata نمونه `net_sales` شامل مالک Finance، formula certified، grain order-line، window حسابداری و guardrail ledger/refund است. checksum/manifest طبق policy بیشتر از data نگهداری شود.
## APIها
`POST /api/v1/exports`، `GET /exports/{id}` و endpoint approve/cancel/revoke/download؛ create برابر `202`؛ download storage key را افشا نمی‌کند.
## امنیت و حریم خصوصی
RBAC/RLS field-level، DLP، packaging امن، encryption، audit و rate limit الزامی است. PII نیازمند purpose/minimization و mask است. consent analytics و revocation/deletion فرد بر رکورد eligible حاکم؛ exception legal hold/financial مستند شود. شناسه export در URL عمومی نیست.
## مشاهده‌پذیری
queue age، bytes/rows، failure، DLP finding، download، revocation، cleanup expiry و volume غیرعادی requester پایش شود.
## حالت‌های شکست
تغییر permission cancel؛ quota `429`؛ worker resume امن؛ corruption checksum fail؛ delivery expired نیازمند authorization جدید؛ failure deletion alert.
## تست‌ها
RLS/field access، idempotency/resume، formula injection، format/type، encryption/revocation، DLP، consent/deletion و load/quota.
## پذیرش قابل‌اندازه‌گیری
- **ANL-79-AC-001:** ۱۰۰٪ exportهای metric metadata contract پنج‌فیلدی کامل دارند.
- **ANL-79-AC-002:** artifact revoked حداکثر ۶۰ ثانیه‌ای غیرقابل دسترسی شود.
- **ANL-79-AC-003:** artifact expired حداکثر ۲۴ ساعت حذف و فقط evidence audit طبق policy بماند.

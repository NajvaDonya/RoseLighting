---
id: V66
title: "فرم‌های پویا"
locale: fa
direction: rtl
status: baseline
owner: Experience Platform
version: 1.0.0
counterpart: "../en/V66-dynamic-forms.md"
---
# V66 — فرم‌های پویا
## هدف
ساخت فرم کنترل‌شده و دسترس‌پذیر با workflow امن submission.
## محدوده / اهداف خارج از محدوده
شامل schema، field شرطی، localization، validation، consent، routing و retention است؛ دریافت کارت پرداخت و کد اجرایی دلخواه خارج است.
## نقش‌ها
سازنده طراحی؛ مالک حریم خصوصی تأیید collection؛ ویراستار ترجمه؛ ناشر فعال‌سازی؛ اپراتور رسیدگی و مدیر دسترسی.
## چرخه عمر
فرم `draft → review → active → paused → retired`؛ submission برابر `received → validated → routed → resolved|rejected → retained|deleted`.
## نیازمندی‌ها
- **CMS-66-FR-001:** فرم باید schema نسخه‌دار با field ID پایدار و label/error بومی داشته باشد.
- **CMS-66-FR-002:** validation سرور باید مرجع و منطق شرطی قطعی باشد.
- **CMS-66-FR-003:** purpose، privacy notice و مدرک consent لازم باید جدا از marketing consent ثبت شود.
- **CMS-66-FR-004:** retry ارسال باید بدون از دست رفتن نتیجه اولیه deduplicate شود.
- **CMS-66-FR-005:** routing باید destination allow-list با retry محدود و بازیابی dead-letter داشته باشد.
- **CMS-66-FR-006:** operator فقط در field-level permission و retention مجاز به export/delete باشد.
## قواعد کسب‌وکار و داده
- **CMS-66-BR-001:** schema منتشرشده immutable است؛ field حساس پیش از activation به classification، owner و retention نیاز دارد.
- مقدار حساس encrypt؛ متن/نسخه/زمان/source consent ذخیره؛ فایل تا scan در quarantine بماند.
## APIها
`GET /api/v1/forms/{key}`، `POST /api/v1/forms/{key}/submissions`؛ endpointهای admin برای schema/version/publish/submission؛ submit با idempotency key و receipt opaque.
## امنیت و حریم خصوصی
CSRF/bot/rate control، RBAC، scan upload و encoding الزامی است. PII کمینه، secret/card ممنوع، analytics consent جدا، revocation/access/deletion اجرا و log/event redact شود.
## مشاهده‌پذیری
validation، completion، spam، routing lag/failure، نسخه consent، SLA حذف و queue depth بدون field value پایش شود.
## حالت‌های شکست
schema قدیمی راهنمای refresh؛ outage مقصد queue امن؛ malware attachment را رد؛ duplicate receipt اول؛ dependency حذف retry و audit می‌شود.
## تست‌ها
schema/property، conditional logic، a11y/RTL، abuse/upload، idempotency، routing، consent و privacy rights.
## پذیرش قابل‌اندازه‌گیری
- **CMS-66-AC-001:** ۱۰۰٪ fieldهای حساس active دارای purpose، owner و retention باشند.
- **CMS-66-AC-002:** submission پذیرفته‌شده در p95 حداکثر ۲ ثانیه receipt بگیرد.
- **CMS-66-AC-003:** درخواست حذف verified در SLA قانونی تنظیم‌شده با audit کامل شود.

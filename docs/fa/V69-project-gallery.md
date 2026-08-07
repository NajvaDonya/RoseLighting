---
id: V69
title: "گالری پروژه‌ها"
locale: fa
direction: rtl
status: baseline
owner: Brand Content
version: 1.0.0
counterpart: "../en/V69-project-gallery.md"
---
# V69 — گالری پروژه‌ها
## هدف
نمایش پروژه تأییدشده با media پرسرعت و حقوق استفاده قابل اثبات.
## محدوده / اهداف خارج از محدوده
شامل داستان پروژه، media، product، location امن، filter و SEO است؛ workspace خصوصی مشتری خارج است.
## نقش‌ها
مشارکت‌کننده submit؛ مالک حقوق consent؛ ویراستار curate؛ ناشر release؛ بازدیدکننده browse و مدیر taxonomy را اداره می‌کند.
## چرخه عمر
`draft → rights_review → editorial_review → approved → published → expired|archived`؛ لغو حقوق withdrawal را آغاز می‌کند.
## نیازمندی‌ها
- **CMS-69-FR-001:** پروژه باید locale، owner، evidence حقوق، expiry و identity پایدار ثبت کند.
- **CMS-69-FR-002:** media باید asset اسکن‌شده کتابخانه با alt text، focal point و variant responsive باشد.
- **CMS-69-FR-003:** آدرس خصوصی دقیق و metadata شناسایی‌کننده پیش‌فرض عمومی نباشد.
- **CMS-69-FR-004:** link محصول باید availability جاری را بدون بازنویسی snapshot انتشار resolve کند.
- **CMS-69-FR-005:** filter عمومی باید crawl-governed، deterministic و در URL دسترس‌پذیر encode شود.
- **CMS-69-FR-006:** لغو حقوق باید delivery را حذف و cache را در SLA تنظیم‌شده invalid کند.
## قواعد کسب‌وکار و داده
- **CMS-69-BR-001:** publication نیازمند حقوق معتبر همه assetها و attribution پروژه نام‌دار است.
- release immutable، سطح location امن، source حقوق و product ID ذخیره؛ expiry حقوق بر schedule مقدم است.
## APIها
`GET /api/v1/projects` و `/projects/{slug}`؛ CRUD/rights/review/publish در admin؛ webhook/command حقوق idempotent است.
## امنیت و حریم خصوصی
RBAC، کنترل upload و audit الزامی است. چهره، نام، interior و geolocation، PII نیازمند purpose/consent و retention است. analytics تابع consent و pseudonymous؛ deletion/revocation به search/CDN/export منتشر شود.
## مشاهده‌پذیری
expiry حقوق، SLA withdrawal، broken product link، media error، cache purge و latency گالری پایش شود.
## حالت‌های شکست
حقوق مفقود publish را block؛ outage asset fallback دسترس‌پذیر؛ queue لغو retry؛ محصول stale label/unlink؛ filter نامعتبر `400`.
## تست‌ها
rights/lifecycle، privacy redaction، RBAC، media/RTL/a11y، filter/SEO، propagation لغو و cache.
## پذیرش قابل‌اندازه‌گیری
- **CMS-69-AC-001:** ۱۰۰٪ media منتشرشده evidence حقوق غیرمنقضی دارد.
- **CMS-69-AC-002:** delivery asset لغوشده در p95 حداکثر ۱۵ دقیقه متوقف شود.
- **CMS-69-AC-003:** صفحه گالری budget توافق‌شده p75 برای LCP/INP/CLS در field data را پاس کند.

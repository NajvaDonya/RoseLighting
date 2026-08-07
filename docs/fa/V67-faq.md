---
id: V67
title: "پرسش‌های متداول"
locale: fa
direction: rtl
status: baseline
owner: Customer Content
version: 1.0.0
counterpart: "../en/V67-faq.md"
---
# V67 — پرسش‌های متداول
## هدف
انتشار پاسخ دقیق و قابل جست‌وجو با مالک و تاریخ بازبینی روشن.
## محدوده / اهداف خارج از محدوده
شامل سؤال، جواب، دسته، locale link، ordering و feedback است؛ پشتیبانی موردی و پاسخ AI بازبینی‌نشده خارج است.
## نقش‌ها
خواننده مشاهده؛ نویسنده draft؛ مالک موضوع verify؛ ویراستار translate؛ ناشر publish و مدیر سیاست را مدیریت می‌کند.
## چرخه عمر
`draft → subject_review → approved → published → stale → archived`؛ ویرایش مهم revision جدید می‌سازد.
## نیازمندی‌ها
- **CMS-67-FR-001:** هر پاسخ باید owner، locale، source، review date و ID پایدار داشته باشد.
- **CMS-67-FR-002:** search باید فارسی/انگلیسی را امن normalize و نتیجه ranked قطعی ارائه کند.
- **CMS-67-FR-003:** ویراستار باید equivalentها را بدون الزام ترجمه همه پاسخ‌ها link کند.
- **CMS-67-FR-004:** پاسخ stale یا expired باید مشخص و در موارد سیاستی حذف شود.
- **CMS-67-FR-005:** reorder باید اتمیک و position تکراری را قطعی حل کند.
- **CMS-67-FR-006:** feedback باید rate-limited و consent-aware باشد و پیش‌فرض PII آزاد درخواست نکند.
## قواعد کسب‌وکار و داده
- **CMS-67-BR-001:** فقط revision تأییدشده مالک موضوع منتشر می‌شود؛ پاسخ حقوقی/ایمنی approval متخصص نام‌دار می‌خواهد.
- structured data FAQ فقط در صورت eligibility و منطبق با visible content است و rich result را تضمین نمی‌کند.
## APIها
`GET /api/v1/faqs` و `/faqs/{id}`؛ CRUD/review/publish/reorder در admin؛ POST feedback اختیاری با token deduplication.
## امنیت و حریم خصوصی
content sanitize، RBAC و approval audit شود. PII در پاسخ عمومی ممنوع و در feedback کمینه است. شناسه analytics/feedback تابع consent، revocation و retention است.
## مشاهده‌پذیری
محتوای stale، search بدون نتیجه، abuse feedback، failure publish و اعتبار structured data پایش شود.
## حالت‌های شکست
outage search fallback دسته؛ edit قدیمی `412`؛ markup نامعتبر `422`؛ ترجمه مفقود صریح؛ outage feedback مانع reading نیست.
## تست‌ها
lifecycle/RBAC، ranking، RTL/a11y، sanitizer، concurrency، parity structured-data، consent و retention.
## پذیرش قابل‌اندازه‌گیری
- **CMS-67-AC-001:** ۱۰۰٪ پاسخ منتشرشده owner/date بازبینی غیرمنقضی دارد.
- **CMS-67-AC-002:** search روی corpus مرجع در p95 زیر ۳۰۰ ms پاسخ دهد.
- **CMS-67-AC-003:** متن structured data در همه نمونه‌های release با پاسخ visible برابر باشد.

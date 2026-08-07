---
id: V68
title: "صفحات ثابت"
locale: fa
direction: rtl
status: baseline
owner: Corporate Content
version: 1.0.0
counterpart: "../en/V68-static-pages.md"
---
# V68 — صفحات ثابت
## هدف
مدیریت صفحه‌های پایدار شرکتی، حقوقی و اطلاعاتی با release کنترل‌شده.
## محدوده / اهداف خارج از محدوده
شامل route بومی، block، revision، زمان‌بندی، redirect و acknowledgement حقوقی است؛ screen برنامه و script دلخواه خارج است.
## نقش‌ها
نویسنده draft؛ مالک حقوقی/موضوع approve؛ ویراستار localize؛ ناشر release و مدیر route حفاظت‌شده را تنظیم می‌کند.
## چرخه عمر
`draft → review → approved → scheduled|published → superseded → archived`؛ نسخه حقوقی immutable می‌ماند.
## نیازمندی‌ها
- **CMS-68-FR-001:** صفحه باید identity پایدار، route مختص locale و revision history داشته باشد.
- **CMS-68-FR-002:** route سیستمی حفاظت‌شده نباید با صفحه editor shadow شود.
- **CMS-68-FR-003:** preview باید RTL نهایی، accessibility، metadata و link state را render کند.
- **CMS-68-FR-004:** صفحه حقوقی باید effective date، approver و نیاز acknowledgement را ثبت کند.
- **CMS-68-FR-005:** publish باید یک revision را اتمیک فعال و route cache را invalid کند.
- **CMS-68-FR-006:** تغییر route باید تصمیم صریح redirect، replacement یا `410` داشته باشد.
## قواعد کسب‌وکار و داده
- **CMS-68-BR-001:** فقط revision approved منتشر می‌شود؛ متن حقوقی قبلی و مدرک acceptance overwrite نمی‌شود.
- link اعتبارسنجی، زمان UTC و canonical/indexability برای هر صفحه صریح است.
## APIها
`GET /api/v1/pages/{path}`؛ CRUD/preview/review/publish زیر `/api/v1/admin/pages`؛ endpoint acknowledgement نسخه policy و actor را ذخیره می‌کند.
## امنیت و حریم خصوصی
RBAC، sanitize، CSP و audit الزامی؛ bulk حقوقی نیازمند step-up است. PII فقط evidence لازم و encrypted است. analytics تابع consent و فاقد payload حساس/acceptance حقوقی است.
## مشاهده‌پذیری
broken link، publish/cache lag، drift 404/redirect، review حقوقی stale و failure acknowledgement پایش شود.
## حالت‌های شکست
تعارض route حفاظت‌شده `409`؛ edit قدیمی `412`؛ link نامعتبر طبق policy warn/block؛ شکست publish نسخه قبل؛ نبود locale صریح.
## تست‌ها
route/property، RBAC، sanitizer، immutability حقوقی، RTL/a11y، SEO metadata، redirect و acknowledgement.
## پذیرش قابل‌اندازه‌گیری
- **CMS-68-AC-001:** ۱۰۰٪ صفحات live دقیقاً یک revision approved دارند.
- **CMS-68-AC-002:** تغییر منتشرشده در p95 حداکثر ۶۰ ثانیه به route عمومی برسد.
- **CMS-68-AC-003:** رکورد پذیرش حقوقی به متن immutable دقیق resolve شود.

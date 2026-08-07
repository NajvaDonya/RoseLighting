---
id: V61
title: "بلاگ"
locale: fa
direction: rtl
status: baseline
owner: Content Platform
version: 1.0.0
counterpart: "../en/V61-blog.md"
---
# V61 — بلاگ
## هدف
سامانه‌ای دوزبانه و قابل ممیزی برای انتشار محتوای تحریریه و قابل کشف فراهم شود.
## محدوده / اهداف خارج از محدوده
شامل نوشته، نویسنده، دسته، برچسب، پیش‌نمایش، زمان‌بندی، feed و SEO است. دیدگاه، paywall و embed دارای کد اجرایی خارج از محدوده‌اند.
## نقش‌ها
خواننده مشاهده می‌کند؛ نویسنده پیش‌نویس می‌سازد؛ ویراستار بازبینی؛ ناشر انتشار؛ مدیر SEO کشف‌پذیری و مدیر سامانه سیاست‌ها را کنترل می‌کند.
## چرخه عمر
`draft → in_review → approved → scheduled|published → archived`؛ رد به `draft` بازمی‌گردد و انتشار revision تغییرناپذیر می‌سازد.
## نیازمندی‌ها
- **CMS-61-FR-001:** نویسنده باید نوشته‌های locale-linked با شناسه پایدار، slug یکتای هر locale و تاریخچه revision بسازد.
- **CMS-61-FR-002:** ویراستار باید پیش از تأیید، خروجی responsive، RTL و metadata نهایی را پیش‌نمایش کند.
- **CMS-61-FR-003:** ناشر باید بر اساس IANA time zone زمان‌بندی کند و worker دقیقاً یک‌بار منتشر کند.
- **CMS-61-FR-004:** نوشته منتشرشده باید نویسنده، تاریخ‌ها، breadcrumb و محتوای ساختاریافته پاک‌سازی‌شده ارائه کند.
- **CMS-61-FR-005:** صفحه دسته، برچسب، نویسنده و feed باید cursor pagination و ترتیب قطعی داشته باشد.
- **CMS-61-FR-006:** لغو انتشار باید تاریخچه audit را حفظ و سیاست redirect، gone یا جایگزین را صریح کند.
## قواعد کسب‌وکار و داده
- **CMS-61-BR-001:** فقط revision تأییدشده منتشر می‌شود؛ تا وجود redirect یا رکورد نگهداری‌شده، استفاده مجدد slug ممنوع است.
- زمان UTC، locale، canonical URL، attribution سازگار با consent و snapshot تغییرناپذیر انتشار ذخیره شود.
## APIها
`GET /api/v1/blog/posts`، `GET /api/v1/blog/posts/{slug}` و فرمان‌های مجاز CRUD/review/schedule زیر `/api/v1/admin/blog`؛ mutation از `If-Match` و idempotency key استفاده کند.
## امنیت و حریم خصوصی
RBAC بسته به‌صورت پیش‌فرض، پاک‌سازی HTML، embed سازگار با CSP و scan آپلود الزامی است. PII باید کمینه و از URL/log حذف شود. analytics فقط با consent لازم فعال است؛ لغو رضایت جمع‌آوری غیرضروری را متوقف و شناسه‌ها تابع retention/deletion هستند.
## مشاهده‌پذیری
تأخیر job انتشار، خطا، cache invalidation، 404، انحراف indexability و تازگی feed با revision ID قابل ردیابی پایش شود.
## حالت‌های شکست
تعارض slug برابر `409`؛ markup نامعتبر `422`؛ خرابی scheduler وضعیت `scheduled` را حفظ و retry امن می‌کند؛ خرابی cache محتوای مرجع را ارائه می‌دهد؛ ترجمه مفقود بی‌صدا جایگزین نمی‌شود.
## تست‌ها
تست واحد lifecycle/slug؛ تست API برای RBAC/concurrency/idempotency؛ abuse sanitizer؛ E2E برای RTL/a11y؛ تست sitemap، canonical، structured data و انتشار زمان‌بندی‌شده.
## پذیرش قابل‌اندازه‌گیری
- **CMS-61-AC-001:** ۱۰۰٪ انتشارهای نمونه revision تأییدشده و actor ممیزی دارند.
- **CMS-61-AC-002:** نوشته زمان‌بندی‌شده در p95 حداکثر ۶۰ ثانیه بعد عمومی و فاقد event انتشار تکراری است.
- **CMS-61-AC-003:** قالب عمومی gate خودکار WCAG 2.2 AA را می‌گذراند و دقیقاً یک canonical خودارجاع دارد.

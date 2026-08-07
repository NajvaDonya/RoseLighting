---
id: V62
title: "صفحات فرود"
locale: fa
direction: rtl
status: baseline
owner: Growth Content
version: 1.0.0
counterpart: "../en/V62-landing-pages.md"
---
# V62 — صفحات فرود
## هدف
ساخت صفحه کمپین کنترل‌شده و قابل‌اندازه‌گیری بدون deployment کد.
## محدوده / اهداف خارج از محدوده
شامل ترکیب component، بومی‌سازی، preview، experiment، زمان‌بندی و SEO است. JavaScript دلخواه و منطق checkout خارج است.
## نقش‌ها
بازاریاب ترکیب؛ طراح حاکمیت block؛ ویراستار بازبینی؛ ناشر انتشار؛ تحلیلگر نتیجه consented و مدیر دسترسی را مدیریت می‌کند.
## چرخه عمر
`draft → review → approved → scheduled|live → paused → archived`؛ هر release نسخه محتوا، experiment و tracking را pin می‌کند.
## نیازمندی‌ها
- **CMS-62-FR-001:** صفحه باید فقط از componentهای allow-list و schema-validated با ترتیب معنایی heading استفاده کند.
- **CMS-62-FR-002:** هر locale باید slug و metadata مستقل و رابطه alternate صریح داشته باشد.
- **CMS-62-FR-003:** preview باید اندازه دستگاه، RTL، قواعد audience و وضعیت زمان‌بندی را پشتیبانی کند.
- **CMS-62-FR-004:** انتشار باید نسخه را اتمیک فعال و cache tagهای متأثر را invalid کند.
- **CMS-62-FR-005:** experiment باید hypothesis، allocation، primary metric و stopping rule را از پیش ثبت کند.
- **CMS-62-FR-006:** فرم و CTA فقط با consent لازم attribution کمپین را حفظ کند.
## قواعد کسب‌وکار و داده
- **CMS-62-BR-001:** برای هر visitor/page فقط یک نسخه فعال و assignment آزمایش وجود دارد؛ assignment سرور مرجع است.
- release تغییرناپذیر ذخیره، بازه تاریخ اعتبارسنجی و PII هرگز وارد پاسخ shared-cache نشود.
## APIها
عمومی `GET /api/v1/landing-pages/{slug}`؛ CRUD، preview، approve، publish و experiment زیر `/api/v1/admin/landing-pages` با `If-Match`.
## امنیت و حریم خصوصی
محتوای rich پاک‌سازی، script injection مسدود، asset اسکن و least privilege اعمال شود. PII در URL/event ممنوع است. analytics غیرضروری و storage آزمایش consent می‌خواهد؛ لغو و حذف به شناسه و export منتشر می‌شود.
## مشاهده‌پذیری
p75 برای LCP/INP/CLS، تأخیر انتشار، خطای cache purge، allocation skew و consent drop-off به تفکیک release سنجیده شود.
## حالت‌های شکست
component نامعتبر `422`؛ edit قدیمی `412`؛ خرابی assignment نسخه control؛ شکست publish نسخه قبل را live نگه می‌دارد؛ locale مفقود `404` صریح است.
## تست‌ها
schema/property، API برای RBAC/concurrency، E2E برای RTL/a11y/visual، بودجه Core Web Vitals، allocation و consent.
## پذیرش قابل‌اندازه‌گیری
- **CMS-62-AC-001:** ۱۰۰٪ صفحات live به release تأییدشده و تغییرناپذیر resolve شوند.
- **CMS-62-AC-002:** cache invalidation در p95 حداکثر ۶۰ ثانیه کامل شود.
- **CMS-62-AC-003:** sample-ratio mismatch حداکثر ۱۵ دقیقه‌ای alert دهد و پیش از consent لازم هیچ event ثبت نشود.

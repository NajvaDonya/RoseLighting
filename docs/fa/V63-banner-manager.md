---
id: V63
title: "مدیریت بنر"
locale: fa
direction: rtl
status: baseline
owner: Merchandising
version: 1.0.0
counterpart: "../en/V63-banner-manager.md"
---
# V63 — مدیریت بنر
## هدف
حاکمیت placementهای تبلیغاتی بومی‌سازی‌شده در کانال‌ها.
## محدوده / اهداف خارج از محدوده
شامل creative، slot، targeting، اولویت، زمان‌بندی و مقصد click است؛ bidding شبکه تبلیغ و پروفایل رفتاری خارج است.
## نقش‌ها
Merchandiser پیش‌نویس؛ طراح asset؛ ویراستار تأیید؛ ناشر زمان‌بندی؛ تحلیلگر عملکرد consented و مدیر slot را پیکربندی می‌کند.
## چرخه عمر
`draft → review → approved → scheduled → active → expired|paused → archived`؛ activation از همه قواعد snapshot می‌گیرد.
## نیازمندی‌ها
- **CMS-63-FR-001:** بنر باید slot، locale، asset هر breakpoint، alt text و مقصد امن را اعلام کند.
- **CMS-63-FR-002:** سامانه باید exclusivity هم‌پوشان و بازه زمان نامعتبر را رد کند.
- **CMS-63-FR-003:** انتخاب باید بر پایه eligibility، priority و tie-breaker پایدار قطعی باشد.
- **CMS-63-FR-004:** preview باید crop، placement در RTL، مقصد و شرط audience را نمایش دهد.
- **CMS-63-FR-005:** activation باید اتمیک و cache invalidation باید idempotent باشد.
- **CMS-63-FR-006:** eventهای impression/click باید با placement token deduplicate و تابع consent analytics باشند.
## قواعد کسب‌وکار و داده
- **CMS-63-BR-001:** بنر فاقد شرایط، منقضی یا تأییدنشده هرگز render نمی‌شود؛ زمان و قواعد سرور مرجع‌اند.
- نسخه activation تغییرناپذیر ذخیره و ویژگی targeting allow-list شود و PII را افشا نکند.
## APIها
`GET /api/v1/banner-slots/{key}` محتوای واجد شرایط می‌دهد؛ CRUD/approve/schedule زیر `/api/v1/admin/banners` و mutation با `If-Match`.
## امنیت و حریم خصوصی
RBAC، allow-list URL، scan آپلود و پاک‌سازی SVG الزامی است. targeting صفت حساس ممنوع است. PII از event/log حذف؛ analytics غیرضروری نیازمند consent و دارای revocation و retention deletion است.
## مشاهده‌پذیری
fill rate، latency انتخاب، مقصد نامعتبر، خطای asset، activation lag و event deduplication به تفکیک slot/version پایش شود.
## حالت‌های شکست
خطای rule به default تنظیم‌شده؛ خرابی CDN به fallback دسترس‌پذیر؛ worker زمان‌بندی retry؛ مقصد نامعتبر approval را مسدود و update قدیمی `412` می‌دهد.
## تست‌ها
rule/property، overlap/concurrency، RBAC، sanitizer، responsive RTL/a11y، consent و event deduplication.
## پذیرش قابل‌اندازه‌گیری
- **CMS-63-AC-001:** ۱۰۰٪ بنرهای active تأییدشده و در بازه زمان باشند.
- **CMS-63-AC-002:** انتخاب slot بدون CDN در p95 کمتر از ۱۰۰ ms باشد.
- **CMS-63-AC-003:** نرخ impression تکراری در تست replay کمتر از ۰٫۱٪ باشد.

---
id: V64
title: "کتابخانه رسانه"
locale: fa
direction: rtl
status: baseline
owner: Media Platform
version: 1.0.0
counterpart: "../en/V64-media-library.md"
---
# V64 — کتابخانه رسانه
## هدف
مدیریت امن، قابل‌استفاده مجدد و آگاه از حقوق برای assetهای رسانه‌ای.
## محدوده / اهداف خارج از محدوده
شامل upload، metadata، variant، folder، search، usage و retention است؛ ویرایش کامل ویدئو و file hosting عمومی بدون سیاست خارج است.
## نقش‌ها
مشارکت‌کننده upload؛ ویراستار curate؛ ناشر انتخاب؛ مدیر حقوق license؛ مدیر سامانه quota و سامانه transform می‌کند.
## چرخه عمر
`quarantined → processing → ready → restricted|expired → archived → deleted`؛ reference حذف مخرب را مسدود می‌کند.
## نیازمندی‌ها
- **CMS-64-FR-001:** upload باید session امضاشده کوتاه‌عمر با size، MIME و checksum اعلام‌شده داشته باشد.
- **CMS-64-FR-002:** فایل پیش از دسترس‌پذیری باید quarantine، malware scan و content sniff شود.
- **CMS-64-FR-003:** سامانه باید derivativeهای responsive نسخه‌دار را بدون جایگزینی original بسازد.
- **CMS-64-FR-004:** asset باید metadata مستقل از locale، alt text بومی، مالک حقوق و تاریخ license داشته باشد.
- **CMS-64-FR-005:** usage lookup باید پیش از حذف همه referenceهای draft و published را مشخص کند.
- **CMS-64-FR-006:** search باید type، rights و status را با metadata امن و pagination پایدار filter کند.
## قواعد کسب‌وکار و داده
- **CMS-64-BR-001:** asset منقضی/restricted در انتشار جدید مجاز نیست؛ legal hold بر حذف مقدم است.
- object key، checksum، ابعاد، نسخه scanner/transform و audit تغییرناپذیر ذخیره شود؛ object storage پیش‌فرض private است.
## APIها
`POST /api/v1/admin/media/uploads`، `POST .../{id}/complete`، `GET /api/v1/admin/media` و فرمان derivative/status/delete؛ delivery با URL منقضی‌شونده یا CDN کنترل‌شده.
## امنیت و حریم خصوصی
RBAC، quota/rate limit، دفاع decompression bomb و پاک‌سازی SVG الزامی است. EXIF location پیش‌فرض حذف شود. چهره، نام و PII نیازمند purpose/retention است؛ analytics دسترسی تابع consent و فاقد PII خام است.
## مشاهده‌پذیری
latency scan/transform، عمق queue، failure، object یتیم، خطای CDN، رشد storage و نقض انقضای rights پایش شود.
## حالت‌های شکست
checksum mismatch upload را رد؛ خرابی scanner quarantine را حفظ؛ شکست transform original را حفظ و retry؛ حذف referenced برابر `409` و خرابی storage قابل resume است.
## تست‌ها
corpus فایل مخرب، MIME spoof، checksum/idempotency، RBAC، کیفیت derivative، retention/legal hold، alt-text RTL و recovery.
## پذیرش قابل‌اندازه‌گیری
- **CMS-64-AC-001:** ۱۰۰٪ assetهای delivery شده از scanner تنظیم‌شده عبور کرده‌اند.
- **CMS-64-AC-002:** تصویر استاندارد در p95 حداکثر ۳۰ ثانیه ready شود.
- **CMS-64-AC-003:** reconciliation، object آزمایشی یتیم را حداکثر ۲۴ ساعت شناسایی کند.

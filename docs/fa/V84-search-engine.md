---
id: V84
title: موتور جست‌وجو
locale: fa
status: baseline
---
# موتور جست‌وجو
## دامنه و موارد خارج از دامنه
کشف محصول، index، رتبه‌بندی، فیلتر و ایمنی query را تعریف می‌کند. جست‌وجو read model مشتق است نه منبع تراکنشی حقیقت.
## الزامات
- **V84-REQ-001:** سندها باید از رویداد نسخه‌دار ساخته و reindex کامل و قطعی ممکن باشد.
- **V84-REQ-002:** tenant، visibility، availability و permission باید سمت سرور اعمال شوند.
- **V84-REQ-003:** ورودی رتبه‌بندی، analyzer، synonym و alias باید version-controlled باشند.
- **V84-REQ-004:** طول query، clause، عمق pagination و زمان اجرا باید محدود باشد.
## ناورداها
شناسه دیتابیس canonical است؛ مورد حذف‌شده یا ممنوع نمایش داده نمی‌شود؛ تعویض index اتمیک و تازگی نتیجه مشخص است.
## امنیت
syntax امن، field allowlist، جلوگیری از inference آماری، حذف عبارت حساس و audit تغییر مدیریتی الزامی است.
## مشاهده‌پذیری
latency، zero-result، click-through، freshness lag، خطای index، query ردشده و نسخه ranking سنجیده شود.
## حالت‌های خرابی
در قطعی، fallback محدود دیتابیس یا پاسخ degraded صریح داده می‌شود. رویداد شکست‌خورده retry و drift با reindex اصلاح می‌شود.
## آزمون‌ها
relevance fixture، نرمال‌سازی فارسی/انگلیسی، مجوز، حذف، typo، رد صفحه عمیق، reindex و outage آزموده شود.
## معیارهای پذیرش
- **V84-AC-001:** p95 جست‌وجو در بار مرجع کمتر از ۳۰۰ms است.
- **V84-AC-002:** ۹۹٪ تغییر commit‌شده طی ۶۰ ثانیه ظاهر شود.
- **V84-AC-003:** نشت مجوز و حذف در تست isolation صفر باشد.

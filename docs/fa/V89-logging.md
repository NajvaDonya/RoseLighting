---
id: V89
title: ثبت رویداد
locale: fa
status: baseline
---
# ثبت رویداد
## دامنه و موارد خارج از دامنه
log ساختاریافته برنامه، audit و access را تعریف می‌کند؛ log دیتابیس تراکنشی یا جایگزین metric نیست.
## الزامات
- **V89-REQ-001:** log باید JSON با زمان، level، service، environment، event، correlation و trace ID باشد.
- **V89-REQ-002:** secret، token، credential، داده پرداخت و داده شخصی غیرضروری نباید log شود.
- **V89-REQ-003:** audit باید actor، action، target، outcome، source و event ID immutable داشته باشد.
- **V89-REQ-004:** level، sampling، retention و access باید مرکزی کنترل شود.
## ناورداها
body درخواست پیش‌فرض ممنوع؛ correlation از مرز async عبور می‌کند؛ خرابی log عملیات را fail یا افشا نمی‌کند.
## امنیت
redaction در source و collector، رمز انتقال/ذخیره، حداقل دسترسی، audit tamper-evident و ثبت دسترسی الزامی است.
## مشاهده‌پذیری
نرخ ingestion، drop، parse failure، lag، storage، match redaction و latency query پایش شود.
## حالت‌های خرابی
قطع collector buffer محدود دارد؛ فشار ابتدا debug را حذف می‌کند؛ entry خراب قرنطینه می‌شود.
## آزمون‌ها
schema، corpus حذف حساس، correlation، immutability، backpressure، retention و access آزموده شود.
## معیارهای پذیرش
- **V89-AC-001:** fixtureهای secret scanner صفر نشت داشته باشند.
- **V89-AC-002:** ۹۹٪ logهای production طی ۶۰ ثانیه قابل جست‌وجو باشند.
- **V89-AC-003:** audit حیاتی با integrity تأییدشده تا دوره مصوب نگه‌داری شود.

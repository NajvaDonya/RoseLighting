---
id: V87
title: CDN
locale: fa
status: baseline
---
# CDN
## دامنه و موارد خارج از دامنه
تحویل edge، سیاست cache، purge و حفاظت origin را تعریف می‌کند؛ authorization در برنامه معتبر یا کنترل signed edge می‌ماند.
## الزامات
- **V87-REQ-001:** کلید cache باید همه ابعاد مؤثر بر پاسخ را شامل و noise غیرقابل‌اعتماد را حذف کند.
- **V87-REQ-002:** پاسخ خصوصی `no-store` و asset immutable با content hash و cache یک‌ساله باشد.
- **V87-REQ-003:** origin فقط ترافیک CDN/خصوصی را پذیرفته و درخواست signed را اعتبارسنجی کند.
- **V87-REQ-004:** purge باید مجاز، audit، rate-limited و دارای surrogate key باشد.
## ناورداها
داده شخصی مشترک نمی‌شود؛ TLS اجباری؛ stale محدود و origin معتبر است.
## امنیت
WAF، DDoS protection، TLS 1.2+، header امن، signed URL و کمینه‌سازی log اعمال شود.
## مشاهده‌پذیری
hit، latency edge/origin، 4xx/5xx، تکمیل purge، bandwidth، WAF و نرخ origin سنجیده شود.
## حالت‌های خرابی
قطع edge با failover DNS/provider یا bypass کنترل‌شده جبران می‌شود؛ محتوای پرخطر TTL کوتاه دارد.
## آزمون‌ها
variation کلید، نشت private، purge، stale، انقضای امضا، رد origin، compression و failover آزموده شود.
## معیارهای پذیرش
- **V87-AC-001:** hit asset ثابت بیش از ۹۵٪ باشد.
- **V87-AC-002:** purge جهانی طی ۱۲۰ ثانیه کامل شود.
- **V87-AC-003:** origin همه درخواست عمومی بدون امضا را رد کند.

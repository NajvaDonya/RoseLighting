---
id: V95
title: راهنمای آزمون
locale: fa
status: baseline
---
# راهنمای آزمون
## دامنه و موارد خارج از دامنه
آزمون ریسک‌محور unit، integration، contract، E2E، performance و security را تعریف می‌کند؛ درصد coverage به‌تنهایی کیفیت نیست.
## الزامات
- **V95-REQ-001:** test باید deterministic، isolated، مستقل قابل تکرار و مالک داده خود باشد.
- **V95-REQ-002:** هر journey حیاتی contract API، integration و E2E شبیه production داشته باشد.
- **V95-REQ-003:** رفع defect باید regression test شکست‌خورده را قبل یا همراه fix اضافه کند.
- **V95-REQ-004:** CI test را بی‌صدا quarantine نکند؛ flaky test مالک، ticket و expiry دارد.
## ناورداها
production داده test نیست؛ clock/network/external کنترل؛ assertion رفتار را می‌سنجد نه جزئیات پیاده‌سازی.
## امنیت
fixture مصنوعی/masked، scan dependency/code، آزمون مرز authorization و حفاظت credential تست لازم است.
## مشاهده‌پذیری
duration، pass/fail، flake، retry، روند coverage، defect فراری و suite کند منتشر شود.
## حالت‌های خرابی
خطای infrastructure از product جدا؛ dependency قطع فقط در مرز مشخص stub صریح دارد.
## آزمون‌ها
خود سامانه fixture، cleanup، parallel isolation، report، timeout، mutation و capture شکست را می‌آزماید.
## معیارهای پذیرش
- **V95-AC-001:** flake suite حیاتی طی ۳۰ روز زیر ۰٫۵٪ باشد.
- **V95-AC-002:** verification PR در p95 زیر ۱۵ دقیقه تمام شود.
- **V95-AC-003:** همه routeهای authorization حیاتی تست منفی دارند.

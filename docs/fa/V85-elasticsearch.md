---
id: V85
title: Elasticsearch
locale: fa
status: baseline
---
# Elasticsearch
## دامنه و موارد خارج از دامنه
cluster، mapping، lifecycle، alias و بازیابی Elasticsearch را تعریف می‌کند؛ حالت معتبر کسب‌وکار را نگه نمی‌دارد.
## الزامات
- **V85-REQ-001:** template باید mapping صریح، dynamic field غیرفعال برای object کنترل‌شده و alias نسخه‌دار داشته باشد.
- **V85-REQ-002:** shard، replica، refresh، retention و rollover باید capacity-test شوند.
- **V85-REQ-003:** نوشتن باید روی write alias باشد؛ تغییر ناسازگار با index تازه و swap اتمیک انجام شود.
- **V85-REQ-004:** snapshot باید رمز، خودکار، پایش‌شده و فصلی restore شود.
## ناورداها
شناسه اصلی برابر دیتابیس است؛ یک alias نسخه فعال را مشخص می‌کند؛ mapping ناسازگار درجا تغییر نمی‌کند.
## امنیت
TLS، مجوز index مبتنی بر نقش، endpoint خصوصی، کمینه‌سازی field، audit log و منع دسترسی عمومی الزامی است.
## مشاهده‌پذیری
health، pending task، JVM heap، disk watermark، توازن shard، latency، rejected task و سن snapshot پایش شود.
## حالت‌های خرابی
watermark نوشتن را متوقف، red health هشدار، mapping rejection سند را قرنطینه و نابودی کامل از PostgreSQL و event بازسازی می‌شود.
## آزمون‌ها
mapping، alias، rollover، restore، قطع node، فشار disk، سند ردشده و reindex بدون downtime آزموده شود.
## معیارهای پذیرش
- **V85-AC-001:** پس از قطع یک data node وضعیت green بماند.
- **V85-AC-002:** RPO snapshot حداکثر ۲۴ ساعت و restore زیر ۴ ساعت باشد.
- **V85-AC-003:** cutover alias هیچ read شکست‌خورده نداشته باشد.

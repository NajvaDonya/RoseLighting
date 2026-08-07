---
id: V96
title: راهنمای کارایی
locale: fa
status: baseline
---
# راهنمای کارایی
## دامنه و موارد خارج از دامنه
بودجه، profiling، capacity test و کنترل regression را تعریف می‌کند؛ بهینه‌سازی بدون اندازه‌گیری خارج است.
## الزامات
- **V96-REQ-001:** endpoint حیاتی باید بودجه p50/p95/p99، throughput، payload، query count و resource داشته باشد.
- **V96-REQ-002:** test باید اندازه داده، concurrency، وضعیت cache، network و user mix واقعی را مدل کند.
- **V96-REQ-003:** عبور از budget باید release را block یا exception زمان‌دار مصوب داشته باشد.
- **V96-REQ-004:** capacity plan باید peak forecast، ۳۰٪ headroom، bottleneck و trigger scaling داشته باشد.
## ناورداها
correctness/security فدای سرعت نمی‌شود؛ benchmark تکرارپذیر؛ pagination و work محدود است.
## امنیت
محیط load داده مصنوعی و target محافظت‌شده دارد؛ test rate-controlled؛ cache مجوز را دور نمی‌زند.
## مشاهده‌پذیری
latency با trace، query DB، CPU، memory، GC، event-loop lag، IO، cache و downstream همبسته شود.
## حالت‌های خرابی
overload از admission control، timeout، backpressure و افت تدریجی استفاده می‌کند؛ anomaly نتیجه را باطل می‌کند.
## آزمون‌ها
baseline، stress، spike، soak، scalability، cold cache، dependency slow و Web Vitals اجرا شود.
## معیارهای پذیرش
- **V96-AC-001:** p95 read زیر ۴۰۰ms و write زیر ۷۰۰ms در بار مرجع باشد.
- **V96-AC-002:** error زیر ۱٪ با ۳۰٪ headroom بماند.
- **V96-AC-003:** واریانس سه اجرا زیر ۱۰٪ باشد.

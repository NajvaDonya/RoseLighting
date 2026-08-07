---
id: V88
title: پایش
locale: fa
status: baseline
---
# پایش
## دامنه و موارد خارج از دامنه
سلامت سرویس، dashboardهای SLI/SLO، alert و مالکیت را تعریف می‌کند؛ جای log عیب‌یابی یا analytics کسب‌وکار نیست.
## الزامات
- **V88-REQ-001:** هر سرویس production باید availability، latency، traffic، error و saturation ارائه دهد.
- **V88-REQ-002:** alert باید اثر کاربر/اتمام نزدیک، مالک، شدت، runbook و escalation داشته باشد.
- **V88-REQ-003:** SLO باید error budget پنجره‌ای و burn-rate alert داشته باشد.
- **V88-REQ-004:** synthetic check مسیر حیاتی خرید را از دو location پوشش دهد.
## ناورداها
خرابی monitoring درخواست را خراب نمی‌کند؛ label محدود است؛ page قابل اقدام و deduplicated است.
## امنیت
endpoint محافظت، داده شخصی حذف، dashboard محدود، تغییر audit و label tenant جدا شود.
## مشاهده‌پذیری
ingestion lag، series حذف‌شده، evaluator، تحویل notification و collector خود سامانه پایش شود.
## حالت‌های خرابی
قطع telemetry alert جدا می‌دهد؛ suppress هشدار noisy تاریخ انقضا دارد؛ قطع provider مسیر status ثانویه دارد.
## آزمون‌ها
rule، routing، synthetic journey، query dashboard، cardinality، شکست notification و game-day آزموده شود.
## معیارهای پذیرش
- **V88-AC-001:** incident حیاتی طی ۵ دقیقه مالک را page کند.
- **V88-AC-002:** synthetic خرید هر دقیقه با ۹۹٪ موفقیت اجرا شود.
- **V88-AC-003:** آزمون فصلی alert صددرصد routing درست داشته باشد.

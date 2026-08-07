---
id: V93
title: راهبرد انتشار
locale: fa
status: baseline
---
# راهبرد انتشار
## دامنه و موارد خارج از دامنه
version، promotion، تحویل تدریجی، سازگاری و rollback را تعریف می‌کند؛ release الزاماً feature را فعال نمی‌کند.
## الزامات
- **V93-REQ-001:** یک artifact immutable با provenance و checksum بین محیط‌ها promote شود.
- **V93-REQ-002:** release باید gate خودکار و برای ریسک مهم canary/phased rollout داشته باشد.
- **V93-REQ-003:** تغییر دیتابیس/API طی rollout backward-compatible باشد.
- **V93-REQ-004:** هر release مالک، تغییر، ریسک، flag، migration، health check و فرمان rollback داشته باشد.
## ناورداها
artifact پس از qualification rebuild نمی‌شود؛ rollback تمرین‌شده؛ flag مالک و expiry دارد.
## امنیت
artifact signed، محیط محافظت‌شده، تفکیک وظایف، attestation و تأیید production audit لازم است.
## مشاهده‌پذیری
error، latency، saturation و conversion canary/control، event deploy، زمان rollback و flag پایش شود.
## حالت‌های خرابی
شکست gate promotion را متوقف؛ regression canary pause؛ migration ناسازگار forward-remediation می‌شود.
## آزمون‌ها
provenance، promotion، compatibility، canary، flag off، rollback، ترتیب migration و notification آزموده شود.
## معیارهای پذیرش
- **V93-AC-001:** همه artifactهای production checksum تأییدشده دارند.
- **V93-AC-002:** rollback عادی طی ۱۵ دقیقه کامل شود.
- **V93-AC-003:** افزایش دوبرابری error برای ۵ دقیقه canary را متوقف کند.

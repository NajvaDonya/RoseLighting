---
id: V98
title: راهنمای اجرای استقرار
locale: fa
status: baseline
---
# راهنمای اجرای استقرار
## دامنه و موارد خارج از دامنه
deploy تکرارپذیر production از readiness تا verify و rollback را تعریف می‌کند؛ تغییر ad-hoc روی host ممنوع است.
## الزامات
- **V98-REQ-001:** operator باید change مصوب، checksum، CI، ظرفیت، backup، flag، migration و on-call را تأیید کند.
- **V98-REQ-002:** deploy باید automation، approval محافظت‌شده، rollout تدریجی و timestamp ثبت‌شده داشته باشد.
- **V98-REQ-003:** health gate باید availability، latency، error، saturation، flow کسب‌وکار و migration را بسنجد.
- **V98-REQ-004:** تصمیم rollback/forward-fix باید threshold، اختیار، command و template ارتباط داشته باشد.
## ناورداها
فقط artifact qualified؛ تغییر همزمان کنترل؛ credential در record paste نمی‌شود.
## امنیت
هویت کوتاه‌عمر، MFA، حداقل دسترسی، artifact signed، approval audit و secret محافظت‌شده لازم است.
## مشاهده‌پذیری
dashboard annotate و metric canary/control، log، trace، job، lag/lock DB و synthetic purchase دیده شود.
## حالت‌های خرابی
precheck ناموفق abort؛ regression pause؛ ناسازگاری migration forward plan؛ قطع control plane نسخه سالم را نگه می‌دارد.
## آزمون‌ها
dry run، canary، rollback، migration fail، flag disable، انقضای credential، alert و ارتباط تمرین شود.
## معیارهای پذیرش
- **V98-AC-001:** تمام evidence checklist به release record وصل باشد.
- **V98-AC-002:** regression طی ۵ دقیقه کشف شود.
- **V98-AC-003:** rollback طی ۱۵ دقیقه کامل شود.

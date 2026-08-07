---
id: V90
title: بازیابی بحران
locale: fa
status: baseline
---
# بازیابی بحران
## دامنه و موارد خارج از دامنه
بازیابی داده و سرویس production پس از نابودی region یا سیستم را تعریف می‌کند؛ incident روزمره خارج است.
## الزامات
- **V90-REQ-001:** سرویس Tier-1 باید dependency، RTO، RPO، مالک backup، ترتیب restore و ارتباطات را مستند کند.
- **V90-REQ-002:** backup PostgreSQL باید رمز، immutable، cross-region و دارای PITR باشد.
- **V90-REQ-003:** infrastructure و config باید بدون host production از version control بازتولید شوند.
- **V90-REQ-004:** تمرین restore کامل حداقل شش‌ماهه با evidence و remediation اجرا شود.
## ناورداها
restore بدون تأیید روی production سالم نوشته نمی‌شود؛ پس از compromise credential می‌چرخد؛ قبل از write reconciliation انجام می‌شود.
## امنیت
هویت backup جدا، MFA/break-glass audit، کپی رمز، محیط restore ایزوله و دسترسی evidence کنترل شود.
## مشاهده‌پذیری
سن و موفقیت backup، lag، زمان restore، checksum، readiness و نقض RTO/RPO پایش شود.
## حالت‌های خرابی
backup خراب به recovery point قبلی؛ region قطع به جایگزین؛ restore ناقص در read-only می‌ماند.
## آزمون‌ها
PITR، object، secret، DNS failover، ترتیب dependency، reconciliation، ارتباط و rollback آزموده شود.
## معیارهای پذیرش
- **V90-AC-001:** RPO سرویس Tier-1 برابر ۱۵ دقیقه و RTO برابر ۴ ساعت است.
- **V90-AC-002:** هر restore checksum و reconciliation کسب‌وکار را تأیید کند.
- **V90-AC-003:** اقدام و gap تمرین طی ۳۰ روز بسته شود.

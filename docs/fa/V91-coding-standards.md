---
id: V91
title: استانداردهای کدنویسی
locale: fa
status: baseline
---
# استانداردهای کدنویسی
## دامنه و موارد خارج از دامنه
قواعد نگهداشت‌پذیر TypeScript، API، دیتابیس و UI را تعریف می‌کند؛ تنظیم شخصی editor را تحمیل نمی‌کند.
## الزامات
- **V91-REQ-001:** کد باید format، lint، type check، test و dependency check را در CI پاس کند.
- **V91-REQ-002:** module باید interface محدود، اعتبارسنجی input خارجی و بدون circular dependency باشد.
- **V91-REQ-003:** error باید typed، دارای context، امن در نمایش و هرگز بی‌صدا swallow نشود.
- **V91-REQ-004:** رفتار عمومی، tradeoff نامشهود، migration و فرض امنیتی مستند شود.
## ناورداها
قاعده کسب‌وکار بیرون controller/component؛ زمان و randomness قابل تزریق؛ cast ناامن نیازمند دلیل است.
## امنیت
query پارامتری، encoding خروجی، کد بدون secret، crypto تأییدشده، dependency pin و review تهدیدمحور لازم است.
## مشاهده‌پذیری
مسیر حیاتی event ساختاریافته، metric، span و مالک بدون label پرکاردینال دارد.
## حالت‌های خرابی
CI تخلف را block؛ exception اضطراری زمان‌دار؛ deprecation تاریخ migration و حذف دارد.
## آزمون‌ها
unit برای rule، integration مرز، regression باگ و تحلیل static الزامی است.
## معیارهای پذیرش
- **V91-AC-001:** branch اصلی صفر خطای format، lint، type و test دارد.
- **V91-AC-002:** تغییر کد حیاتی review دو نفره دارد.
- **V91-AC-003:** exception تأییدشده طی ۳۰ روز منقضی می‌شود.

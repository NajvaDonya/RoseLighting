---
id: V14
title: "کاتالوگ قواعد کسب‌وکار"
locale: fa
direction: rtl
status: baseline
owner: Product Operations
version: 1.0.0
counterpart: "../en/V14-business-rules-catalog.md"
---
# V14 — کاتالوگ قواعد کسب‌وکار
## هدف/محدوده/نقش
registry نسخه‌دار eligibility، pricing، discount، tax، inventory، order، return و content؛ کد در context مالک است. Product پیشنهاد، legal/finance تأیید، engineer اجرا و QA verify می‌کند.
## نیازمندی/قواعد
- **DOM-14-FR-001:** هر rule باید ID پایدار، owner، rationale، input، decision، precedence، تاریخ اثر، jurisdiction/channel و evidence داشته باشد.
- **DOM-14-FR-002:** تغییر rule باید review، simulation، schedule، audit و rollback داشته باشد.
- **DOM-14-BR-001:** rule خاص‌تر مصوب بر عمومی مقدم است؛ precedence برابر حل‌نشده رد می‌شود.
## داده/API/امنیت/مشاهده‌پذیری
version/decision تغییرناپذیر، evaluation contract، publish محدود و input حساس redact. match/no-match، conflict، percentile، outcome change و rollback پایش می‌شود.
## شکست/اعتبارسنجی
rule ناقص/مبهم در ریسک مالی/حقوقی fail closed؛ expired اعمال نمی‌شود؛ release بد rollback. decision table، boundary/property، historical replay، approval و timezone.
## پذیرش
- **DOM-14-AC-001:** ۱۰۰٪ rule فعال owner، approval، effective range، test و dependency دارد.
- **DOM-14-AC-002:** simulation پیش از انتشار هر نتیجه تغییرکرده dataset مصوب را توضیح دهد.
## وابستگی/ردیابی
V04، V09–V13، V15. FR-001→registry lint؛ FR-002→simulation/audit.

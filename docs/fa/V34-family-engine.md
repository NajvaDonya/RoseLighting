---
id: V34
title: موتور خانواده
language: fa
status: specification
version: 1.0
counterpart: "../en/V34-family-engine.md"
direction: rtl
---
# موتور خانواده
## دامنه و خارج از دامنه
خانواده، specification مشترک، membership و inheritance؛ variant/price/stock خارج است.
## بازیگران
مدیر کاتالوگ، product، variant، search و ممیز.
## مدل دامنه و چرخه‌عمر
`Family/Revision/Specification/Member/Snapshot`؛ `draft → review → active → deprecated → archived`.
## نیازمندی‌های کارکردی
- **V34-FR-01** ID ثابت، code یکتا و یک revision فعال.
- **V34-FR-02** spec نوع/unit/cardinality/required/values/inheritance داشته باشد.
- **V34-FR-03** membership سازگاری و completeness را کنترل کند.
- **V34-FR-04** override فقط در field مجاز.
- **V34-FR-05** publication impact/conflict را preview کند.
- **V34-FR-06** snapshot effective spec را قطعی resolve کند.
- **V34-FR-07** deprecated عضو جدید نگیرد و migration mapping دهد.
- **V34-FR-08** event عضویت/schema نسخه‌دار و idempotent.
## قواعد کسب‌وکار
حداکثر یک family در namespace؛ required کامل؛ type/unit بی‌تغییر ضمنی؛ snapshot immutable.
## اثر API و داده
revision/schema/member/effective/impact/publish/migrate API.
## امنیت و حریم خصوصی
scope، sanitize، audit و جلوگیری از نشر spec خصوصی.
## قابلیت اطمینان و مشاهده‌پذیری
invalid member، resolution، lag و migration؛ job resumable.
## حالت‌های شکست
type ناسازگار block؛ membership conflict؛ projection با نسخه قبلی.
## آزمون‌ها
inheritance، unit/type، races، atomicity، migration و replay.
## معیار پذیرش قابل‌اندازه‌گیری
- **V34-AC-01** عضو فعال ناقص صفر.
- **V34-AC-02** 99% propagation ≤60s.
- **V34-AC-03** migration تکراری بدون duplicate.
- **V34-AC-04** p95 effective read ≤100ms.

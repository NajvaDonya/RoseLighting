---
id: V33
title: موتور برند
language: fa
status: specification
version: 1.0
counterpart: "../en/V33-brand-engine.md"
direction: rtl
---
# موتور برند
## دامنه و خارج از دامنه
هویت، alias، asset، approval، merge و archive برند؛ دعوای trademark خارج است.
## بازیگران
مدیر کاتالوگ، حقوقی، product، search و ممیز.
## مدل دامنه و چرخه‌عمر
`Brand/Revision/Alias/Asset/MergeRecord`؛ `draft → review → active → suspended → merged|archived`.
## نیازمندی‌های کارکردی
- **V33-FR-01** ID immutable و نام canonical normalized یکتا.
- **V33-FR-02** نام/شرح/alias/asset محلی و versioned.
- **V33-FR-03** activation با duplicate/legal review.
- **V33-FR-04** alias قطعی و بدون chain/cycle.
- **V33-FR-05** merge دارای impact preview، redirect و history.
- **V33-FR-06** suspended assignment جدید را ببندد.
- **V33-FR-07** asset type/size/malware/rights/alt کنترل شود.
- **V33-FR-08** event versioned/idempotent منتشر شود.
## قواعد کسب‌وکار
یک canonical؛ نام یکتا؛ alias مستقیم؛ source merge حذف نشود.
## اثر API و داده
revision/alias/asset/duplicate/merge/resolve/archive API و redirect.
## امنیت و حریم خصوصی
مجوز حقوقی/merge، quarantine، sanitize و audit.
## قابلیت اطمینان و مشاهده‌پذیری
duplicate، asset failure، merge progress و projection lag.
## حالت‌های شکست
rename conflict؛ scan quarantine؛ merge retry؛ cycle reject.
## آزمون‌ها
normalization، alias cycle، merge idempotency، permission و replay.
## معیار پذیرش قابل‌اندازه‌گیری
- **V33-AC-01** 100% sourceهای merge resolve شوند.
- **V33-AC-02** duplicate active صفر.
- **V33-AC-03** 99% projection ≤60s.
- **V33-AC-04** retry بدون redirect/update تکراری.

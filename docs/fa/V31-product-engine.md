---
id: V31
title: موتور محصول
language: fa
status: specification
version: 1.0
counterpart: "../en/V31-product-engine.md"
direction: rtl
---
# موتور محصول
## دامنه و خارج از دامنه
رکورد، محتوا، طبقه‌بندی و انتشار محصول؛ stock، price و order خارج است.
## بازیگران
مدیر کاتالوگ، merchandiser، نمایندگی، مشتری، search و ممیز.
## مدل دامنه و چرخه‌عمر
`Product/Revision/LocalizedContent/Media/Classification`؛ `draft → review → active → suspended → archived`.
## نیازمندی‌های کارکردی
- **V31-FR-01** ID immutable و business code یکتا.
- **V31-FR-02** draft ازنظر محتوا، لینک، media و locale معتبر.
- **V31-FR-03** approval یک revision را اتمی فعال کند.
- **V31-FR-04** فقط محتوای approved با fallback صریح نمایش یابد.
- **V31-FR-05** event نسخه‌دار برای projection منتشر شود.
- **V31-FR-06** archive فروش جدید را ببندد و تاریخچه را نگه دارد.
- **V31-FR-07** import dry-run، diagnostics و idempotency داشته باشد.
- **V31-FR-08** duplicate candidate بدون merge مخرب تشخیص یابد.
## قواعد کسب‌وکار
یک revision فعال؛ هویت immutable؛ classification معتبر؛ archive قابل resolve.
## اثر API و داده
CRUD/revision/validate/publish/bulk/archive API و outbox versioned.
## امنیت و حریم خصوصی
مجوز کاتالوگ، sanitize، media scan و audit.
## قابلیت اطمینان و مشاهده‌پذیری
publish/projection lag، import error و parity؛ repair/reindex.
## حالت‌های شکست
projection retry؛ concurrency conflict؛ classification نامعتبر block.
## آزمون‌ها
workflow، uniqueness، locale، sanitize، approval، archive و replay.
## معیار پذیرش قابل‌اندازه‌گیری
- **V31-AC-01** 99% projection ≤60s.
- **V31-AC-02** محصول فعال نامعتبر صفر.
- **V31-AC-03** retry import بدون محصول اضافه.
- **V31-AC-04** audit انتشار 100%.

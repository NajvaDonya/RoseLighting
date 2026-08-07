---
id: V32
title: موتور دسته‌بندی
language: fa
status: specification
version: 1.0
counterpart: "../en/V32-category-engine.md"
direction: rtl
---
# موتور دسته‌بندی
## دامنه و خارج از دامنه
درخت دسته، برچسب، policy و move؛ ویرایش محصول/قیمت خارج است.
## بازیگران
مدیر کاتالوگ، merchandiser، product، search و ممیز.
## مدل دامنه و چرخه‌عمر
`Category/Revision/ParentLink/AttributeRule/Path`؛ `draft → active → hidden → archived`.
## نیازمندی‌های کارکردی
- **V32-FR-01** ID ثابت و slug sibling یکتا.
- **V32-FR-02** cycle/depth/cross-catalog رد شود.
- **V32-FR-03** move impact preview شود.
- **V32-FR-04** tree version اتمی parent/order/visibility/label را تعیین کند.
- **V32-FR-05** inheritance قطعی و conflict پیش از publish.
- **V32-FR-06** hidden فقط از navigation حذف شود.
- **V32-FR-07** archive بدون child و با migration محصول.
- **V32-FR-08** tree نسخه‌دار و change event ارائه شود.
## قواعد کسب‌وکار
درخت acyclic؛ هر non-root یک parent؛ path یکتا؛ archived بدون assignment.
## اثر API و داده
revision/move/impact/publish/tree/path/policy API و closure versioned.
## امنیت و حریم خصوصی
مجوز ساختار، scope، sanitize و audit.
## قابلیت اطمینان و مشاهده‌پذیری
lag، orphan، path parity و consumer age؛ rollback snapshot.
## حالت‌های شکست
move همزمان conflict؛ projection شکست‌خورده نسخه قبلی؛ locale collision block.
## آزمون‌ها
acyclicity، path، move race، inheritance، atomicity و load.
## معیار پذیرش قابل‌اندازه‌گیری
- **V32-AC-01** cycle/orphan فعال صفر.
- **V32-AC-02** 99% انتشار ≤60s.
- **V32-AC-03** p95 path ≤100ms.
- **V32-AC-04** preview و apply impact یکسان.

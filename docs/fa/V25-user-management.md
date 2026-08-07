---
id: V25
title: مدیریت کاربران
language: fa
status: specification
version: 1.0
counterpart: "../en/V25-user-management.md"
direction: rtl
---
# مدیریت کاربران
## دامنه و خارج از دامنه
پروفایل، دعوت، تأیید تماس، تعلیق، حذف و مدیریت؛ سازوکار ورود و سیاست مجوز خارج است.
## بازیگران
کاربر، مدیر tenant، پشتیبان، هویت، اعلان و ممیز.
## مدل دامنه و چرخه‌عمر
`User`، `Membership`، `Invitation`، `ContactPoint`، `DeletionRequest`؛ عضویت `invited → active → suspended → closed`.
```mermaid
stateDiagram-v2
 Invited --> Active
 Active --> Suspended
 Suspended --> Active
 Active --> Closed
```
## نیازمندی‌های کارکردی
- **V25-FR-01** دعوت tenant/role/expiry/token تک‌مصرف داشته باشد.
- **V25-FR-02** contact پیش از recovery/اعلان حساس تأیید شود.
- **V25-FR-03** profile با normalization، uniqueness، locale و version اعتبارسنجی شود.
- **V25-FR-04** تعلیق ورود را فوری و نشست را در حد مقرر باطل کند.
- **V25-FR-05** عملیات حساس دلیل و audit بخواهد.
- **V25-FR-06** export/delete با احراز مجدد و status پشتیبانی شود.
- **V25-FR-07** import دارای dry-run، خطای ردیفی و idempotency باشد.
- **V25-FR-08** search tenant-scoped و field-redacted باشد.
## قواعد کسب‌وکار
contact تأییدشده یکتا؛ closed بی‌مجوز؛ دعوت تک‌مصرف؛ آخرین مدیر حذف نشود.
## اثر API و داده
profile، membership، invite، verify، suspend، export/delete و bulk API؛ lifecycle/reason/consent/version.
## امنیت و حریم خصوصی
object authorization، ضد enumeration، export محدود، retention hold و redaction.
## قابلیت اطمینان و مشاهده‌پذیری
قبول دعوت، verification، propagation تعلیق، bulk error و SLA حذف؛ job resumable.
## حالت‌های شکست
دعوت تکراری idempotent؛ لینک منقضی reissue؛ legal hold حذف را مکث؛ edit همزمان conflict.
## آزمون‌ها
isolation، race یکتایی، replay/expiry، last-admin، suspend، bulk، export و hold.
## معیار پذیرش قابل‌اندازه‌گیری
- **V25-AC-01** قطع دسترسی تعلیق‌شده ≤60s.
- **V25-AC-02** پذیرش تکراری حداکثر یک عضویت.
- **V25-AC-03** 100% mutation حساس دارای actor/reason/before-after/correlation.
- **V25-AC-04** ≥99% درخواست معتبر در SLA.

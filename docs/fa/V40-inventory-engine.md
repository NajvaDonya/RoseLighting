---
id: V40
title: موتور موجودی
language: fa
status: specification
version: 1.0
counterpart: "../en/V40-inventory-engine.md"
direction: rtl
---
# موتور موجودی
## دامنه و خارج از دامنه
ledger، availability، reservation، adjustment، transfer و reconciliation؛ procurement/robotics/valuation خارج است.
## بازیگران
مشتری، dealer، order، انباردار، مدیر موجودی، variant و ممیز.
## مدل دامنه و چرخه‌عمر
`Ledger/Movement/Availability/Reservation/Location/Transfer`؛ رزرو `pending → held → committed|released|expired`.
```mermaid
sequenceDiagram
 Order->>Inventory: reserve + key
 Inventory-->>Order: hold + expiry
 Order->>Inventory: commit
 Inventory-->>Order: exactly-once result
```
## نیازمندی‌های کارکردی
- **V40-FR-01** هر تغییر quantity یک movement immutable با SKU/location/reason/key بسازد.
- **V40-FR-02** availability برابر on-hand منهای hold و safety stock باشد.
- **V40-FR-03** reserve اتمی، ضد oversell، expiring و idempotent باشد.
- **V40-FR-04** commit/release terminal و mutually exclusive باشند.
- **V40-FR-05** adjustment دلیل، مجوز، evidence و در آستانه approval بخواهد.
- **V40-FR-06** transfer debit/in-transit/credit قابل‌ردیابی داشته باشد.
- **V40-FR-07** reconciliation ledger را با شمارش بیرونی مقایسه کند.
- **V40-FR-08** event availability ordered/versioned و snapshot rebuildable باشد.
## قواعد کسب‌وکار
movement immutable؛ hold terminal بازنگردد؛ available زیر floor نرود؛ sum ledger=on-hand؛ key یک نتیجه.
## اثر API و داده
availability/reserve/commit/release/movement/adjustment/transfer/reconcile API؛ sequence و expiry.
## امنیت و حریم خصوصی
مجوز location، service identity، maker-checker، audit و feed signature.
## قابلیت اطمینان و مشاهده‌پذیری
latency، conflict، expiry lag، drift، negative stock و event lag؛ outbox/rebuild.
## حالت‌های شکست
reserve همزمان فقط ظرفیت؛ duplicate commit همان نتیجه؛ hold expired بدون commit؛ projection از ledger rebuild.
## آزمون‌ها
conservation، concurrency، idempotency، expiry race، transfer، replay، reconcile و DR.
## معیار پذیرش قابل‌اندازه‌گیری
- **V40-AC-01** oversell فراتر از floor صفر.
- **V40-AC-02** p99 reserve ≤250ms.
- **V40-AC-03** replay ledger تراز نمونه را 100% بازسازد.
- **V40-AC-04** 99.9% eventها ≤10s برسند.

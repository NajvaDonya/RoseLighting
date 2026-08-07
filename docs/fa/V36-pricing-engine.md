---
id: V36
title: موتور قیمت‌گذاری
language: fa
status: specification
version: 1.0
counterpart: "../en/V36-pricing-engine.md"
direction: rtl
---
# موتور قیمت‌گذاری
## دامنه و خارج از دامنه
price book، period، currency، rounding و quote؛ discount/tax/payment خارج است.
## بازیگران
مدیر قیمت، storefront، dealer، checkout، مالی و موتور.
## مدل دامنه و چرخه‌عمر
`PriceBook/Entry/Money/Context/Quote`؛ `draft → scheduled → active → expired|withdrawn`.
```mermaid
sequenceDiagram
 Client->>Pricing: items/context
 Pricing-->>Client: versioned quote
 Checkout->>Pricing: revalidate
```
## نیازمندی‌های کارکردی
- **V36-FR-01** Money با minor unit/decimal مجاز و ISO currency.
- **V36-FR-02** entry دارای item/scope/book/amount/interval/version.
- **V36-FR-03** overlap مبهم هم‌اولویت رد شود.
- **V36-FR-04** precedence و server instant قطعی.
- **V36-FR-05** quote components/source/expiry/rounding داشته باشد.
- **V36-FR-06** quote stale revalidate و تغییر نیازمند پذیرش.
- **V36-FR-07** bulk dry-run/approval/schedule/atomic/rollback.
- **V36-FR-08** event versioned و reconciliation.
## قواعد کسب‌وکار
بدون float؛ currency صریح؛ quote بازتولیدپذیر؛ base منفی ممنوع.
## اثر API و داده
book/entry/publish/bulk/quote/revalidate API و evidence.
## امنیت و حریم خصوصی
مجوز، context binding، quote signature و field redaction.
## قابلیت اطمینان و مشاهده‌پذیری
latency، missing، stale، lag و rounding؛ last-good cache.
## حالت‌های شکست
missing unavailable؛ overlap atomic fail؛ stale نیازمند reconfirm.
## آزمون‌ها
money، precedence، boundary، concurrency، expiry و replay.
## معیار پذیرش قابل‌اندازه‌گیری
- **V36-AC-01** p99 صد line ≤300ms.
- **V36-AC-02** overlap منتشرشده صفر.
- **V36-AC-03** بازتولید quote نمونه 100%.
- **V36-AC-04** propagation 99.9% ≤60s.

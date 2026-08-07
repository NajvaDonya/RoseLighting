---
id: V11
title: "مبانی موجودی"
locale: fa
direction: rtl
status: baseline
owner: Inventory
version: 1.0.0
counterpart: "../en/V11-inventory-foundation.md"
---
# V11 — مبانی موجودی
## هدف/محدوده/نقش
مالک balance انبار، reservation، movement، adjustment و availability؛ forecasting خارج است. Commerce رزرو/آزاد، اپراتور با reason اصلاح و Ordering مصرف می‌کند.
## نیازمندی/قواعد
- **DOM-11-FR-001:** reserve/release/consume/adjust باید atomic، idempotent و ledger-backed باشد.
- **DOM-11-FR-002:** reservation باید طبق policy منقضی و state event منتشر کند.
- **DOM-11-BR-001:** `available = onHand - activeReservations` و balance نباید policy عدم منفی را نقض کند.
## داده/API/امنیت/مشاهده‌پذیری
balance warehouse/variant یکتا و movement ledger تغییرناپذیر؛ adjustment scopeدار و audit. contention، age، drift، oversell، lag و percentile پایش می‌شود.
## شکست/اعتبارسنجی
کمبود concurrent امن رد؛ replay expiry بی‌اثر؛ mismatch خارجی reconcile؛ adjustment بد reversal می‌شود. concurrency DB، property، replay و reconciliation.
## پذیرش
- **DOM-11-AC-001:** ۱۰۰۰ خرید concurrent صفر oversell/balance منفی داشته باشد.
- **DOM-11-AC-002:** balance مشتق از ledger پس از هر batch دقیقاً reconcile شود.
## وابستگی/ردیابی
V03، V09–V10، V14، V17. FR-001→concurrency/ledger؛ FR-002→expiry.

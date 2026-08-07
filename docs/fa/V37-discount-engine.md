---
id: V37
title: موتور تخفیف
language: fa
status: specification
version: 1.0
counterpart: "../en/V37-discount-engine.md"
direction: rtl
---
# موتور تخفیف
## دامنه و خارج از دامنه
rule، eligibility، stacking، allocation و cap؛ coupon/base-price/tax خارج است.
## بازیگران
مدیر promotion، مشتری، checkout، pricing، موتور و ممیز.
## مدل دامنه و چرخه‌عمر
`Campaign/Rule/Benefit/Application/BudgetCounter`؛ `draft → approved → scheduled → active → paused → ended`.
## نیازمندی‌های کارکردی
- **V37-FR-01** scope/interval/rule/benefit/priority/stack/cap تعریف شود.
- **V37-FR-02** expression امن، typed و versioned باشد.
- **V37-FR-03** evaluation برای input/version یکسان قطعی.
- **V37-FR-04** stacking با priority/tie-break صریح.
- **V37-FR-05** discount از line بیشتر نشود و rounding مستند.
- **V37-FR-06** budget commit concurrency-safe/idempotent.
- **V37-FR-07** applied/rejected بدون افشای rule توضیح داده شود.
- **V37-FR-08** simulation/approval/schedule/pause/rollback.
## قواعد کسب‌وکار
discount≤eligible؛ cap تجاوز نکند؛ server time؛ rule immutable؛ commit یک‌بار.
## اثر API و داده
campaign/simulate/publish/evaluate/commit/release API و evidence.
## امنیت و حریم خصوصی
مجوز publish، context binding، ضد injection و abuse detection.
## قابلیت اطمینان و مشاهده‌پذیری
latency، value، contention، drift و pause propagation.
## حالت‌های شکست
rule غلط exclude؛ cap race یک winner؛ duplicate همان نتیجه؛ cart stale reevaluate.
## آزمون‌ها
cap، stacking، rounding، concurrency، expression، parity و load.
## معیار پذیرش قابل‌اندازه‌گیری
- **V37-AC-01** p99 ≤500ms.
- **V37-AC-02** تجاوز cap صفر.
- **V37-AC-03** replay allocation یکسان.
- **V37-AC-04** pause برای 99.9% ≤30s.

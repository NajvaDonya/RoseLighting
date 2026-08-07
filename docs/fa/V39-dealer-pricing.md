---
id: V39
title: قیمت‌گذاری نمایندگی
language: fa
status: specification
version: 1.0
counterpart: "../en/V39-dealer-pricing.md"
direction: rtl
---
# قیمت‌گذاری نمایندگی
## دامنه و خارج از دامنه
agreement، tier، volume و quote محرمانه؛ tax/credit/settlement خارج است.
## بازیگران
نمایندگی، account manager، مدیر/تأییدکننده قیمت، checkout و ممیز.
## مدل دامنه و چرخه‌عمر
`DealerAccount/Agreement/Tier/VolumeBreak/Quote/Approval`؛ `draft → pending-approval → scheduled → active → suspended → expired`.
## نیازمندی‌های کارکردی
- **V39-FR-01** scope/product/currency/formula/volume/interval/precedence تعریف شود.
- **V39-FR-02** activation maker-checker بخواهد.
- **V39-FR-03** dealer identity سمت سرور bind شود.
- **V39-FR-04** resolution contract/group/tier/fallback قطعی.
- **V39-FR-05** volume window/unit/boundary/reset صریح.
- **V39-FR-06** quote source/version/visibility/expiry/token داشته باشد.
- **V39-FR-07** suspend quote جدید را ببندد و history نگه دارد.
- **V39-FR-08** bulk dry-run/impact/schedule/atomic/rollback.
## قواعد کسب‌وکار
عدم نشت بین dealer؛ یک winner؛ currency صریح؛ unapproved غیرفعال؛ counter بدون double count.
## اثر API و داده
agreement/approve/publish/quote/revalidate/volume/suspend API.
## امنیت و حریم خصوصی
object/field auth، cache محرمانه، token امن، audit و export control.
## قابلیت اطمینان و مشاهده‌پذیری
latency، fallback، conflict، volume drift و denial.
## حالت‌های شکست
account outage fail-closed؛ overlap block؛ stale reprice؛ duplicate commit idempotent.
## آزمون‌ها
isolation، precedence، tier، rounding، approval، tamper و concurrency.
## معیار پذیرش قابل‌اندازه‌گیری
- **V39-AC-01** نشت قیمت بین dealer صفر.
- **V39-AC-02** p99 صد line ≤400ms.
- **V39-AC-03** approval مستقل 100%.
- **V39-AC-04** بازتولید quote نمونه دقیق.

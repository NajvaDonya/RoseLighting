---
id: V30
title: پرچم‌های قابلیت
language: fa
status: specification
version: 1.0
counterpart: "../en/V30-feature-flags.md"
direction: rtl
---
# پرچم‌های قابلیت
## دامنه و خارج از دامنه
تعریف، targeting، rollout، kill switch و exposure؛ تنظیمات عمومی و تحلیل آماری خارج است.
## بازیگران
مالک محصول، release operator، توسعه‌دهنده، سرویس، کاربر و ممیز.
## مدل دامنه و چرخه‌عمر
`Flag/Rule/Variation/Context/Exposure`؛ `draft → active → fully-rolled-out|disabled → archived`.
```mermaid
stateDiagram-v2
 Draft --> Active
 Active --> Disabled
 Active --> FullyRolledOut
 FullyRolledOut --> Archived
```
## نیازمندی‌های کارکردی
- **V30-FR-01** owner/type/default/environment/expiry/fallback اجباری.
- **V30-FR-02** evaluation برای context/version یکسان قطعی.
- **V30-FR-03** attribute allowlist و bucket پایدار.
- **V30-FR-04** preview/approval/staged/schedule/kill پشتیبانی شود.
- **V30-FR-05** SDK snapshot امضاشده و fallback داشته باشد.
- **V30-FR-06** exposure dedupe و بدون داده حساس.
- **V30-FR-07** dependency بدون cycle و fail-safe.
- **V30-FR-08** flag stale گزارش و حذف شود.
## قواعد کسب‌وکار
unknown=fallback؛ environment جدا؛ kill مقدم؛ archived بازنگردد.
## اثر API و داده
CRUD/evaluate/publish/rollback/kill/snapshot/exposure API و version immutable.
## امنیت و حریم خصوصی
مجوز production، signature، context binding، data minimization.
## قابلیت اطمینان و مشاهده‌پذیری
latency، fallback، snapshot age، distribution و propagation؛ local evaluation.
## حالت‌های شکست
outage با last-good؛ snapshot خراب fallback؛ rule غلط publish نشود.
## آزمون‌ها
rule golden، bucketing، cycle، isolation، signature، propagation و SDK parity.
## معیار پذیرش قابل‌اندازه‌گیری
- **V30-AC-01** p99 local ≤5ms.
- **V30-AC-02** kill برای 99.9% ≤30s.
- **V30-AC-03** همه SDKها conformance یکسان.
- **V30-AC-04** هر flag فعال owner/expiry داشته باشد.

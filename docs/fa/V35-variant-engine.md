---
id: V35
title: موتور گونه
language: fa
status: specification
version: 1.0
counterpart: "../en/V35-variant-engine.md"
direction: rtl
---
# موتور گونه
## دامنه و خارج از دامنه
variant، option، combination، SKU و lifecycle؛ stock/price/order خارج است.
## بازیگران
ویرایشگر، product، inventory، pricing، storefront و ممیز.
## مدل دامنه و چرخه‌عمر
`Variant/OptionAxis/OptionValue/CombinationKey/SKU`؛ `draft → active → suspended → retired`.
## نیازمندی‌های کارکردی
- **V35-FR-01** ID ثابت و SKU normalized یکتا.
- **V35-FR-02** axis/value typed، ordered و localized.
- **V35-FR-03** combination تکراری رد شود.
- **V35-FR-04** generation count/conflict/removal را preview کند.
- **V35-FR-05** activation نیازمند SKU/options/parent/readiness معتبر.
- **V35-FR-06** external ID format/scope/uniqueness/date کنترل شود.
- **V35-FR-07** retire فروش جدید را ببندد و history نگه دارد.
- **V35-FR-08** event versioned برای inventory/pricing/search.
## قواعد کسب‌وکار
یک variant برای هر combination؛ SKU یکتا؛ retired بازنگردد؛ parent معتبر.
## اثر API و داده
CRUD/generate/options/publish/identifier/retire/resolve API.
## امنیت و حریم خصوصی
مجوز کاتالوگ، import validation، audit و redaction.
## قابلیت اطمینان و مشاهده‌پذیری
conflict، generation، projection lag و orphan؛ reconciliation.
## حالت‌های شکست
SKU race conflict؛ batch بزرگ job؛ outage readiness؛ retirement مقدم.
## آزمون‌ها
combination، SKU race، bulk، gates، lifecycle و replay.
## معیار پذیرش قابل‌اندازه‌گیری
- **V35-AC-01** duplicate فعال صفر.
- **V35-AC-02** 99% propagation ≤60s.
- **V35-AC-03** preview/apply count برابر.
- **V35-AC-04** retire rejection ≤60s.

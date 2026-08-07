---
id: V72
title: "موتور KPI"
locale: fa
direction: rtl
status: baseline
owner: Data Governance
version: 1.0.0
counterpart: "../en/V72-kpi-engine.md"
---
# V72 — موتور KPI
## هدف
تعریف، محاسبه، version و certify یکپارچه KPIهای سازمانی.
## محدوده / اهداف خارج از محدوده
شامل metric contract، dimension، target، lineage، computation و certification است؛ تعریف دلخواه spreadsheet خارج است.
## نقش‌ها
Metric Owner تعریف؛ Steward validate؛ Engineer implement؛ Analyst consume؛ Approver certify و Auditor lineage را بررسی می‌کند.
## چرخه عمر
`proposed → implemented → validated → certified → active → deprecated → retired`؛ version نتیجه تاریخی را mutate نمی‌کند.
## نیازمندی‌ها
- **ANL-72-FR-001:** هر KPI باید owner، definition، grain، window/time zone و guardrail ضد دست‌کاری داشته باشد.
- **ANL-72-FR-002:** formula باید versioned، typed، dependency-checked و در cutoff داده reproducible باشد.
- **ANL-72-FR-003:** dimension باید key، رفتار slowly-changing، null policy و aggregation مجاز را تعریف کند.
- **ANL-72-FR-004:** backfill باید resumable، bounded و restatement را از late data جدا کند.
- **ANL-72-FR-005:** certification باید reconciliation با golden data و tolerance مستند بخواهد.
- **ANL-72-FR-006:** consumer پیش از retirement باید notice deprecation و mapping migration بگیرد.
## قواعد کسب‌وکار و داده
- **ANL-72-BR-001:** ratio از numerator/denominator aggregate می‌شود، نه average ratio، مگر contract خلاف آن را اثبات کند.
- مثال `qualified_conversion_rate`: مالک Growth؛ qualified order/session eligible و consented؛ grain session؛ rolling 7 days با TZ کسب‌وکار؛ guardrail حذف bot/test و countermetric کیفیت cancellation.
## APIها
`/api/v1/analytics/metrics`، `/versions`، `/compute`، `/lineage`، `/certifications`؛ response شامل unit، cutoff، quality state و contract hash.
## امنیت و حریم خصوصی
least privilege، code review و audit immutable certification الزامی است. dimension PII نیازمند purpose و masking است. consent بر behavioral input حاکم و deletion/revocation/retention در recomputation لحاظ شود.
## مشاهده‌پذیری
compute lag، data quality، شکست lineage، adoption نسخه، reconciliation error، هزینه backfill و breach guardrail پایش شود.
## حالت‌های شکست
dependency cycle publish را رد؛ late data provisional؛ outage source آخرین certified؛ تقسیم صفر null تعریف‌شده؛ failure backfill resume.
## تست‌ها
formula/property، golden dataset، lineage، SCD، late-data/backfill، access/privacy و compatibility.
## پذیرش قابل‌اندازه‌گیری
- **ANL-72-AC-001:** ۱۰۰٪ KPIهای active دارای پنج فیلد contract و lineage باشند.
- **ANL-72-AC-002:** golden reconciliation در tolerance تأییدشده هر KPI بماند.
- **ANL-72-AC-003:** نسخه تاریخی از cutoff/input pin‌شده همان نتیجه را reproduce کند.

---
id: V80
title: "یکپارچه‌سازی BI"
locale: fa
direction: rtl
status: baseline
owner: Data Platform
version: 1.0.0
counterpart: "../en/V80-bi-integration.md"
---
# V80 — یکپارچه‌سازی BI
## هدف
ارائه semantic data حاکمیت‌شده به ابزار BI approved با contract پایدار و امن.
## محدوده / اهداف خارج از محدوده
شامل semantic model، اتصال read-only، SSO، RLS، refresh، lineage و change management است؛ query مستقیم OLTP production و extract unmanaged دسکتاپ خارج است.
## نقش‌ها
BI Consumer explore؛ Modeler build؛ Metric Owner certify؛ Data Steward govern؛ Platform Admin connect و Security Auditor review می‌کند.
## چرخه عمر
model برابر `draft → validated → certified → published → deprecated → retired`؛ connection برابر `requested → approved → active → suspended → revoked`.
## نیازمندی‌ها
- **ANL-80-FR-001:** هر metric exposed باید owner، definition، grain، window/time zone و guardrail ضد دست‌کاری اعلام کند.
- **ANL-80-FR-002:** access BI باید mart/semantic API حاکمیت‌شده read-only باشد، نه credential تولید OLTP.
- **ANL-80-FR-003:** identity/group claim در SSO باید به RLS و object permission سمت سرور map شود.
- **ANL-80-FR-004:** semantic model باید measure، dimension، join، unit و compatibility policy را version کند.
- **ANL-80-FR-005:** refresh باید cutoff/freshness را publish، idempotent retry و در failure آخرین model certified را حفظ کند.
- **ANL-80-FR-006:** breaking change باید impact analysis، notice، migration window و usage-based retirement check داشته باشد.
## قواعد کسب‌وکار و داده
- **ANL-80-BR-001:** `certified_net_sales`: مالک Finance؛ فروش captured منهای adjustment certified؛ grain order line؛ accounting period در TZ کسب‌وکار؛ guardrail reconciliation ledger و countermetric refund/margin.
- join باید cardinality اعلام و fan-out را منع کند؛ unknown/null/suppressed جدا و retention extract محدود است.
## APIها
`/api/v1/bi/models`، `/metrics`، `/lineage`، `/freshness`، `/usage`؛ integration با SQL/ODBC/JDBC یا semantic endpoint حاکمیت‌شده، credential کوتاه‌عمر و query limit.
## امنیت و حریم خصوصی
SSO/MFA، RLS، least privilege، network control، rotation credential، query audit و egress limit الزامی است. column PII بر purpose deny/mask شود. consent analytics بر behavioral data eligible حاکم؛ deletion/revocation/retention به mart/extract منتشر و exception قانونی مستند شود.
## مشاهده‌پذیری
refresh/query latency، failure، RLS denial، extract age، lineage break، anomaly fan-out، usage و expiry credential پایش شود.
## حالت‌های شکست
outage warehouse آخرین certified labeled؛ failure SSO/RLS deny؛ schema break refresh را quarantine؛ runaway query cancel؛ failure propagation حذف alert.
## تست‌ها
reconciliation metric، join cardinality، SSO/RLS، compatibility contract، refresh recovery، load/limit، masking PII و consent/deletion.
## پذیرش قابل‌اندازه‌گیری
- **ANL-80-AC-001:** ۱۰۰٪ metricهای BI published contract پنج‌فیلدی کامل و lineage دارند.
- **ANL-80-AC-002:** leakage cross-role/tenant در automated test صفر بار موفق شود.
- **ANL-80-AC-003:** breach freshness حداکثر در یک interval refresh alert و stale status برای consumer visible شود.

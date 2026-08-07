---
id: V74
title: "تحلیل فروش"
locale: fa
direction: rtl
status: baseline
owner: Sales Operations
version: 1.0.0
counterpart: "../en/V74-sales-analytics.md"
---
# V74 — تحلیل فروش
## هدف
اندازه‌گیری عملکرد فروش با definition منطبق بر ledger و زمان صحیح.
## محدوده / اهداف خارج از محدوده
شامل order، revenue، discount، tax، refund، channel، product و forecast است؛ حسابداری قانونی و surveillance فروشنده خارج است.
## نقش‌ها
Sales Leader مصرف؛ Finance Owner certify؛ Analyst explore؛ Steward dimension؛ Engineer pipeline و Auditor reconcile می‌کند.
## چرخه عمر
`raw → validated → reconciled → certified → restated`؛ forecast برابر `draft → approved → superseded`.
## نیازمندی‌ها
- **ANL-74-FR-001:** هر metric باید owner، definition، grain، window/time zone و guardrail ضد دست‌کاری اعلام کند.
- **ANL-74-FR-002:** revenue باید ordered، authorized، captured، recognized، refunded و net را جدا کند.
- **ANL-74-FR-003:** dimensionهای order/product/channel باید attribute معتبر در event-time و تاریخچه را حفظ کنند.
- **ANL-74-FR-004:** refund/cancellation باید طبق accounting policy certified دوره را restate یا offset کند.
- **ANL-74-FR-005:** conversion ارز باید source rate، timestamp، base currency و rounding rule را pin کند.
- **ANL-74-FR-006:** forecast باید model/version، horizon، interval و backtest accuracy نشان دهد.
## قواعد کسب‌وکار و داده
- **ANL-74-BR-001:** `net_captured_sales`: مالک Finance؛ مبلغ item captured منهای discount/refund و tax/shipping طبق policy؛ grain order line؛ روز حسابداری UTC؛ guardrail reconciliation ledger و countermetric refund/margin.
- order تست/fraud flag می‌شود و بی‌صدا حذف نمی‌شود؛ event دیررس event/processing timestamp دارد.
## APIها
`/api/v1/analytics/sales/metrics`، `/series`، `/breakdowns`، `/reconciliation`، `/forecasts`؛ response شامل contract/version/cutoff/currency/quality.
## امنیت و حریم خصوصی
RLS بر organization/channel، least privilege و export audit الزامی است. PII مشتری برای view استاندارد لازم نیست و drill-down mask می‌شود. analytics رفتاری تابع consent؛ deletion/retention بدون تخریب رکورد مالی لازم منتشر شود.
## مشاهده‌پذیری
source lag، reconciliation variance، نرخ late/refund، dimension unknown، forecast drift و query latency پایش شود.
## حالت‌های شکست
variance ledger داده را uncertified؛ FX مفقود total تبدیل‌شده را block؛ refund دیررس restatement کنترل‌شده؛ outage source cutoff stale؛ cohort کوچک suppressed.
## تست‌ها
golden ledger، lifecycle/property، FX/rounding، temporal dimension، late data، RLS/privacy و forecast backtest.
## پذیرش قابل‌اندازه‌گیری
- **ANL-74-AC-001:** فروش روزانه certified در tolerance تأییدشده با source ledger reconcile شود.
- **ANL-74-AC-002:** ۱۰۰٪ metricهای فروش exposed contract پنج‌فیلدی کامل دارند.
- **ANL-74-AC-003:** freshness برای view نزدیک real-time در p95 کمتر از ۱۵ دقیقه باشد.

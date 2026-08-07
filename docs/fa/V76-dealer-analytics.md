---
id: V76
title: "تحلیل همکاران"
locale: fa
direction: rtl
status: baseline
owner: Dealer Operations
version: 1.0.0
counterpart: "../en/V76-dealer-analytics.md"
---
# V76 — تحلیل همکاران
## هدف
اندازه‌گیری عادلانه activation، فروش و خدمت B2B همکار در territory مجاز.
## محدوده / اهداف خارج از محدوده
شامل onboarding، activity، pipeline، order، service و benchmark منطقه است؛ scoring تنبیهی opaque و افشای cross-dealer خارج است.
## نقش‌ها
Dealer داده خود؛ Regional Manager scope؛ Metric Owner certify؛ Analyst مدل؛ Steward حاکمیت و Auditor fairness را بازبینی می‌کند.
## چرخه عمر
داده `ingested → validated → scoped → certified → retained`؛ benchmark برابر `draft → fairness_review → published → retired`.
## نیازمندی‌ها
- **ANL-76-FR-001:** metric باید owner، definition، grain dealer/event، window/time zone و guardrail ضد دست‌کاری اعلام کند.
- **ANL-76-FR-002:** tenant و territory scope باید پیش از aggregation/cache enforce شود.
- **ANL-76-FR-003:** benchmark باید minimum cohort size را رعایت و inclusion/normalization را اعلام کند.
- **ANL-76-FR-004:** activation همکار باید milestone مستند باشد، نه صرف login count.
- **ANL-76-FR-005:** ranking باید confidence/coverage نشان دهد و بدون human review مبنای adverse action نباشد.
- **ANL-76-FR-006:** correction تاریخ territory/dealer باید temporally effective و audited باشد.
## قواعد کسب‌وکار و داده
- **ANL-76-BR-001:** `dealer_activation_rate`: مالک Dealer Ops؛ همکار approved با profile، training و اولین quote/order qualified؛ grain dealer؛ cohort ۳۰ روز؛ guardrail حذف staff/test و پایش cancellation/support burden.
- نتیجه cross-dealer aggregate/suppress؛ attribution سفارش بر territory در event-time است.
## APIها
`/api/v1/analytics/dealers/summary`، `/benchmarks`، `/pipeline`، `/quality`؛ scope claim سمت سرور و export async/audited.
## امنیت و حریم خصوصی
RLS سخت tenant، least privilege، step-up export و audit الزامی است. PII تماس mask و purpose-limited است. analytics رفتاری تابع consent؛ retention، revocation/deletion و رکورد قراردادی/قانونی جدا شود.
## مشاهده‌پذیری
scope denial، cohort suppression، attribution unknown، source lag، benchmark drift و fairness alert پایش شود.
## حالت‌های شکست
scope مبهم deny؛ cohort کوچک suppress؛ correction territory restatement؛ outage source stale؛ quality failure benchmark را block.
## تست‌ها
tenant isolation، temporal attribution، golden metric، suppression، fairness، consent/deletion و export.
## پذیرش قابل‌اندازه‌گیری
- **ANL-76-AC-001:** ۱۰۰٪ metricهای active همکار contract پنج‌فیلدی کامل دارند.
- **ANL-76-AC-002:** access cross-tenant در suite authorization صفر بار موفق شود.
- **ANL-76-AC-003:** cell benchmark زیر threshold policy همیشه suppress شود.

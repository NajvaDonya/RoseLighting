---
id: V78
title: "تحلیل بازاریابی"
locale: fa
direction: rtl
status: baseline
owner: Marketing Operations
version: 1.0.0
counterpart: "../en/V78-marketing-analytics.md"
---
# V78 — تحلیل بازاریابی
## هدف
اندازه‌گیری reach، acquisition و incrementality کمپین با محدودیت consent/attribution.
## محدوده / اهداف خارج از محدوده
شامل taxonomy کمپین، spend، session، lead، conversion، experiment و attribution است؛ fingerprinting، dark pattern و ادعای causal از attribution observational خارج است.
## نقش‌ها
Marketer tag؛ Channel Owner spend؛ Analyst evaluate؛ Metric Owner certify؛ Privacy Owner approve و Finance reconcile می‌کند.
## چرخه عمر
campaign برابر `planned → active → ended → reconciled`؛ data برابر `collected → consent-filtered → attributed → certified → expired`.
## نیازمندی‌ها
- **ANL-78-FR-001:** metric باید owner، definition، grain touchpoint/entity، window/time zone و guardrail ضد دست‌کاری اعلام کند.
- **ANL-78-FR-002:** campaign باید ID immutable validated و taxonomy حاکمیت‌شده source/medium داشته باشد.
- **ANL-78-FR-003:** attribution باید model، lookback window، touch eligible و سهم unattributed را نشان دهد.
- **ANL-78-FR-004:** ادعای incrementality باید evidence randomized یا quasi-experimental approved همراه uncertainty داشته باشد.
- **ANL-78-FR-005:** spend/revenue باید currency، tax، credit و provider cutoff را reconcile کند.
- **ANL-78-FR-006:** destination activation باید consent، purpose، expiry و suppression list را enforce کند.
## قواعد کسب‌وکار و داده
- **ANL-78-BR-001:** `incremental_conversion_rate`: مالک Growth Science؛ conversion qualified treatment منهای control؛ grain visitor eligible؛ window experiment با maturation؛ guardrail SRM/bot و countermetric margin/unsubscribe.
- Direct/unknown صریح؛ last-click توصیفی نه causal؛ conversion دیررس تابع window pin‌شده.
## APIها
`/api/v1/analytics/marketing/campaigns`، `/attribution`، `/experiments`، `/spend`، `/activation`؛ response شامل model/window/cutoff/quality.
## امنیت و حریم خصوصی
consent management، cookie/event/activation را gate و Global Privacy Control را در محل لازم رعایت کند. PII pseudonymize/minimize و هرگز در campaign URL نیست و تابع access/deletion/retention است. credential مقصد و export محدود/audited است.
## مشاهده‌پذیری
consent rate، tag loss، سهم unattributed، spend variance، SRM، reject activation و propagation حذف پایش شود.
## حالت‌های شکست
consent unknown برای tracking اختیاری fail-closed؛ lag provider provisional؛ taxonomy error event را quarantine؛ SRM experiment را invalidate؛ outage مقصد retry امن.
## تست‌ها
taxonomy tag، golden attribution، experiment/SRM، reconciliation spend/FX، consent/GPC، suppression، deletion و tenant access.
## پذیرش قابل‌اندازه‌گیری
- **ANL-78-AC-001:** ۱۰۰٪ metricهای active marketing contract پنج‌فیلدی کامل دارند.
- **ANL-78-AC-002:** در journey خودکار هیچ event/activation اختیاری بدون consent لازم رخ ندهد.
- **ANL-78-AC-003:** spend در tolerance approved با statement provider reconcile شود.

---
id: V73
title: "گزارش‌ها"
locale: fa
direction: rtl
status: baseline
owner: Reporting Platform
version: 1.0.0
counterpart: "../en/V73-reports.md"
---
# V73 — گزارش‌ها
## هدف
تولید گزارش عملیاتی و قانونی کنترل‌شده و تکرارپذیر.
## محدوده / اهداف خارج از محدوده
شامل template، parameter، schedule، snapshot، distribution و retention است؛ اجرای query بدون محدودیت خارج است.
## نقش‌ها
Viewer اجرا؛ Designer ساخت؛ Metric Owner certify؛ Approver گزارش حساس؛ Recipient دریافت و Admin schedule می‌کند.
## چرخه عمر
template برابر `draft → certified → active → deprecated`؛ run برابر `queued → running → completed|failed → expired`.
## نیازمندی‌ها
- **ANL-73-FR-001:** measure گزارش باید contract دارای owner، definition، grain، window و guardrail ضد دست‌کاری داشته باشد.
- **ANL-73-FR-002:** run باید template، parameter، data cutoff، locale و authorization context را pin کند.
- **ANL-73-FR-003:** گزارش بزرگ باید async با progress، cancellation و resource محدود اجرا شود.
- **ANL-73-FR-004:** distribution باید هنگام delivery گیرنده را verify و access منقضی‌شونده بدهد.
- **ANL-73-FR-005:** suppression، rounding، currency و time-zone باید در output صریح باشد.
- **ANL-73-FR-006:** retry زمان‌بندی باید idempotent و بدون delivery تکراری باشد.
## قواعد کسب‌وکار و داده
- **ANL-73-BR-001:** snapshot تاریخی immutable است؛ regeneration یک run جدید است.
- مثال `net_sales`: مالک Finance؛ فروش captured منهای refund/discount و tax طبق policy؛ grain order line؛ ماه حسابداری؛ guardrail reconciliation با ledger و countermetric نرخ return.
## APIها
`/api/v1/reports/templates`، `/runs`، `/schedules`، `/artifacts`؛ create-run پاسخ `202` و download reference امضاشده کوتاه‌عمر.
## امنیت و حریم خصوصی
RBAC/RLS، step-up schedule حساس، encryption و audit الزامی است. PII بر پایه purpose/recipient mask شود. analytics فردی تابع consent؛ retention، legal hold، revocation/deletion و export log اعمال شود.
## مشاهده‌پذیری
latency queue/run، failure، resource، delivery، duplicate suppression، freshness و download access پایش شود.
## حالت‌های شکست
outage warehouse طبق policy fail یا snapshot labeled؛ recipient revoked مانع delivery؛ timeout cancel امن؛ failure artifact retry؛ contract stale certification را block.
## تست‌ها
golden output، parameter/RLS، scheduling/idempotency، locale/RTL، cancellation run بزرگ، delivery، privacy و retention.
## پذیرش قابل‌اندازه‌گیری
- **ANL-73-AC-001:** ۱۰۰٪ metricهای گزارش certified دارای contract پنج‌فیلدی کامل‌اند.
- **ANL-73-AC-002:** گزارش استاندارد روی dataset مرجع در p95 حداکثر ۶۰ ثانیه کامل شود.
- **ANL-73-AC-003:** replay هیچ delivery تکراری نداشته و checksum خروجی pin‌شده برابر باشد.

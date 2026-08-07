---
id: V71
title: "داشبورد"
locale: fa
direction: rtl
status: baseline
owner: Analytics Experience
version: 1.0.0
counterpart: "../en/V71-dashboard.md"
---
# V71 — داشبورد
## هدف
ارائه view عملیاتی و مدیریتی قابل اعتماد و role-aware از metricهای حاکمیت‌شده.
## محدوده / اهداف خارج از محدوده
شامل widget، filter، freshness، drill-down، sharing و alert است؛ SQL آزاد و جایگزینی source system خارج است.
## نقش‌ها
Viewer مشاهده؛ Analyst تنظیم؛ Metric Owner certify؛ Data Steward حاکمیت؛ Admin دسترسی و System refresh می‌کند.
## چرخه عمر
`draft → reviewed → certified → published → stale|deprecated → archived`؛ snapshot immutable است.
## نیازمندی‌ها
- **ANL-71-FR-001:** هر widget باید به metric contract نسخه‌دار ارجاع و freshness/window را نمایش دهد.
- **ANL-71-FR-002:** filter و drill-down باید grain metric و row-level authorization را حفظ کند.
- **ANL-71-FR-003:** dashboard باید zero، null، suppressed و unavailable را متمایز کند.
- **ANL-71-FR-004:** sharing/export باید permission گیرنده را دوباره ارزیابی و audit ثبت کند.
- **ANL-71-FR-005:** job refresh باید idempotent و هنگام شکست آخرین snapshot certified را حفظ کند.
- **ANL-71-FR-006:** alert باید threshold، evaluation window، cooldown، owner و recovery state داشته باشد.
## قواعد کسب‌وکار و داده
- **ANL-71-BR-001:** metric contract نیازمند owner، definition دقیق، grain رویداد/موجودیت، window/time zone و guardrail ضد دست‌کاری است؛ metric uncertified برچسب می‌خورد.
- مثال `orders_completed`: مالک Sales Ops؛ سفارش paid غیرcancelled؛ grain سفارش؛ روز trailing بر UTC؛ guardrail حذف test/self-order و پایش refund rate.
## APIها
`GET /api/v1/analytics/dashboards/{id}`، `/snapshots`، `/drilldowns`؛ endpoint admin برای widget/certify/publish؛ response شامل contract version، as-of و suppression reason.
## امنیت و حریم خصوصی
RBAC/RLS، isolation tenant، share link امضاشده، step-up export و audit الزامی است. PII mask/minimize شود. consent، event فردی را محدود و revocation/deletion به store واجد شرایط منتشر می‌شود؛ aggregate ضروری lawful basis و threshold مستند دارد.
## مشاهده‌پذیری
freshness lag، query p95، cache hit، contract drift، suppression، alert delivery و denial مجوز پایش شود.
## حالت‌های شکست
outage warehouse آخرین snapshot را stale؛ mismatch metric certification را block؛ drill-down غیرمجاز `403`؛ failure widget isolate؛ timezone مبهم رد می‌شود.
## تست‌ها
golden metric، RLS/RBAC، filter/grain، stale fallback، accessibility/RTL، alert، consent/deletion و load.
## پذیرش قابل‌اندازه‌گیری
- **ANL-71-AC-001:** ۱۰۰٪ widgetهای published به metric contract certified پنج‌فیلدی متصل‌اند.
- **ANL-71-AC-002:** dashboard مرجع در p95 حداکثر ۲ ثانیه load شود.
- **ANL-71-AC-003:** breach freshness حداکثر در یک interval refresh visible و alert شود.

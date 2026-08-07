---
id: V17
title: "قابلیت اطمینان و مشاهده‌پذیری"
locale: fa
direction: rtl
status: baseline
owner: SRE
version: 1.0.0
counterpart: "../en/V17-reliability-and-observability.md"
---
# V17 — قابلیت اطمینان و مشاهده‌پذیری
## هدف/محدوده/نقش
SLI/SLO journey، telemetry، alert، capacity، incident و recovery. SRE تسهیل، owner سیگنال/runbook و incident commander هماهنگ می‌کند.
## نیازمندی/قواعد
- **QLT-17-FR-001:** browse، search، cart، checkout، admin و AI submission باید availability، correctness، p50/p95/p99، workload، window و owner جدا داشته باشند.
- **QLT-17-FR-002:** مسیر HTTP/DB/queue/provider باید trace/correlation و RED+saturation منتشر کند.
- **QLT-17-BR-001:** alert بر multi-window error-budget burn و runbook عملی است؛ ادعای عمومی «API <200ms» ممنوع است.
## داده/API/امنیت/مشاهده‌پذیری
schema telemetry نسخه‌دار، sampling آگاهانه، retention policy و بدون secret/PII. AI queue/run جدا؛ queue age/attempt/dead-letter دارد.
## شکست/اعتبارسنجی
خرابی telemetry تجارت را نمی‌شکند؛ cardinality محدود؛ timeout/circuit/retry bounded؛ incident timeline/evidence حفظ می‌کند. load، failover، replay، alert، dashboard و game day فصلی.
## پذیرش
- **QLT-17-AC-001:** هر journey production، SLO/dashboard/alert/runbook اندازه‌گیری‌شده و هر alert owner دارد.
- **QLT-17-AC-002:** incident synthetic ظرف ۵ دقیقه page و ظرف ۱۵ دقیقه mitigation مستند ایجاد کند.
## وابستگی/ردیابی
همه اسناد runtime، به‌ویژه V02، V10–V11، V16، V18 و V20. FR-001→SLO registry؛ FR-002→trace.

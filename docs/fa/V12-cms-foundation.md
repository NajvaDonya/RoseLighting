---
id: V12
title: "مبانی مدیریت محتوا"
locale: fa
direction: rtl
status: baseline
owner: Content
version: 1.0.0
counterpart: "../en/V12-cms-foundation.md"
---
# V12 — مبانی مدیریت محتوا
## هدف/محدوده/نقش
مالک صفحه محلی، blog، landing، banner، FAQ، media reference، workflow، preview، schedule و revision؛ fact محصول در Catalog است. نویسنده draft، reviewer approve، publisher schedule و بازدیدکننده مصرف می‌کند.
## نیازمندی/قواعد
- **DOM-12-FR-001:** content باید lifecycle draft/review/approved/scheduled/published/archived و revision تغییرناپذیر داشته باشد.
- **DOM-12-FR-002:** preview باید authenticated، non-indexable، expiring و revision-specific باشد.
- **DOM-12-BR-001:** publish به locale، owner، canonical metadata، فیلد accessibility و content sanitize نیاز دارد.
## داده/API/امنیت/مشاهده‌پذیری
block ساختاری و media ID؛ upload quarantine/scan. optimistic edit و cache invalidation. latency انتشار، broken reference، sanitizer، cache lag و job age پایش می‌شود.
## شکست/اعتبارسنجی
edit concurrent→409؛ schedule fail pending/alert؛ media ناقص مانع publish؛ HTML بد sanitize/reject. workflow، permission، XSS، restore، replay و SEO test.
## پذیرش
- **DOM-12-AC-001:** ۱۰۰٪ محتوای منتشرشده revision تأییدشده، metadata لازم و audit دارد.
- **DOM-12-AC-002:** scheduler replay یک‌بار publish و cache ظرف ۶۰ ثانیه تازه شود.
## وابستگی/ردیابی
V06–V09، V15، V19. FR-001→workflow؛ FR-002→preview security.

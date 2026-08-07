---
id: V09
title: "مبانی کاتالوگ"
locale: fa
direction: rtl
status: baseline
owner: Catalog
version: 1.0.0
counterpart: "../en/V09-catalog-foundation.md"
---
# V09 — مبانی کاتالوگ
## هدف/محدوده/نقش
مالک category، family، product، variant، attribute، media و publication؛ قیمت/موجودی/سفارش خارجی‌اند. merchandiser ویرایش، مشتری مشاهده و integration با contract sync می‌کند.
## نیازمندی/قواعد
- **DOM-09-FR-001:** انتشار باید category فعال و بدون cycle، slug/SKU یکتا، variant قابل‌فروش، attribute لازم، media و offer معتبر را بررسی کند.
- **DOM-09-FR-002:** تغییر باید event نسخه‌دار و lifecycle draft/review/published/archived داشته باشد.
- **DOM-09-BR-001:** product هویت merchandising، variant کالای قابل‌فروش و family گروه هماهنگ است.
## داده/API/امنیت/مشاهده‌پذیری
constraint یکتایی/cycle؛ API filter/cursor پایدار. write scopeدار و content/media sanitize است. rejection، projection lag، zero-result و percentile API پایش می‌شود.
## شکست/اعتبارسنجی
hierarchy نامعتبر atomic رد؛ projection قدیمی آخرین نسخه معتبر؛ import خطادار row را جدا می‌کند. constraint/lifecycle/replay/event/rebuild تست می‌شود.
## پذیرش
- **DOM-09-AC-001:** ۱۰۰٪ ترکیب نامعتبر در invariant test تولیدی رد شود.
- **DOM-09-AC-002:** import ده‌هزار ردیفی بدون duplicate resume و همه rowها را حساب کند.
## وابستگی/ردیابی
V03–V05، V11–V12، V19. FR-001→publication؛ FR-002→event/rebuild.

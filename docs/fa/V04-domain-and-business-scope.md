---
id: V04
title: "دامنه و محدوده کسب‌وکار"
locale: fa
direction: rtl
status: baseline
owner: Domain Architecture
version: 1.0.0
counterpart: "../en/V04-domain-and-business-scope.md"
---
# V04 — دامنه و محدوده کسب‌وکار

## هدف و نتیجه
واژگان، bounded context، مالکیت و handoff را تعیین می‌کند تا policy تکراری نشود.

## محدوده و نقش‌ها
**در محدوده:** Identity، Catalog، Pricing، Inventory، Commerce، Ordering، Fulfilment، Content، Media، AI، Analytics و Platform. **خارج:** طراحی جزئی endpoint/UI/schema. مشتری/همکار intent می‌سازد؛ اپراتور policy را اجرا می‌کند؛ context تصمیم را مالک است؛ provider اثر واگذارشده را اجرا می‌کند.

## نیازمندی و قواعد
- **PRD-04-FR-001:** هر use case باید یک context مالک و input/output/event/scope منتشرشده داشته باشد.
- **PRD-04-FR-002:** context باید aggregate خارجی را با ID یا projection منتشرشده ارجاع دهد.
- **PRD-04-BR-001:** Pricing offer را تعیین و Ordering snapshot می‌کند؛ تغییر بعدی سفارش را بازنویسی نمی‌کند.
- **PRD-04-BR-002:** Inventory مالک availability، Ordering مالک purchase state و Fulfilment مالک shipment state است.

## داده/API/امنیت/مشاهده‌پذیری
contract دارای ID پایدار و event نسخه‌دار است؛ PII فقط با purpose اعلام‌شده عبور می‌کند. API پیش‌فرض deny است. موفقیت command، invariant ردشده، event lag و latency وابستگی پایش می‌شود.

## شکست
projection ناقص/قدیمی موجب رد امن یا query مرجع می‌شود؛ event ناسازگار quarantine می‌شود؛ اختلاف مالکیت تا تصمیم، پیاده‌سازی را متوقف می‌کند؛ اثر ناقص provider با compensation/reconciliation حل می‌شود.

## اعتبارسنجی
context map، dependency/event contract/authorization test و workshop سناریو checkout/refund/publication.

## معیار پذیرش
- **PRD-04-AC-001:** ۱۰۰٪ use caseهای baseline یک owner و contract ردیابی‌شده دارند.
- **PRD-04-AC-002:** بررسی static/runtime هیچ خواندن مستقیم جدول بین context نشان ندهد.
- **PRD-04-AC-003:** review سناریوی حیاتی conflict حل‌نشده مالکیت/invariant نداشته باشد.

## وابستگی/ردیابی
وابسته به V01–V03 و ورودی V05–V14 است. FR-001→use-case registry؛ FR-002→dependency test؛ BRها→سناریوی order/inventory.

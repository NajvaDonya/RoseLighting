---
id: V01
title: "سند نیازمندی‌های محصول"
locale: fa
direction: rtl
status: baseline
owner: Product
version: 1.0.0
counterpart: "../en/V01-product-requirements-document.md"
---

# V01 — سند نیازمندی‌های محصول

## هدف و نتایج
مرز انتشار و ارزش قابل‌اندازه‌گیری RCP را تعریف می‌کند. نتایج شامل conversion واجد شرایط، تکمیل checkout، خرید مجدد، فعال‌سازی همکار و conversion کمک‌گرفته از AI است؛ هر شاخص باید owner، event dictionary، مخرج، attribution window و guardrail ضد دست‌کاری داشته باشد.

## محدوده
**در محدوده:** وب‌سایت، پنل مدیریت، هویت، کاتالوگ، سبد، سفارش، هماهنگی پرداخت، موجودی، CMS/رسانه، تحلیل، تنظیمات، اعلان و تصویرساز AI پشت feature flag.  
**خارج از محدوده:** تسویه marketplace، خرید خودکار AI، B2B تأییدنشده و منطق تجاری وابسته به provider.

## نقش‌ها
بازدیدکننده مشاهده می‌کند؛ مشتری خرید و پروژه خود را مدیریت می‌کند؛ همکار تأییدشده قیمت B2B مبتنی بر policy می‌گیرد؛ اپراتور فقط کار مجاز انجام می‌دهد؛ مدیر بدون superuser ضمنی policy را تنظیم می‌کند؛ سامانه کار async را idempotent اجرا می‌کند.

## نیازمندی‌های عملکردی
- **PRD-01-FR-001:** مشتری باید محصول قابل‌فروش را مشاهده، سبد را نگهداری، سفارش را ثبت و وضعیت پرداخت/ارسال را پیگیری کند.
- **PRD-01-FR-002:** قیمت همکار باید به حساب تأییدشده و eligibility سمت سرور وابسته باشد؛ claim عمومی نقش نباید دسترسی بدهد.
- **PRD-01-FR-003:** تصویرساز AI تا عبور از gate حریم خصوصی، کیفیت، هزینه و rollback باید پشت feature flag بماند.
- **PRD-01-FR-004:** mutation مدیریتی باید مجوز scopeدار، validation، audit و کنترل conflict داشته باشد.

## قواعد کسب‌وکار
- **PRD-01-BR-001:** ردیف سفارش در زمان ثبت، محصول، تعداد، قیمت، تخفیف، مالیات و ارز را snapshot می‌کند.
- **PRD-01-BR-002:** retry موجودی و پرداخت نباید رزرو، charge، سفارش یا اعلان تکراری بسازد.
- **PRD-01-BR-003:** policy سرور مرجع است؛ مبلغ با واحد صحیح کوچک و ISO currency صریح ذخیره می‌شود.

## داده، API، امنیت و مشاهده‌پذیری
PostgreSQL مالک state پایدار و outbox محرک provider و analytics است. `/api/v1` بر OpenAPI، `application/problem+json`، idempotency key و cursor پایدار متکی است. PII کمینه، طبقه‌بندی و purpose-based نگهداری می‌شود و وارد log/URL نمی‌گردد. dashboard برای browse، search، cart، checkout، admin و AI، p50/p95/p99، خطا، throughput و saturation را به تفکیک locale/release نشان می‌دهد.

## حالت‌های شکست
موجودی قدیمی conflict و راهنمای repricing می‌دهد؛ پرداخت مبهم وارد reconciliation می‌شود نه retry کور؛ خرابی provider کار محدود را صف می‌کند یا امن degrade می‌شود؛ شکست AI تصویر اصلی و امکان retry/delete را حفظ می‌کند؛ رد مجوز وجود منبع را افشا نمی‌کند.

## اعتبارسنجی
unit policy، concurrency با دیتابیس واقعی، contractهای OpenAPI/provider، replay پرداخت، Playwright فارسی RTL، accessibility، load test با dataset/concurrency نام‌دار و تمرین حذف داده.

## معیارهای پذیرش قابل‌اندازه‌گیری
- **PRD-01-AC-001:** در workload انتشار، p95 API مرور ≤۴۰۰ms و p99 ≤۹۰۰ms؛ p95 فرمان checkout ≤۱.۵s و p99 ≤۳s، بدون زمان challenge خارجی، در بازه ۳۰روزه.
- **PRD-01-AC-002:** ۱۰۰٪ endpointهای privileged تست مجوز مثبت/منفی دارند و ۱۰٬۰۰۰ replay هیچ اثر تجاری تکراری نمی‌سازد.
- **PRD-01-AC-003:** شاخص محصول با نمونه سفارش منبع حداکثر ۰.۵٪ اختلاف دارد و تعریف/owner پیش از launch تأیید شده است.
- **PRD-01-AC-004:** انتشار AI دارای ارزیابی نسخه‌دار، رضایت/retention، سقف هزینه، kill switch و بدون finding بحرانی privacy است.

## وابستگی و ردیابی
وابسته به V02–V20، policy تجاری/مالیاتی/پرداخت و notice پردازش داده است. FR-001→E2E/OpenAPI؛ FR-002→تست مجوز همکار؛ FR-003→گزارش gate AI؛ FR-004→ماتریس مجوز/audit. تغییر معماری ADR می‌خواهد و policy حل‌نشده baseline را متوقف می‌کند.

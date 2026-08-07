---
id: V05
title: "مبانی API"
locale: fa
direction: rtl
status: baseline
owner: Platform API
version: 1.0.0
counterpart: "../en/V05-api-foundation.md"
---
# V05 — مبانی API

## هدف/نتیجه
قرارداد HTTP قابل‌پیش‌بینی، امن و قابل‌تکامل برای client و integration.

## محدوده/نقش‌ها
**در:** `/api/v1`، OpenAPI، error، auth، filter، pagination، concurrency و idempotency. **خارج:** جزئیات provider. وب/mobile/admin و partner client هستند؛ controller transport را ترجمه و use case مجوز را کنترل می‌کند.

## نیازمندی/قواعد
- **PLT-05-FR-001:** OpenAPI باید هر operation، schema، security mode و error code پایدار را تعریف کند.
- **PLT-05-FR-002:** mutation قابل retry باید `Idempotency-Key` داشته باشد؛ payload متفاوت با همان key پاسخ `409` می‌دهد.
- **PLT-05-FR-003:** list متغیر باید cursor و tiebreaker یکتا داشته باشد؛ admin report محدود می‌تواند offset باشد.
- **PLT-05-BR-001:** error از `application/problem+json` و validation از path فیلد بدون secret استفاده کند.
- **PLT-05-BR-002:** breaking change نیازمند تصمیم compatibility/version و migration مصرف‌کننده است.

## داده/امنیت/مشاهده‌پذیری
DTO allow-list است؛ `ETag`/`If-Match` یا version از ویرایش محافظت می‌کند. token طبق V15 است. p50/p95/p99، error code، rate-limit، payload size و trace بدون داده حساس پایش می‌شوند.

## شکست
ورودی بد→422/no write؛ version قدیمی→409؛ هویت منقضی→401؛ منبع پنهان→404؛ quota→429؛ dependency→503 با retry امن.

## اعتبارسنجی/پذیرش
contract، مجوز منفی، fuzz، replay، pagination و compatibility.
- **PLT-05-AC-001:** lint OpenAPI و contract suite بدون operation مستندنشده عبور کند.
- **PLT-05-AC-002:** ۱۰٬۰۰۰ replay یک mutation فقط یک اثر و پاسخ قبلی سازگار دهد.
- **PLT-05-AC-003:** pagination با insert هم‌زمان duplicate نسازد و consistency مستند باشد.

## وابستگی/ردیابی
وابسته به V02–V04، V15 و V17. FR-001→spec/lint؛ FR-002→replay؛ FR-003→property test.

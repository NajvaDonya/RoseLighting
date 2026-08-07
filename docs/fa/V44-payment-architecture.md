---
version: V44
title: معماری پرداخت
locale: fa
status: implementation-ready
---
# معماری پرداخت
## دامنه / خارج از دامنه
قصد پرداخت، مجوز، capture، void، webhook، دفتر و adapter ارائه‌دهنده را تعریف می‌کند؛ ذخیره کارت و بستن حسابداری خارج است.
## بازیگران
مشتری، API پرداخت، سفارش، PSP، ریسک و مالی.
## چرخه‌عمر / ماشین حالت
`CREATED -> REQUIRES_ACTION -> AUTHORIZED -> CAPTURED`؛ خروج‌ها: `FAILED`، `CANCELLED`، `VOIDED`، `PARTIALLY_REFUNDED`، `REFUNDED`.
## الزامات
- **PAY-001** برای هر کلید idempotency پذیرنده یک intent بسازد؛ hash درخواست و پاسخ نخست را برای retry نگه دارد.
- **PAY-002** فرمان مجوز/capture/refund را با نسخه intent سری کند و مبلغ همزمان متعارض را رد کند.
- **PAY-003** امضای webhook را بررسی، شناسه رویداد ارائه‌دهنده را deduplicate و بی‌ترتیبی را تحمل کند.
- **PAY-004** دفتر پرداخت دوطرفه append-only و قابل تطبیق با تسویه ارائه‌دهنده نگه دارد.
- **PAY-005** ارائه‌دهندگان پشت adapter قابلیت‌محور با خطای نرمال و کنترل routing جدا شوند.
- **PAY-006** سفارش فقط با redirect کاربر پرداخت‌شده نشود؛ وضعیت server-side ارائه‌دهنده تایید شود.
## ناورداها
Capture <= مجوز؛ refund <= capture؛ دفتر تراز؛ پول integer minor unit/ارز؛ شکست نهایی پنهانی موفق نمی‌شود.
## اثر API / داده
`POST /payment-intents`، `POST /{id}/confirm|capture|void|refund` و webhook. intent/نسخه، تلاش، توکن، دفتر، idempotency، inbox/outbox و تطبیق ذخیره شوند.
## امنیت / حریم خصوصی
کمینه‌سازی PCI، hosted field/tokenization، رمزنگاری، چرخش secret، بازه replay webhook، حداقل دسترسی، audit و منع لاگ PAN/CVV.
## مشاهده‌پذیری
موفقیت و تاخیر مجوز/capture برحسب ارائه‌دهنده، 3DS، تکرار، lag webhook، اختلاف دفتر/تطبیق و هزینه.
## مدیریت شکست
Timeout نامعلوم تلقی و پیش از retry از ارائه‌دهنده query شود؛ circuit breaker، صف webhook، تطبیق و قرنطینه دستی اختلاف حل‌ناشدنی.
## آزمون
قرارداد adapter، فرمان تکراری/همزمان، reorder/replay webhook، timeout مبهم، property دفتر، sandbox، امنیت و failover.
## معیار پذیرش قابل اندازه‌گیری
صفر capture دوباره در ۱۰۰هزار retry/race؛ تراز ۱۰۰٪ دفتر؛ اعمال ۹۹٫۹٪ webhook زیر ۲min؛ اختلاف تطبیق زیر ۰٫۰۱٪.

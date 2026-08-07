---
version: V60
title: کیت توسعه هوش مصنوعی
locale: fa
status: implementation-ready
---
# کیت توسعه هوش مصنوعی
## دامنه / خارج از دامنه
client تایپ‌شده برای inference حاکم، streaming، tool، evaluation، telemetry و budget؛ نشاندن API اختصاصی provider در محصول خارج است.
## بازیگران
توسعه‌دهنده، سرویس محصول، SDK، gateway هوش مصنوعی، ارائه‌دهنده، امنیت، حریم خصوصی و FinOps.
## چرخه‌عمر / ماشین حالت
release: `DRAFT -> TESTED -> APPROVED -> STABLE -> DEPRECATED -> UNSUPPORTED`؛ request: `CREATED -> VALIDATED -> RUNNING -> COMPLETED | FAILED | CANCELLED | FALLBACK`.
## الزامات
- **SDK-001** context هدف/رضایت اجباری و فراخوانی فاقد مدرک رضایت لازم رد شود.
- **SDK-002** کنترل retention/training-opt-out/region ارائه و حذف/cancel در صورت پشتیبانی منتشر شود.
- **SDK-003** harness آزمون برای dataset ارزیابی نسخه‌دار، fixture، assertion ایمنی و مقایسه بازتولیدپذیر provider داشته باشد.
- **SDK-004** timeout امن، schema خروجی، مرز injection/tool، redaction، escalation انسانی و cancellation پیش‌فرض باشد.
- **SDK-005** interface provider-neutral، کشف قابلیت، conformance adapter، trace قابل export و fallback قطعی تنظیم‌شده ارائه شود.
- **SDK-006** برآورد/واقعی token/compute/cost را برگرداند و budget هر call/session، cache و سقف retry اعمال کند.
## ناورداها
secret در log serialize نمی‌شود؛ consent/policy همراه هر call؛ retry محدود و در صورت اعلام idempotent؛ type ارائه‌دهنده به API دامنه نشت نمی‌کند.
## اثر API / داده
client تایپ‌شده `generate`، `stream`، `embed`، `evaluate`، `cancel` و middleware. metadata شامل request ID، consent/retention، نسخه model/prompt/policy، usage/cost و fallback.
## امنیت / حریم خصوصی
credential provider امن، TLS، hook redaction، isolation tenant، package/SBOM امضاشده، scan dependency، tool کم‌دسترسی و audit.
## مشاهده‌پذیری
span/metricهای OpenTelemetry برای تاخیر، خطا، ایمنی، eval، fallback، provider و token/compute/cost بدون payload حساس.
## مدیریت شکست
خطای تایپ‌شده، cancellation، backoff/circuit breaker، راهنمای حالت نامعلوم، failover provider، fallback قطعی و منع downgrade ناامن پنهان.
## آزمون
unit/type، قرارداد adapter، رضایت/retention، fixture eval، injection/tool، برابری provider، fallback، retry/cancel، compatibility، load و budget.
## معیار پذیرش قابل اندازه‌گیری
metadata سیاست در ۱۰۰٪ call؛ پوشش compatibility حداقل ۹۵٪؛ fallback زیر ۲s؛ صفر نشت secret؛ خطای برآورد هزینه زیر ۱۰٪؛ CVE حیاتی صفر.

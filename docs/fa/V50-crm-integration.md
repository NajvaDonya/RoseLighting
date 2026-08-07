---
version: V50
title: یکپارچگی CRM
locale: fa
status: implementation-ready
---
# یکپارچگی CRM
## دامنه / خارج از دامنه
پروفایل رضایت‌دار، رویداد تجارت، segment و case را با CRM همگام می‌کند؛ CRM مرجع حقیقت تجارت نیست.
## بازیگران
مشتری، سرویس یکپارچگی، CRM، سرویس‌های تجارت، بازاریابی، پشتیبانی و مسئول حریم خصوصی.
## چرخه‌عمر / ماشین حالت
آیتم sync: `PENDING -> VALIDATED -> SENT -> ACKNOWLEDGED`؛ استثنا `RETRYING`، `QUARANTINED`، `DELETED`.
## الزامات
- **CRM-001** مالکیت فیلد تعریف و schema مرجع نسخه‌دار به adapter CRM نگاشت شود.
- **CRM-002** upsert با شناسه خارجی پایدار و رویداد به‌شکل idempotent deduplicate شود.
- **CRM-003** تغییر رضایت/هدف پیش از داده بازاریابی منتشر و تماس لغوشده suppress شود.
- **CRM-004** update با سیاست تعارض نسخه/زمان و audit منبع مدیریت شود.
- **CRM-005** backfill/replay زیر rate-limit بدون اجرای دوباره اقدام مشتری انجام شود.
- **CRM-006** درخواست دسترسی/حذف منتشر و تکمیل در replicaها اثبات شود.
## ناورداها
تجارت مرجع سفارش/پرداخت؛ هدف لغوشده داده تازه نمی‌گیرد؛ نگاشت هویت یکتا؛ tombstone حذف مانع احیا است.
## اثر API / داده
مصرف‌کننده outbox، webhook CRM و API replay مدیر. نگاشت، نسخه schema، cursor، تصویر رضایت، تلاش تحویل، tombstone و dead-letter ذخیره شوند.
## امنیت / حریم خصوصی
محدودیت هدف، OAuth کم‌دسترسی، secret/PII رمز‌شده، webhook امضاشده، routing منطقه‌ای، retention و audit DSR.
## مشاهده‌پذیری
lag/موفقیت sync، quota API، خطای نگاشت، تعارض، suppression رضایت، SLA حذف و عمق قرنطینه.
## مدیریت شکست
backoff نمایی، circuit breaker، dead-letter/redrive، backfill checkpoint، قرنطینه schema و تطبیق اپراتور.
## آزمون
قرارداد adapter، سازگاری schema، تکرار/بی‌ترتیبی، race رضایت، انتشار حذف، rate-limit، backfill و بازیابی بحران.
## معیار پذیرش قابل اندازه‌گیری
sync شدن ۹۹٪ رویداد زیر ۵min؛ صفر ارسال پس از لغو پردازش‌شده؛ ۹۹٫۹٪ حذف زیر ۲۴h؛ رکورد CRM تکراری زیر ۰٫۰۱٪.

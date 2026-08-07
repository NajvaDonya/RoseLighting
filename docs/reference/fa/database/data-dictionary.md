---
id: REF-DB-DICTIONARY
locale: fa
---
# واژه‌نامه داده
entity و constraint معتبر در [schema.prisma](../../../shared/schema.prisma) است. UUID opaque؛ `tenantId` برای داده tenant اجباری؛ قیمت‌ها minor unit صحیح ۶۴بیتی نامنفی؛ `currency` استاندارد ISO-4217؛ زمان UTC؛ `version` برای optimistic concurrency و `idempotencyKey` در tenant یکتا است. field جدید classification، سیاست null/default/backfill، مالک، retention و تعریف دوزبانه می‌خواهد.

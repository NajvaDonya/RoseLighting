---
id: V94
title: راهبرد مهاجرت
locale: fa
status: baseline
---
# راهبرد مهاجرت
## دامنه و موارد خارج از دامنه
migration امن schema، داده، API و platform را تعریف و mutation بررسی‌نشده production را منع می‌کند.
## الزامات
- **V94-REQ-001:** migration باید expand-migrate-contract، شناسه ثابت، مالک و برنامه rollback/forward داشته باشد.
- **V94-REQ-002:** backfill بزرگ باید resumable، idempotent، throttled، observable و checkpointed باشد.
- **V94-REQ-003:** contract مخرب تا حذف reader/writer قدیمی و پایان retention صبر کند.
- **V94-REQ-004:** preflight باید lock، زمان، ظرفیت، replication lag و validation را تخمین بزند.
## ناورداها
deploy backward-compatible؛ migration یک بار؛ history append-only؛ پیش از کار برگشت‌ناپذیر backup گرفته می‌شود.
## امنیت
role کم‌دسترسی، data handling مصوب، rehearsal masked، execution audit و script بدون secret لازم است.
## مشاهده‌پذیری
progress، rate، ETA، error، lock، lag، CPU/IO، row count، checksum و reconciliation پایش شود.
## حالت‌های خرابی
نقض threshold pause امن؛ crash از checkpoint؛ divergence مانع contract؛ خطای برگشت‌ناپذیر restore/forward-fix می‌شود.
## آزمون‌ها
داده production-scale، rerun، interruption، binary قدیم/جدید، rollback، constraint و reconciliation آزموده شود.
## معیارهای پذیرش
- **V94-AC-001:** rehearsal حیاتی در ۱۲۰٪ بودجه maintenance تمام شود.
- **V94-AC-002:** rerun backfill نتیجه کامل‌شده را تغییر ندهد.
- **V94-AC-003:** reconciliation صفر تفاوت بی‌دلیل گزارش کند.

---
id: V86
title: ذخیره‌سازی
locale: fa
status: baseline
---
# ذخیره‌سازی
## دامنه و موارد خارج از دامنه
object storage برای upload، asset تولیدی، retention و حذف را تعریف می‌کند؛ رکورد تراکنشی و bucket عمومی خارج است.
## الزامات
- **V86-REQ-001:** object باید کلید opaque و immutable داشته و metadata شامل مالک، نوع، اندازه، checksum، طبقه‌بندی و lifecycle باشد.
- **V86-REQ-002:** upload باید signed request کوتاه، محدودیت نوع/اندازه، checksum و malware scan پیش از انتشار داشته باشد.
- **V86-REQ-003:** bucket باید encryption، versioning لازم، lifecycle و منع public access داشته باشد.
- **V86-REQ-004:** حذف باید retention/legal hold را رعایت و auditپذیر و idempotent باشد.
## ناورداها
object scan‌نشده سرو نمی‌شود؛ reference دیتابیس به object حذف‌شده اشاره نمی‌کند؛ نام فایل کاربر کلید storage نیست.
## امنیت
هویت کم‌دسترسی، origin خصوصی، KMS rotation، کنترل content-disposition و مجوز tenant-aware اعمال شود.
## مشاهده‌پذیری
ظرفیت، خطا/latency، backlog اسکن، orphan، خطای lifecycle، mismatch checksum و egress پایش شود.
## حالت‌های خرابی
upload ناموفق منتشر نشده و منقضی می‌شود. قطع scanner محتوا را قرنطینه می‌کند. قطع region از کپی replicated بازیابی می‌شود.
## آزمون‌ها
انقضای URL، فایل مخرب، MIME جعلی، اندازه زیاد، checksum، مجوز، lifecycle و restore آزموده شود.
## معیارهای پذیرش
- **V86-AC-001:** ۱۰۰٪ upload منتشرشده scan و checksum موفق دارد.
- **V86-AC-002:** دسترسی غیرمجاز هیچ محتوا یا metadata نمی‌دهد.
- **V86-AC-003:** reconciliation روزانه با صفر orphan بی‌دلیل تمام شود.

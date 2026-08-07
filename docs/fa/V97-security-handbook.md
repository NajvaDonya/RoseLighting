---
id: V97
title: راهنمای امنیت
locale: fa
status: baseline
---
# راهنمای امنیت
## دامنه و موارد خارج از دامنه
مهندسی امن، هویت، حفاظت داده، پاسخ آسیب‌پذیری و آمادگی incident را تعریف می‌کند؛ برچسب compliance اثبات امنیت نیست.
## الزامات
- **V97-REQ-001:** threat model باید flow حیاتی، trust boundary، asset، abuse و mitigation را پوشش دهد.
- **V97-REQ-002:** authentication باید identity مصوب، MFA دسترسی privileged، session کوتاه و rotation/revocation امن داشته باشد.
- **V97-REQ-003:** authorization باید deny-by-default، سمت سرور، tenant-scoped و دارای تست object-level باشد.
- **V97-REQ-004:** secret باید در manager باشد؛ vulnerability حیاتی release را block و SLA مالک‌دار دارد.
## ناورداها
PostgreSQL حقیقت امنیتی؛ داده حساس کمینه؛ input خارجی نامطمئن؛ عمل privileged audit می‌شود.
## امنیت
TLS، encryption at rest، کنترل OWASP، header امن، rate limit، scan و key rotation اعمال شود.
## مشاهده‌پذیری
ناهنجاری auth، تغییر privilege، secret access، WAF، finding، شکاف audit و SLA alert شود.
## حالت‌های خرابی
قطع identity تغییر privileged را fail-closed؛ compromise session/key را revoke؛ tenant نقض‌شده ایزوله و بررسی می‌شود.
## آزمون‌ها
IDOR، injection، XSS، CSRF، SSRF، brute force، session، tenant، rotation و incident آزموده شود.
## معیارهای پذیرش
- **V97-AC-001:** هنگام release صفر vulnerability حیاتی باز باشد.
- **V97-AC-002:** alert حیاتی طی ۵ دقیقه به on-call برسد.
- **V97-AC-003:** review فصلی privilege بی‌دلیل را طی ۷ روز حذف کند.

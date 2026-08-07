---
id: V22
title: معماری PWA
language: fa
status: specification
version: 1.0
counterpart: "../en/V22-pwa-architecture.md"
direction: rtl
---
# معماری PWA
## دامنه و خارج از دامنه
نصب‌پذیری وب، Service Worker، cache، offline، update و سازگاری مرورگر؛ wrapper بومی، SEO و بک‌اند خارج است.
## بازیگران
بازدیدکننده، کاربر، مرورگر، Service Worker، وب‌سرور، API، Push و مسئول انتشار.
## مدل دامنه و چرخه‌عمر
`WebInstallation` قابلیت/رضایت، `CacheEntry` سیاست/انقضا و `PendingRequest`: `queued → replaying → applied|rejected`؛ Worker: `installing → waiting → active → redundant`.
```mermaid
stateDiagram-v2
 Installing --> Waiting
 Waiting --> Active
 Active --> Redundant
```
## نیازمندی‌های کارکردی
- **V22-FR-01** shell و ماژول‌های دامنه از adapter مرورگر مستقل باشند.
- **V22-FR-02** assetهای revisionدار precache و هر منبع سیاست runtime صریح داشته باشد.
- **V22-FR-03** پاسخ حساس/شخصی وارد cache مشترک نشود و با logout پاک شود.
- **V22-FR-04** write آفلاین idempotent و وضعیت صف/اعمال/رد/تعارض نمایان باشد.
- **V22-FR-05** update مانع نسخه‌های مخلوط و اختلال تراکنش فعال شود.
- **V22-FR-06** prompt نصب/Push مبتنی بر قابلیت، قصد و رضایت باشد.
- **V22-FR-07** navigation fallback فقط route معتبر را پوشش دهد.
- **V22-FR-08** ماتریس مرورگر، RTL، صفحه‌کلید و WCAG آزمون شود.
## قواعد کسب‌وکار
مجوز همیشه سمت سرور؛ قیمت cacheشده نهایی نیست؛ replay تکراری یک اثر؛ صفحه و chunkها هم‌نسخه‌اند.
## اثر API و داده
manifest نسخه‌دار، bootstrap، sync cursor، mutation idempotent و Push؛ IndexedDB با migration.
## امنیت و حریم خصوصی
TLS، CSP، CSRF، cookie امن، cache partition و رضایت؛ credential/PII export کش نشود.
## قابلیت اطمینان و مشاهده‌پذیری
Core Web Vitals، activation، cache hit، queue age و خطا برحسب مرورگر؛ سقف cache/صف و retry jitter.
## حالت‌های شکست
quota با eviction؛ خرابی DB با reset بازیافت‌پذیر؛ worker ناسازگار rollback؛ checkout آفلاین مسدود.
## آزمون‌ها
cache routing، header/manifest، update race، replay، مرورگرها، RTL، keyboard، CSP و نشت cache.
## معیار پذیرش قابل‌اندازه‌گیری
- **V22-AC-01** installability پاس و p75 LCP ≤2.5s.
- **V22-AC-02** 99% writeها تا 60s بدون اثر تکراری replay شوند.
- **V22-AC-03** پس از logout هیچ پاسخ احراز‌شده در دسترس نباشد.
- **V22-AC-04** rollout Worker در 10 دقیقه متوقف و خطای mixed-version صفر باشد.

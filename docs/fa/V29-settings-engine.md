---
id: V29
title: موتور تنظیمات
language: fa
status: specification
version: 1.0
counterpart: "../en/V29-settings-engine.md"
direction: rtl
---
# موتور تنظیمات
## دامنه و خارج از دامنه
تنظیم typed، inheritance، انتشار و cache؛ feature flag و secret خارج است.
## بازیگران
کاربر، مدیر tenant/platform، سرویس مصرف‌کننده و ممیز.
## مدل دامنه و چرخه‌عمر
`SettingDefinition/Value/Scope/Version`؛ `draft → validated → published → superseded`.
## نیازمندی‌های کارکردی
- **V29-FR-01** key نوع، schema، scope، default، owner و sensitivity داشته باشد.
- **V29-FR-02** precedence قطعی `user → tenant → global → default`.
- **V29-FR-03** write با schema/scope/auth/version اعتبارسنجی شود.
- **V29-FR-04** draft، preview، publish اتمی و rollback پشتیبانی شود.
- **V29-FR-05** value نسخه‌دار و invalidation محدود باشد.
- **V29-FR-06** secret فقط reference شود.
- **V29-FR-07** effective value/source/history نمایان باشد.
- **V29-FR-08** key منسوخ telemetry و migration guide داشته باشد.
## قواعد کسب‌وکار
key ناشناخته ممنوع؛ resolution قطعی؛ published immutable؛ publish ناقص صفر.
## اثر API و داده
catalog/resolve/draft/publish/rollback/history API؛ value typed و actor/reason.
## امنیت و حریم خصوصی
scope permission، redaction، audit و tenant binding.
## قابلیت اطمینان و مشاهده‌پذیری
latency، cache age، invalidation و drift؛ last-known-good.
## حالت‌های شکست
invalid بلوک؛ stale conflict؛ TTL جبران invalidation؛ rollback snapshot.
## آزمون‌ها
schema، precedence، atomicity، concurrency، cache، isolation و outage.
## معیار پذیرش قابل‌اندازه‌گیری
- **V29-AC-01** p99 cached ≤20ms.
- **V29-AC-02** convergence 99.9% ≤60s.
- **V29-AC-03** partial publication صفر.
- **V29-AC-04** rollback ≤5min.

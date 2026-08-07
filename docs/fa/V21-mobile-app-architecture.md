---
id: V21
title: معماری اپلیکیشن موبایل
language: fa
status: specification
version: 1.0
counterpart: "../en/V21-mobile-app-architecture.md"
direction: rtl
---
# معماری اپلیکیشن موبایل
## دامنه و خارج از دامنه
لایه‌بندی iOS/Android، همگام‌سازی، مسیریابی، انتشار و تله‌متری را تعریف می‌کند؛ طراحی بصری، بازاریابی فروشگاه و جزئیات بک‌اند خارج است.
## بازیگران
مشتری، نمایندگی، پشتیبان، کلاینت، درگاه API، ارائه‌دهنده Push و مسئول انتشار.
## مدل دامنه و چرخه‌عمر
`AppInstallation` دستگاه، رضایت و نشست را نگه می‌دارد؛ `OfflineMutation`: `queued → sending → applied|conflicted|failed` و `Release`: `internal → staged → general → retired`.
```mermaid
stateDiagram-v2
 Queued --> Sending
 Sending --> Applied
 Sending --> Conflicted
 Sending --> Failed
 Failed --> Queued: retry
```
## نیازمندی‌های کارکردی
- **V21-FR-01** وابستگی لایه‌های ارائه، کاربرد، دامنه و زیرساخت باید به‌سوی دامنه باشد.
- **V21-FR-02** فقط پاسخ مجاز کش و اطلاعات نشست رمزگذاری شود.
- **V21-FR-03** همگام‌سازی از کلید idempotency، cursor، retry محدود و حل تعارض قطعی استفاده کند.
- **V21-FR-04** deep link پیش از نمایش مسیر محافظت‌شده اعتبارسنجی و مجوزسنجی شود.
- **V21-FR-05** توکن Push برای هر نصب ثبت، چرخانده و هنگام خروج حذف شود.
- **V21-FR-06** حداقل نسخه، rollout مرحله‌ای، kill switch و rollback پشتیبانی شود.
- **V21-FR-07** دسترس‌پذیری، بومی‌سازی و RTL برای هر صفحه آزمون‌پذیر باشد.
- **V21-FR-08** تله‌متری بدون ثبت راز یا مقدار حساس، crash و درخواست را هم‌بسته کند.
## قواعد کسب‌وکار
هر نصب/نشست یک refresh فعال؛ مجوز و قیمت سرور مرجع؛ mutation تکراری یک اثر؛ نسخه پشتیبانی‌نشده بدون write.
## اثر API و داده
API ثبت نصب، bootstrap، refresh، sync cursor، mutation idempotent و تأیید Push؛ schema محلی نسخه‌دار.
## امنیت و حریم خصوصی
Keystore، PKCE، توکن کوتاه‌عمر، TLS، logout راه‌دور و analytics مبتنی بر رضایت؛ عدم ثبت توکن، رمز و موقعیت دقیق.
## قابلیت اطمینان و مشاهده‌پذیری
سنجش startup، crash-free، ANR، lag همگام‌سازی و latency؛ backoff دارای jitter و خواندن cache با برچسب stale.
## حالت‌های شکست
انقضا یک refresh سپس ورود؛ شکست migration مانع write؛ تعارض با حل امن؛ انتشار بد با kill switch.
## آزمون‌ها
آزمون واحد migration/تعارض/guard، قرارداد API، offline/online، چرخش توکن، RTL، دسترس‌پذیری و قطع شبکه.
## معیار پذیرش قابل‌اندازه‌گیری
- **V21-AC-01** crash-free ≥99.8% و p95 warm start ≤1.5s.
- **V21-AC-02** 99% mutationها تا 60s پس از اتصال، بدون اثر تکراری sync شوند.
- **V21-AC-03** همه deep linkهای محافظت‌شده دسترسی نامجاز را رد کنند.
- **V21-AC-04** توقف rollout یا غیرفعال‌سازی قابلیت در 10 دقیقه ممکن باشد.

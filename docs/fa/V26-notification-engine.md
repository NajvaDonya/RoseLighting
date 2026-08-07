---
id: V26
title: موتور اعلان
language: fa
status: specification
version: 1.0
counterpart: "../en/V26-notification-engine.md"
direction: rtl
---
# موتور اعلان
## دامنه و خارج از دامنه
Email/SMS/Push/in-app، template، ترجیح، retry و receipt؛ طراحی کمپین خارج است.
## بازیگران
گیرنده، producer، موتور، مدیر template، provider و اپراتور.
## مدل دامنه و چرخه‌عمر
`NotificationIntent`، `TemplateVersion`، `Preference`، `Delivery`؛ `queued → rendered → submitted → delivered|failed|suppressed`.
```mermaid
sequenceDiagram
 Producer->>Engine: intent + key
 Engine->>Provider: rendered delivery
 Provider-->>Engine: receipt
```
## نیازمندی‌های کارکردی
- **V26-FR-01** intent شامل event، recipient، purpose، locale و idempotency باشد.
- **V26-FR-02** channel با الزام، consent، preference و contact verified انتخاب شود.
- **V26-FR-03** template نسخه‌دار، محلی، approved و escaped باشد.
- **V26-FR-04** intent تکراری delivery تکراری نسازد.
- **V26-FR-05** خطای transient با backoff محدود و permanent بدون retry.
- **V26-FR-06** callback امضاشده، idempotent و normalized باشد.
- **V26-FR-07** quiet hours و preference غیرالزامی قابل مدیریت باشد.
- **V26-FR-08** dead letter مجاز بدون تغییر evidence replay شود.
## قواعد کسب‌وکار
اعلان الزامی opt-out ندارد؛ contact تأییدنشده محتوای حساس نگیرد؛ هر intent/channel یک terminal.
## اثر API و داده
intent/template/preference/status/callback/replay API؛ provider ID، attempt، consent و retention.
## امنیت و حریم خصوصی
رمزگذاری، callback signature، ضد injection، redaction و منع secret در URL.
## قابلیت اطمینان و مشاهده‌پذیری
queue age، delivery، provider error، retry؛ queue پایدار، circuit breaker و DLQ.
## حالت‌های شکست
template مفقود quarantine؛ مقصد غلط suppress؛ outage در صف؛ receipt تکراری ignored.
## آزمون‌ها
policy/consent، escaping/locale، idempotency، retry، signature، receipt نامرتب و failover.
## معیار پذیرش قابل‌اندازه‌گیری
- **V26-AC-01** 99% intent تراکنشی تا 30s به provider برسد.
- **V26-AC-02** duplicate delivery صفر.
- **V26-AC-03** 100% templateها validation و approval را پاس کنند.
- **V26-AC-04** outage تا 5 دقیقه alert و همه intentها حفظ شوند.

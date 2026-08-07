---
id: V23
title: بررسی عمیق احراز هویت
language: fa
status: specification
version: 1.0
counterpart: "../en/V23-authentication-deep-dive.md"
direction: rtl
---
# بررسی عمیق احراز هویت
## دامنه و خارج از دامنه
ورود، MFA، نشست، بازیابی و ابطال؛ مجوزدهی و حاکمیت HR خارج است.
## بازیگران
کاربر، IdP، سرویس احراز هویت، MFA، موتور ریسک، پشتیبان و ممیز.
## مدل دامنه و چرخه‌عمر
`Identity`، `Credential`، `Challenge`، `Session`، `RecoveryGrant`؛ نشست: `pending → active → step-up-required → revoked|expired`.
```mermaid
sequenceDiagram
 User->>Auth: credentials + context
 Auth->>Risk: evaluate
 Risk-->>Auth: allow/step-up/deny
 Auth-->>User: challenge/tokens
```
## نیازمندی‌های کارکردی
- **V23-FR-01** پاسخ هویت ناشناخته و راز غلط قابل‌تمایز نباشد.
- **V23-FR-02** رمز با adaptive hash و فهرست رمزهای افشاشده کنترل شود.
- **V23-FR-03** TOTP و recovery code، و برای مدیر روش مقاوم به phishing پشتیبانی شود.
- **V23-FR-04** access کوتاه‌عمر و refresh چرخشی باشد؛ reuse خانواده را باطل کند.
- **V23-FR-05** ریسک موجب deny/step-up شود و MFA اجباری دور زده نشود.
- **V23-FR-06** بازیابی تک‌مصرف/منقضی و پس از موفقیت نشست‌ها باطل شوند.
- **V23-FR-07** مشاهده و ابطال نشست با مجوز ممکن باشد.
- **V23-FR-08** رخدادها با correlation ID به‌شکل tamper-evident ممیزی شوند.
## قواعد کسب‌وکار
contact تأییدشده یکتا؛ challenge تک‌مصرف؛ نشست باطل بازنمی‌گردد؛ هویت غیرفعال refresh ندارد.
## اثر API و داده
login، challenge، refresh، logout، recovery و session API؛ hash، lineage توکن و نتیجه ریسک ذخیره شود.
## امنیت و حریم خصوصی
rate limit، CSRF/redirect validation، cookie امن، claim/key rotation، log redact و retention محدود IP.
## قابلیت اطمینان و مشاهده‌پذیری
نرخ موفقیت، latency، lockout، reuse و خطای provider؛ اعتبارسنجی fail-closed.
## حالت‌های شکست
timeout بدون نشست؛ callback idempotent؛ skew محدود؛ reuse موجب revoke؛ compromise موجب rotation اضطراری.
## آزمون‌ها
enumeration، replay، throttle، MFA drift، recovery race، provider outage، revoke و audit.
## معیار پذیرش قابل‌اندازه‌گیری
- **V23-AC-01** MFA مدیران 100% و revoke حداکثر 60s.
- **V23-AC-02** نخستین refresh reuse کل خانواده را باطل کند.
- **V23-AC-03** p95 login بدون تحویل خارجی ≤800ms.
- **V23-AC-04** تفاوت enumeration از tolerance تعریف‌شده فراتر نرود.

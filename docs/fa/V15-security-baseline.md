---
id: V15
title: "خط مبنای امنیت"
locale: fa
direction: rtl
status: baseline
owner: Security
version: 1.0.0
counterpart: "../en/V15-security-baseline.md"
---
# V15 — خط مبنای امنیت
## هدف/محدوده/نقش
کنترل OWASP ASVS Level 2 در browser، API، DB، Redis، worker، storage، provider، CI/CD و operator. Security policy، تیم اجرا و actor privileged دسترسی scopeدار/reviewed دارد.
## نیازمندی/قواعد
- **QLT-15-SEC-001:** authorization باید deny-by-default با `resource:action:scope` باشد؛ role فقط bundle است.
- **QLT-15-SEC-002:** session باید access کوتاه، refresh rotation با revoke family، CSRF و step-up action پرریسک داشته باشد.
- **QLT-15-SEC-003:** داده باید classify، در صورت نیاز encrypt، minimize/retain و از log/cache key/URL حذف شود.
- **QLT-15-BR-001:** upload تا type/size/malware check در quarantine و secret تحت rotation مدیریت‌شده است.
## داده/API/مشاهده‌پذیری
audit append-only/tamper-evident و شامل actor/action/target/outcome/correlation امن است. rate limit ریسک‌محور و anomaly بدون محتوای حساس.
## شکست/اعتبارسنجی
reuse token خانواده را revoke؛ breach evidence را حفظ و runbook را فعال؛ scanner outage upload را fail closed؛ uncertainty مجوز deny. threat model، scan، auth منفی، abuse، session، upload و recovery.
## پذیرش
- **QLT-15-AC-001:** صفر finding بحرانی/high exploitable حل‌نشده؛ exception owner/expiry/control دارد.
- **QLT-15-AC-002:** ۱۰۰٪ operation privileged تست authorization منفی و audit دارد.
## وابستگی/ردیابی
همه V01–V14 و V16–V20. SEC→ماتریس threat/control و CI.

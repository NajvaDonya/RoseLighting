---
id: V24
title: RBAC و ماتریس مجوز
language: fa
status: specification
version: 1.0
counterpart: "../en/V24-rbac-and-permission-matrix.md"
direction: rtl
---
# RBAC و ماتریس مجوز
## دامنه و خارج از دامنه
نقش، مجوز، انتساب، ارزیابی و بازبینی tenant؛ احراز هویت و ABAC عمومی خارج است.
## بازیگران
کاربر، مدیر tenant/امنیت، سرویس مجوز، برنامه و ممیز.
## مدل دامنه و چرخه‌عمر
`Permission`، `Role`، `RoleAssignment(scope)` و `PolicyVersion`؛ سیاست `draft → approved → active → superseded`.
```mermaid
sequenceDiagram
 App->>AuthZ: subject/action/resource/tenant
 AuthZ-->>App: allow/deny + decision ID
 App->>Audit: outcome
```
## نیازمندی‌های کارکردی
- **V24-FR-01** مجوز ناشناخته/غایب deny شود.
- **V24-FR-02** نقش tenant-scoped و versioned؛ inheritance دوری ممنوع.
- **V24-FR-03** انتساب scope، شروع، انقضا، grantor و دلیل داشته باشد.
- **V24-FR-04** نقش حساس جداسازی وظایف و تأیید دوم بخواهد.
- **V24-FR-05** همه عملیات محافظت‌شده server-side و object-scoped کنترل شوند.
- **V24-FR-06** effective permission و منشأ تصمیم قابل preview باشد.
- **V24-FR-07** تغییر، cache را در بازه محدود invalidate کند.
- **V24-FR-08** ماتریس و گزارش انتساب orphan صادر شود.
## قواعد کسب‌وکار
default deny؛ عدم عبور tenant؛ خودتأییدی ممنوع؛ آخرین مدیر حفظ؛ نقش inactive بی‌اثر.
## اثر API و داده
Role/assignment/simulation/effective/review API و policy/decision immutable.
## امنیت و حریم خصوصی
کمترین دسترسی، tenant binding، redaction و audit tamper-evident.
## قابلیت اطمینان و مشاهده‌پذیری
latency، deny، cache age و grant حساس؛ نبود policy موجب fail-closed.
## حالت‌های شکست
policy معیوب publish نشود؛ update همزمان optimistic؛ outage write را deny کند.
## آزمون‌ها
default-deny، isolation، inheritance، invalidation، guard همه endpointها، approval/expiry.
## معیار پذیرش قابل‌اندازه‌گیری
- **V24-AC-01** پوشش permission برای 100% endpointهای محافظت‌شده.
- **V24-AC-02** revoke حداکثر 60s.
- **V24-AC-03** p99 ارزیابی ≤50ms.
- **V24-AC-04** self-grant/approval حساس صفر.

---
id: V70
title: "گردش کار محتوا"
locale: fa
direction: rtl
status: baseline
owner: Content Operations
version: 1.0.0
counterpart: "../en/V70-content-workflow.md"
---
# V70 — گردش کار محتوا
## هدف
orchestration قابل‌استفاده مجدد و ممیزی‌شونده approval/publication برای moduleهای محتوا.
## محدوده / اهداف خارج از محدوده
شامل definition، assignment، تفکیک وظایف، deadline، comment و release است؛ BPM عمومی و source control خارج است.
## نقش‌ها
درخواست‌کننده submit؛ نویسنده edit؛ reviewer بررسی؛ approver مجوز؛ publisher release؛ auditor evidence و admin workflow را version می‌کند.
## چرخه عمر
definition برابر `draft → active → superseded`؛ instance برابر `draft → submitted → reviewing → approved|rejected → released|cancelled`.
## نیازمندی‌ها
- **CMS-70-FR-001:** definition workflow باید versioned و هنگام شروع instance pin شود.
- **CMS-70-FR-002:** transition باید actor، permission، state، evidence لازم و optimistic version را validate کند.
- **CMS-70-FR-003:** segregation of duties تنظیم‌شده باید self-approval و bypass بی‌صدا را منع کند.
- **CMS-70-FR-004:** delegation باید time-bounded، صریح و audited باشد و ownership منتقل نکند.
- **CMS-70-FR-005:** reminder/escalation باید idempotent و بر پایه business calendar/time zone باشد.
- **CMS-70-FR-006:** release orchestration باید status جزئی و recovery جبرانی هر target را نشان دهد.
## قواعد کسب‌وکار و داده
- **CMS-70-BR-001:** audit و decision append-only است؛ edit workflow instance جاری/تاریخی را بازنویسی نمی‌کند.
- actor، transition، reason، safe diff، timestamp و correlation ID ذخیره؛ cancel evidence را پاک نمی‌کند.
## APIها
`/api/v1/admin/workflows/definitions`، `/instances`، `/tasks` و commandهای transition/delegate/cancel/release؛ mutation با idempotency و `If-Match`.
## امنیت و حریم خصوصی
permission پیش‌فرض بسته، step-up برای release پراثر و audit tamper-evident الزامی است. PII از comment/diff redact شود. analytics رفتار فردی تابع consent؛ aggregate عملیاتی با شناسه کمینه و retention/access است.
## مشاهده‌پذیری
queue age، cycle time، breach SLA، denial transition، instance stuck، failure release و سلامت audit-write پایش شود.
## حالت‌های شکست
transition قدیمی `409`؛ outage notification state را تغییر نمی‌دهد؛ failure audit transition را block؛ failure target قابل recovery؛ assignee unavailable escalate.
## تست‌ها
state/property، SoD/RBAC، concurrency/idempotency، calendar، notification، partial release، audit integrity و privacy.
## پذیرش قابل‌اندازه‌گیری
- **CMS-70-AC-001:** ۱۰۰٪ transitionها به actor، definition version و evidence resolve شوند.
- **CMS-70-AC-002:** هیچ self-approval در workflow دارای SoD موفق نشود.
- **CMS-70-AC-003:** تشخیص instance stuck حداکثر ۱۵ دقیقه پس از breach SLA alert دهد.

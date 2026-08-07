---
id: V75
title: "تحلیل مشتری"
locale: fa
direction: rtl
status: baseline
owner: Customer Insights
version: 1.0.0
counterpart: "../en/V75-customer-analytics.md"
---
# V75 — تحلیل مشتری
## هدف
درک journey و ارزش مشتری همراه حفاظت از identity و consent.
## محدوده / اهداف خارج از محدوده
شامل cohort، retention، lifecycle، segmentation و funnel است؛ استنباط صفت حساس، scoring برای رفتار ناعادلانه و tracking پنهان خارج است.
## نقش‌ها
Insight Analyst تحلیل؛ Metric Owner certify؛ Privacy Owner purpose؛ Marketer segment مجاز؛ Steward حاکمیت و Auditor بازبینی می‌کند.
## چرخه عمر
event برابر `collected → validated → consent-filtered → modeled → aggregated → expired/deleted`؛ segment برابر `draft → approved → active → retired`.
## نیازمندی‌ها
- **ANL-75-FR-001:** هر metric باید owner، definition، grain فرد/event، window/time zone و guardrail ضد دست‌کاری داشته باشد.
- **ANL-75-FR-002:** identity stitching باید key قطعی approved و confidence/source صریح داشته باشد.
- **ANL-75-FR-003:** consent در event time باید ingestion رفتاری و activation پایین‌دست را gate کند.
- **ANL-75-FR-004:** cohort باید eligibility، anchor event، observation window و censoring policy را pin کند.
- **ANL-75-FR-005:** segment باید minimum size، purpose، expiry و destination allow-list را enforce کند.
- **ANL-75-FR-006:** access/deletion/revocation باید به profile، event، segment و export منتشر شود.
## قواعد کسب‌وکار و داده
- **ANL-75-BR-001:** `90d_repeat_purchase_rate`: مالک CRM؛ مشتری خرید دوم qualified / مشتری خرید اول؛ grain مشتری؛ observation ۹۰ روز؛ guardrail حذف test/fraud/refunded و پایش margin/complaint.
- هویت anonymous و known تا linkage قانونی approved جدا؛ aggregate سلول کوچک را suppress کند.
## APIها
`/api/v1/analytics/customers/cohorts`، `/funnels`، `/segments`، `/profiles/{id}/lineage`؛ activation async، idempotent و audited است.
## امنیت و حریم خصوصی
RBAC/RLS purpose-bound، pseudonymization، encryption و step-up export الزامی است. PII کمینه/mask شود. consent granular analytics/marketing، revocation، retention، access/deletion فرد و legal hold اجرا؛ صفت حساس بدون مجوز صریح ممنوع است.
## مشاهده‌پذیری
consent coverage، identity conflict، deletion SLA، segment size/drift، event lag، suppression و access غیرمجاز پایش شود.
## حالت‌های شکست
outage consent برای collection اختیاری fail-closed؛ stitch conflict جدا؛ dependency حذف retry؛ cell کم‌تعداد suppress؛ segment stale activation را block.
## تست‌ها
consent-time، identity، cohort math، suppression، RLS، purpose/expiry، propagation حذف و re-identification adversarial.
## پذیرش قابل‌اندازه‌گیری
- **ANL-75-AC-001:** ۱۰۰٪ metricهای active contract پنج‌فیلدی کامل دارند.
- **ANL-75-AC-002:** حذف verified در SLA قانونی به store واجد شرایط منتشر شود.
- **ANL-75-AC-003:** query تست privacy هیچ cohort زیر threshold بازنگرداند.

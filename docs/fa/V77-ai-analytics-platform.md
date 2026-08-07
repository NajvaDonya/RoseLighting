---
id: V77
title: "پلتفرم تحلیل هوش مصنوعی"
locale: fa
direction: rtl
status: baseline
owner: AI Insights
version: 1.0.0
counterpart: "../en/V77-ai-analytics-platform.md"
---
# V77 — پلتفرم تحلیل هوش مصنوعی
## هدف
ارزیابی کیفیت، ایمنی، adoption، latency و هزینه AI با evidence تکرارپذیر.
## محدوده / اهداف خارج از محدوده
شامل telemetry run، dataset، evaluation، human review، experiment و cost است؛ training با داده مشتری بدون approval جدا و conversion به‌تنهایی به‌عنوان quality خارج است.
## نقش‌ها
AI Owner تعریف؛ Evaluator review؛ Data Steward dataset؛ Engineer instrument؛ Product Analyst مصرف و Auditor بازرسی می‌کند.
## چرخه عمر
dataset/model/prompt برابر `draft → validated → approved → active → superseded`؛ evaluation برابر `queued → running → reviewed → accepted|rejected`.
## نیازمندی‌ها
- **ANL-77-FR-001:** هر metric باید owner، definition، grain run/item، window و guardrail ضد دست‌کاری مشخص کند.
- **ANL-77-FR-002:** run باید model، prompt، retrieval corpus، parameter، feature flag، latency، token و cost را trace کند.
- **ANL-77-FR-003:** evaluation باید dataset نسخه‌دار، rubric، reviewer protocol، baseline و threshold را pin کند.
- **ANL-77-FR-004:** rating انسانی باید agreement را سنجیده و quality، safety و policy را جدا کند.
- **ANL-77-FR-005:** experiment آنلاین باید assignment، primary metric، guardrail و stopping rule را از پیش ثبت کند.
- **ANL-77-FR-006:** release gate باید نسخه با regression در threshold الزامی safety/quality/cost را block کند.
## قواعد کسب‌وکار و داده
- **ANL-77-BR-001:** `task_success_rate`: مالک AI Product؛ outcome پذیرفته / run eligible rated؛ grain run؛ rolling ۷ روز؛ guardrail reference set ثابت، countermetric complaint/safety/cost و منع cherry-picking.
- خروجی advisory و uncertainty visible؛ محتوای deleted/opted-out از dataset eligible و retrieval آینده حذف شود.
## APIها
`/api/v1/ai-analytics/runs`، `/evaluations`، `/datasets`، `/metrics`، `/release-gates`؛ prompt/output خام نیازمند access محدود privileged است.
## امنیت و حریم خصوصی
prompt encrypt/redact، tenant isolate، prompt injection در view مقاوم و dataset access audit شود. PII/image نیازمند purpose، consent و retention؛ analytics consent، revocation/deletion و lineage dataset اجرا؛ inference حساس بدون approval ممنوع.
## مشاهده‌پذیری
evaluation lag، safety incident، drift، latency، cost، anomaly token، reviewer agreement و gate status پایش شود.
## حالت‌های شکست
outage evaluator queue؛ lineage مفقود acceptance را block؛ feed هزینه provisional؛ sample unsafe escalate؛ deletion dataset/projection را rebuild.
## تست‌ها
regression reference-set، agreement rubric، lineage، gate، adversarial safety، tenant/privacy، consent/deletion و reconciliation هزینه.
## پذیرش قابل‌اندازه‌گیری
- **ANL-77-AC-001:** ۱۰۰٪ metricهای release contract پنج‌فیلدی کامل دارند.
- **ANL-77-AC-002:** هیچ model version با gate الزامی failed یا unknown deploy نشود.
- **ANL-77-AC-003:** هر run production نمونه به نسخه model/prompt/corpus و lineage consent-safe resolve شود.

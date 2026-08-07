---
id: V20
title: "قابلیت‌های هوش مصنوعی و تجارت هوشمند"
locale: fa
direction: rtl
status: baseline
owner: AI Product
version: 1.0.0
counterpart: "../en/V20-ai-features-and-intelligent-commerce.md"
---
# V20 — قابلیت‌های هوش مصنوعی و تجارت هوشمند

## هدف و نتایج
تصویرساز، recommendation و search مشورتی با constraint قطعی تجارت، کیفیت قابل‌اندازه‌گیری، privacy، کنترل هزینه و rollback امن. خرید خودکار و claim بدون شاهد خارج است.

## نقش‌ها و محدوده
مشتری رضایت داده و تصویر/project می‌دهد؛ merchandiser compatibility را تعریف؛ reviewer dataset را label؛ AI retrieve/generate/rank؛ operator پایش/disable/investigate؛ vendor فقط purpose قراردادی را پردازش می‌کند.

```mermaid
flowchart LR
  Consent --> Asset[Encrypted Asset]
  Asset --> Run[Versioned AI Run]
  Catalog[Eligible Catalog] --> Filter[Deterministic Constraints]
  Filter --> Rank[Model Ranking]
  Run --> Eval[Quality/Safety Evaluation]
  Rank --> Disclosure[Advisory Result + Uncertainty]
```

## نیازمندی‌های عملکردی
- **QLT-20-FR-001:** هر run باید consent purpose، actor/project، input/output reference، prompt/model/retrieval version، parameter، latency، cost، safety و deletion/retention state را ثبت کند.
- **QLT-20-FR-002:** recommendation باید compatibility، eligibility، price/locale و availability قطعی را پیش از ranking اعمال کند؛ کالای ناموجود پیش از ranking حذف شود.
- **QLT-20-FR-003:** visualizer/search/recommendation باید advisory و uncertainty را اعلام، source را حفظ، feedback و fallback غیرAI ارائه کند.
- **QLT-20-FR-004:** release باید dataset ارزیابی representative و نسخه‌دار با provenance، consent/license، segmentation، leakage check، baseline، metric، threshold و reviewer protocol داشته باشد.

## قواعد کسب‌وکار
- **QLT-20-BR-001:** تصویر اتاق به consent هدف‌محور، retention قابل‌تنظیم، حذف کاربر، propagation حذف vendor و منع training نامرتبط بدون opt-in جدا نیاز دارد.
- **QLT-20-BR-002:** conversion به‌تنهایی کیفیت نیست؛ constraint، relevance، diversity، artifact زیان‌آور، fairness segment و complaint نیز سنجیده می‌شود.
- **QLT-20-BR-003:** تغییر model/prompt/index release نسخه‌دار پشت flag با budget و kill switch است.

## داده، API، امنیت و مشاهده‌پذیری
asset رمزگذاری، tenant-scoped، malware-checked، access-logged و با job قابل‌تأیید حذف می‌شود. API job idempotent و status/cancel/delete دارد. log فقط ID دارد نه prompt/image/PII خام. queue-time و run-time p50/p95/p99 جدا، success/timeout/refusal، violation، drift، cost، deletion lag و vendor failure پایش می‌شود.

## شکست
خرابی provider project را حفظ و retry/fallback؛ output unsafe suppress/review؛ budget breach throttle/disable؛ inventory پیش از نمایش دوباره filter؛ deletion fail به dead-letter و page privacy؛ regression model rollback خودکار.

## اعتبارسنجی
reference-set offline، human review کور، adversarial/privacy، prompt injection/exfiltration، property retrieval/availability، contract/load/cost، تمرین deletion، canary/A-B و drift review.

## معیار پذیرش قابل‌اندازه‌گیری
- **QLT-20-AC-001:** reference set تصویرساز threshold مصوب هر segment برای placement، scale، perspective، lighting و harmful artifact را پاس کند؛ aggregate نباید segment پرریسک failing را پنهان کند.
- **QLT-20-AC-002:** recommendation، constraint satisfaction=100%، حذف unavailable=100% و baseline مصوب nDCG/diversity روی dataset نسخه‌دار دارد.
- **QLT-20-AC-003:** ۱۰۰٪ run نمونه به config ثبت‌شده reproducible و دارای lineage consent/retention است؛ حذف در SLA policy و confirmation vendor نگهداری می‌شود.
- **QLT-20-AC-004:** load report queue/run p50/p95/p99 جدا و cost هر نتیجه پذیرفته زیر budget، با drill kill-switch است.

## وابستگی و ردیابی
وابسته به V01–V05، V09–V11، V13، V15–V18. FR-001→lineage schema؛ FR-002→property؛ FR-003→E2E fallback؛ FR-004→dataset card/report. تغییر privacy/model/threshold approval و evidence نام‌دار می‌خواهد.

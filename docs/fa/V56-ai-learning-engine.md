---
version: V56
title: موتور یادگیری هوش مصنوعی
locale: fa
status: implementation-ready
---
# موتور یادگیری هوش مصنوعی
## دامنه / خارج از دامنه
چرخه حاکمیت بازخورد، feature، training، evaluation و deployment؛ خودتغییری آنلاین بدون تایید خارج است.
## بازیگران
مشتری، محصول، سرویس یادگیری، Data/ML، پلتفرم AI، حریم خصوصی، امنیت و FinOps.
## چرخه‌عمر / ماشین حالت
`COLLECTING -> CURATED -> TRAINING -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> RETIRED`؛ تخلف `QUARANTINED`.
## الزامات
- **AIL-001** فقط بازخورد دارای رضایت هدف با provenance و انتشار opt-out جمع شود.
- **AIL-002** retention داده خام/feature/model، روند حذف/unlearning، مرز منطقه و exclusion آموزش اعمال شود.
- **AIL-003** dataset train/eval نسخه‌دار با lineage، بررسی leakage/contamination و slice ایمنی نماینده freeze شود.
- **AIL-004** deployment با آستانه کیفیت، fairness، privacy، robustness، abuse و بازبینی انسانی gate شود.
- **AIL-005** feature/model/config با قالب provider-neutral export و fallback rule/آخرین نسخه سالم حفظ شود.
- **AIL-006** compute، کربن/هزینه train/inference، early stopping و کیفیت‌به‌هزینه سنجیده شود.
## ناورداها
promotion خودکار production نیست؛ train/eval خلاف پروتکل overlap ندارد؛ داده حذف/opt-outشده خارج؛ artifact بازتولیدپذیر.
## اثر API / داده
API ingest بازخورد، snapshot dataset و train/evaluate/promote. رضایت/provenance، نسخه feature، manifest، artifact، metric، تایید و هزینه ذخیره شوند.
## امنیت / حریم خصوصی
pseudonymization، رمزنگاری، job جدا، RBAC dataset، artifact امضاشده، کنترل secret، آزمون membership-inference و audit.
## مشاهده‌پذیری
تازگی/skew داده، drift، metric slice، نقض ایمنی، شکست job، fallback، backlog حذف، GPU-hour/انرژی/هزینه.
## مدیریت شکست
قرنطینه batch بد، checkpoint job، rollback مدل/feature، توقف learning، failover provider و serving قطعی نسخه سالم.
## آزمون
lineage/reproducibility، رضایت/حذف/unlearning، leakage، poisoning/red-team، fairness، portability، rollback، chaos و budget.
## معیار پذیرش قابل اندازه‌گیری
بازتولید ۱۰۰٪ artifact؛ صفر promotion بی‌تایید؛ exclusion حذف زیر ۲۴h؛ تشخیص drift زیر ۱۵min؛ هزینه train در ۱۰٪ بودجه.

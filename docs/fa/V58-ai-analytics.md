---
version: V58
title: تحلیل هوش مصنوعی
locale: fa
status: implementation-ready
---
# تحلیل هوش مصنوعی
## دامنه / خارج از دامنه
تحلیل حاکمیت کیفیت AI، اثر محصول، ایمنی و هزینه؛ نظارت خام و تصمیم تجاری خودکار خارج است.
## بازیگران
تحلیلگر، مالک محصول، پلتفرم داده، پلتفرم AI، حریم خصوصی، امنیت و FinOps.
## چرخه‌عمر / ماشین حالت
dataset/report: `DEFINED -> VALIDATED -> PUBLISHED -> MONITORED -> DEPRECATED -> RETIRED`؛ نقض privacy موجب `QUARANTINED`.
## الزامات
- **AIA-001** metric به هدف/رضایت مستند متصل و view تجمیعی غیرشخصی ارائه شود.
- **AIA-002** retention رویداد/dataset/report، انتشار حذف، residency منطقه و حداقل aggregation اعمال شود.
- **AIA-003** dataset ارزیابی، تعریف metric، lineage، slice، confidence interval و contamination نسخه‌دار شوند.
- **AIA-004** بازبینی safety/bias، کنترل دسترسی، suppression و تفسیر انسانی گزارش اثرگذار اعمال شود.
- **AIA-005** schema/export رویداد provider-neutral و fallback warehouse/dashboard ثابت فراهم باشد.
- **AIA-006** هزینه query/storage/model اندازه‌گیری، exploration گران محدود، aggregate cache و کیفیت‌به‌هزینه گزارش شود.
## ناورداها
metric منتشرشده بازتولیدپذیر؛ رضایت/حذف پایین‌دست اعمال؛ cohort کوچک suppress؛ شناسه provider مرجع نیست؛ عدم‌قطعیت اعلام.
## اثر API / داده
catalog metric و API query/report/export. schema/نسخه رویداد، طبقه رضایت، lineage، manifest eval، aggregate، دسترسی/audit، هزینه و انقضا ذخیره شوند.
## امنیت / حریم خصوصی
کنترل column/row، pseudonymization، رمزنگاری، DLP، differential privacy در نیاز، export امضاشده، RBAC و audit.
## مشاهده‌پذیری
تازگی/کامل‌بودن، drift schema، anomaly metric، پوشش slice، رخداد ایمنی، fallback، تاخیر query و هزینه compute/storage.
## مدیریت شکست
قرنطینه partition بد، ارائه آخرین snapshot تاییدشده، برچسب stale، rollback نسخه metric و disable export ناامن.
## آزمون
golden metric، lineage، رضایت/حذف، re-identification، eval reproducibility، برابری schema provider، fallback stale، بار و بودجه.
## معیار پذیرش قابل اندازه‌گیری
lineage کامل ۱۰۰٪ metric؛ تازگی زیر ۳۰min برای ۹۹٪؛ حذف زیر ۲۴h؛ صفر نشت cohort کوچک؛ هزینه query در ۱۰٪.

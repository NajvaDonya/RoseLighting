---
version: V59
title: پایش هوش مصنوعی
locale: fa
status: implementation-ready
---
# پایش هوش مصنوعی
## دامنه / خارج از دامنه
رخداد قابلیت‌اعتماد، کیفیت، ایمنی، privacy، drift و هزینه AI را تشخیص می‌دهد؛ جایگزینی monitoring دامنه و retraining خودکار خارج است.
## بازیگران
on-call، پلتفرم AI، مالک محصول، Data/ML، امنیت، حریم خصوصی، ارائه‌دهنده و FinOps.
## چرخه‌عمر / ماشین حالت
signal: `HEALTHY -> WARNING -> INCIDENT -> MITIGATED -> RECOVERED -> REVIEWED`؛ سیگنال غلط `DISMISSED`.
## الزامات
- **AIM-001** telemetry کمینه و سازگار با رضایت با tag هدف و بدون prompt حساس خام به‌طور پیش‌فرض جمع شود.
- **AIM-002** retention trace/sample/incident، ذخیره منطقه‌ای، انتشار حذف و انقضای دسترسی اعمال شود.
- **AIM-003** dataset ارزیابی نسخه‌دار و slice زنده برای کیفیت، bias، safety، grounding، privacy و drift پایش شوند.
- **AIM-004** آستانه ایمنی، escalation انسانی on-call، kill switch و mitigation قابل audit ارائه شود.
- **AIM-005** metric ارائه‌دهندگان نرمال و failover provider/model همراه fallback قطعی محصول پشتیبانی شود.
- **AIM-006** anomaly token/compute/unit-cost، budget، cardinality، هزینه sampling و overhead monitoring هشدار دهد.
## ناورداها
هر مدل production مالک/runbook؛ alert نسخه دقیق؛ telemetry رضایت را دور نمی‌زند؛ alert حیاتی ایمنی برای هزینه sample نمی‌شود.
## اثر API / داده
API ingest telemetry، health، incident و mute/resolve. trace پاک‌شده، طبقه رضایت/retention، baseline eval، threshold، incident و ابعاد provider/cost ذخیره شوند.
## امنیت / حریم خصوصی
redaction/DLP، رمزنگاری، isolation tenant، دسترسی محدود on-call، audit تغییرناپذیر incident، alert امضاشده و secret scan.
## مشاهده‌پذیری
پوشش، تاخیر/noise alert، drift/safety، سلامت provider، fallback، backlog حذف، loss telemetry و هزینه monitoring.
## مدیریت شکست
watchdog مستقل، buffer محلی، کانال alert افزونه، kill switch محافظه‌کار، provider/model سالم و fallback غیر-AI.
## آزمون
canary مصنوعی، رضایت/حذف، redaction، drift eval، safety خصمانه، outage provider، routing alert، chaos و cost limit.
## معیار پذیرش قابل اندازه‌گیری
پوشش ۱۰۰٪ مدل فعال؛ تشخیص حیاتی زیر ۲min؛ false-positive زیر ۵٪؛ fallback زیر ۶۰s؛ حذف telemetry زیر ۲۴h؛ overhead زیر ۳٪.

---
version: V57
title: بهینه‌سازی هزینه هوش مصنوعی
locale: fa
status: implementation-ready
---
# بهینه‌سازی هزینه هوش مصنوعی
## دامنه / خارج از دامنه
هزینه AI را اندازه‌گیری، پیش‌بینی و امن بهینه می‌کند؛ مالکیت دفتر مالی و کاهش کور کیفیت خارج است.
## بازیگران
FinOps، پلتفرم AI، مالک محصول، ارائه‌دهنده، Data/ML، حریم خصوصی و امنیت.
## چرخه‌عمر / ماشین حالت
`PROPOSED -> SIMULATED -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> REVERTED | RETIRED`.
## الزامات
- **AIC-001** هزینه token/compute/storage/egress به tenant، feature، model، provider و هدف رضایت‌دار منتسب شود.
- **AIC-002** usage جزئی فقط لازم نگه داشته، شناسه aggregate/delete و رضایت/DSR رعایت شود.
- **AIC-003** تغییر روی dataset نسخه‌دار کیفیت، ایمنی، fairness، تاخیر و هزینه پیش از ادعای صرفه‌جویی eval شود.
- **AIC-004** کف ایمنی/کیفیت، تایید انسانی، حد anomaly و منع افت segment حساس اعمال شود.
- **AIC-005** catalog قیمت/قابلیت، routing و export مستقل از provider با fallback آخرین provider/model سالم باشد.
- **AIC-006** budget، quota، cache/batch/downshift، forecast و rollback خودکار در نقض guardrail اعمال شود.
## ناورداها
صرفه‌جویی رضایت/ایمنی را دور نمی‌زند؛ واحد billing تطبیق؛ بودجه سخت fallback اعلام‌شده؛ بهینه‌سازی برگشت‌پذیر و traceable.
## اثر API / داده
API ingest هزینه، forecast، پیشنهاد و approve/rollback. usage نرمال، نسخه قیمت، طبقه رضایت، eval، بودجه، تصمیم و savings ذخیره شوند.
## امنیت / حریم خصوصی
انتساب pseudonymous، RBAC، داده billing رمز‌شده، جداسازی credential، آستانه aggregation، retention و audit.
## مشاهده‌پذیری
spend/burn، خطای forecast، cache hit، هزینه واحد، delta کیفیت/ایمنی، fallback، اختلاف provider و نقض budget.
## مدیریت شکست
در telemetry بد routing freeze؛ قیمت محافظه‌کار fallback؛ rollback optimization؛ صف job غیرحیاتی؛ حفظ ظرفیت ایمنی‌حیاتی.
## آزمون
تطبیق billing، retention/deletion، eval reproducibility، نقض guardrail، برابری provider، backtest forecast، failover و load quota.
## معیار پذیرش قابل اندازه‌گیری
انتساب هزینه حداقل ۹۹٫۵٪؛ MAPE زیر ۱۰٪؛ صفر نقض کف ایمنی؛ rollback زیر ۵min؛ صرفه‌جویی حداقل ۱۰٪ با افت کیفیت حداکثر ۱٪.

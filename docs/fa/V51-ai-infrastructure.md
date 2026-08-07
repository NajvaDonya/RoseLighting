---
version: V51
title: زیرساخت هوش مصنوعی
locale: fa
status: implementation-ready
---
# زیرساخت هوش مصنوعی
## دامنه / خارج از دامنه
gateway مدل، job، registry ویژگی/مدل، سیاست، ارزیابی و بودجه مشترک؛ UX محصول و پژوهش مدل خارج است.
## بازیگران
پلتفرم AI، سرویس محصول، ارائه‌دهنده، Data/ML، امنیت، حریم خصوصی و FinOps.
## چرخه‌عمر / ماشین حالت
استقرار: `DRAFT -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> RETIRED`؛ رخداد می‌تواند `DISABLED` کند.
## الزامات
- **AII-001** routing با قرارداد مستقل از ارائه‌دهنده، adapter نسخه‌دار و artifact قابل export باشد.
- **AII-002** رضایت هدف‌محور پیش از مصرف داده و retention/حذف منطقه‌ای قابل تنظیم اعمال شود.
- **AII-003** انتشار فقط با dataset ارزیابی نسخه‌دار، کنترل‌دسترسی، provenance و بررسی آلودگی مجاز باشد.
- **AII-004** فیلتر ایمنی، جداسازی tenant، دفاع prompt-injection و ارجاع انسانی اعمال شود.
- **AII-005** در outage یا رد سیاست fallback قطعی غیر-AI/cache ارائه شود.
- **AII-006** token/compute هر tenant/use case اندازه‌گیری، بودجه اعمال و routing بدون نقض کف کیفیت بهینه شود.
## ناورداها
بدون رضایت inference/training نیست؛ خروجی به مدل/prompt/policy trace؛ حالت مرجع مستقل؛ داده منقضی ناموجود؛ سقف بودجه امن fail می‌شود.
## اثر API / داده
APIهای gateway inference/batch/evaluation؛ registry نسخه adapter/model/policy، مرجع رضایت، کلاس retention، trace، هزینه و ارزیابی را ذخیره کند.
## امنیت / حریم خصوصی
رمزنگاری، حداقل دسترسی، چرخش secret، شبکه خصوصی، redaction، DLP، audit، کلید tenant و subprocessor مستند.
## مشاهده‌پذیری
تاخیر/خطا، block ایمنی، drift، کیفیت slice ارزیابی، fallback، دسترس‌پذیری provider، token/انرژی/هزینه و حذف retention.
## مدیریت شکست
timeout/circuit breaker، failover بین provider، صف/backpressure، kill switch، job replay-safe و پاسخ قطعی تنزل‌یافته.
## آزمون
قرارداد adapter، isolation، ایمنی خصمانه، رضایت/حذف، تکرارپذیری eval، failover، بار، chaos و بودجه.
## معیار پذیرش قابل اندازه‌گیری
دسترس‌پذیری ۹۹٫۹٪ gateway؛ عبور ۱۰۰٪ release از gate؛ fallback زیر ۲s؛ حذف ۱۰۰٪ در SLA؛ هزینه ماهانه در ۵٪ بودجه.

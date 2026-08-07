---
version: V54
title: موتور پیشنهاد هوش مصنوعی
locale: fa
status: implementation-ready
---
# موتور پیشنهاد هوش مصنوعی
## دامنه / خارج از دامنه
محصول مجاز را برای زمینه رضایت‌دار رتبه می‌دهد؛ مجازبودن کاتالوگ، مرجع قیمت و شخصی‌سازی فریبنده خارج است.
## بازیگران
مشتری، سرویس پیشنهاد، کاتالوگ، پلتفرم AI، Data/ML، حریم خصوصی و کالا.
## چرخه‌عمر / ماشین حالت
مدل: `TRAINING -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> RETIRED`؛ درخواست: `ELIGIBLE -> RANKED -> FILTERED -> SERVED | FALLBACK`.
## الزامات
- **REC-001** شخصی‌سازی فقط با رضایت هدف ثبت‌شده؛ حالت ناشناس/زمینه‌ای ارائه شود.
- **REC-002** feature/event طبق سیاست نگه داشته، حذف/opt-out اعمال و صفت حساس/proxy حذف شود.
- **REC-003** مدل با dataset نسخه‌دار برای relevance، تنوع، fairness، calibration، leakage و drift gate شود.
- **REC-004** فیلتر ایمنی، سن/قانون، موجودی، فروشنده مسدود، تکرار و توضیح پس از ranking اعمال شود.
- **REC-005** interface ویژگی/مدل و adapter provider قابل انتقال با fallback قطعی محبوبیت/rule باشد.
- **REC-006** هزینه compute/inference زیر کف تاخیر، کیفیت، exploration و بودجه نشست بهینه شود.
## ناورداها
قلم غیرمجاز سرو نمی‌شود؛ لغو رضایت روی درخواست تازه اثر دارد؛ lineage مدل/policy/feature کامل؛ نفوذ پولی برچسب‌دار؛ fallback امن.
## اثر API / داده
`POST /recommendations` و API بازخورد. زمینه pseudonymous، رضایت، candidate، score/reason، نسخه مدل/feature/policy، هزینه و انقضا ذخیره شوند.
## امنیت / حریم خصوصی
pseudonymization، کمینه‌سازی، رمزنگاری، isolation tenant، ضد inference، DSR، دسترسی محدود training و audit.
## مشاهده‌پذیری
CTR/conversion با guardrail، slice عدالت/تنوع، drift، نرخ فیلتر/fallback، تاخیر/خطا، compute/هزینه و opt-out.
## مدیریت شکست
timeout به لیست cache/rule؛ circuit breaker؛ تحمل feature کهنه؛ حذف candidate ناامن؛ kill switch و rollback.
## آزمون
eval آفلاین، A/B guardrail، رضایت/حذف، کاتالوگ خصمانه، slice سوگیری، برابری provider، fallback، بار و هزینه.
## معیار پذیرش قابل اندازه‌گیری
صفر قلم غیرمجاز در suite؛ P95 زیر ۱۵۰ms؛ موفقیت fallback حداقل ۹۹٫۹٪؛ حذف زیر ۲۴h؛ هزینه/هزار درخواست در ۵٪ بودجه.

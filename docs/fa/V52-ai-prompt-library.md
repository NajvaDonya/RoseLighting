---
version: V52
title: کتابخانه پرامپت هوش مصنوعی
locale: fa
status: implementation-ready
---
# کتابخانه پرامپت هوش مصنوعی
## دامنه / خارج از دامنه
prompt، schema، سیاست، ارزیابی و rollout را نسخه‌گذاری می‌کند؛ hosting مدل و prompt شخصی تاییدنشده خارج است.
## بازیگران
نویسنده prompt، بازبین، سرویس محصول، پلتفرم AI، امنیت، حریم خصوصی و FinOps.
## چرخه‌عمر / ماشین حالت
`DRAFT -> REVIEW -> EVALUATED -> APPROVED -> CANARY -> ACTIVE -> DEPRECATED -> RETIRED`؛ نسخه ناامن `DISABLED`.
## الزامات
- **AIP-001** نسخه تغییرناپذیر template با مالک، هدف، متغیر، schema خروجی و معنای provider-neutral ذخیره شود.
- **AIP-002** برای هر متغیر ورودی/خروجی طبقه رضایت و retention اجباری باشد.
- **AIP-003** روی dataset نسخه‌دار و provenanceدار برای کیفیت، سوگیری، injection و refusal ارزیابی شود.
- **AIP-004** سیاست ایمنی، مجوز ابزار، نشت secret و رفتار ارجاع انسانی بازبینی شود.
- **AIP-005** سازگاری مدل/provider و fallback آزموده قطعی یا نسخه قبلی اعلام شود.
- **AIP-006** token، تاخیر، cache و بودجه کیفیت‌به‌هزینه پیش از promotion سنجیده شود.
## ناورداها
alias فعال نسخه ثابت؛ secret وارد prompt نمی‌شود؛ داده بی‌رضایت رد؛ eval به نسخه دقیق متصل؛ rollback همیشه ممکن.
## اثر API / داده
`POST/GET /prompts`، `/versions`، `/evaluate`، `/promote`. hash محتوا، schema، رضایت/retention، تایید، eval، سازگاری، هزینه و audit ذخیره شوند.
## امنیت / حریم خصوصی
RBAC/تایید دونفره، رمزنگاری، redaction، مرز tenant، release امضاشده، audit، دسترسی محدود dataset و انتشار حذف.
## مشاهده‌پذیری
پذیرش نسخه، شکست schema، block ایمنی، drift، fallback، تاخیر/token/هزینه، regression eval و مصرف نسخه deprecated.
## مدیریت شکست
رد متغیر/schema نامعتبر؛ pin آخرین نسخه سالم؛ disable سراسری alias؛ fallback adapter؛ قرنطینه نسخه آلوده.
## آزمون
template/schema، injection/red-team، رضایت/حذف، تکرارپذیری eval، برابری provider، rollback، بومی‌سازی و بودجه.
## معیار پذیرش قابل اندازه‌گیری
تایید/eval صددرصد prompt فعال؛ صفر secret در scan؛ rollback زیر ۵min؛ خروجی schema-valid حداقل ۹۹٪؛ اختلاف هزینه حداکثر ۱۰٪.

---
version: V53
title: تصویرساز هوش مصنوعی
locale: fa
status: implementation-ready
---
# تصویرساز هوش مصنوعی
## دامنه / خارج از دامنه
تصویر و پیش‌نمایش رضایت‌دار محصول/مشتری می‌سازد؛ تصویر مرجع محصول و انتشار خودکار خارج است.
## بازیگران
مشتری، مدیر کالا، سرویس Visualizer، پلتفرم AI، مخزن رسانه و بازبین.
## چرخه‌عمر / ماشین حالت
`REQUESTED -> MODERATING -> GENERATING -> REVIEW -> READY`؛ خروج `REJECTED`، `FAILED`، `EXPIRED`، `DELETED`.
## الزامات
- **AIV-001** پیش از پردازش شخص یا رسانه آپلودی رضایت هدف‌محور و حق دارایی ثبت شود.
- **AIV-002** retention/hذف منبع و خروجی، ذخیره منطقه‌ای و opt-out آموزش اعمال شود.
- **AIV-003** dataset نسخه‌دار برای fidelity، سوگیری، محتوای مضر، watermark و شرح دسترس‌پذیر ارزیابی شود.
- **AIV-004** ورودی/خروجی moderation، دفاع injection، برچسب رسانه مصنوعی و بازبینی انتشار داشته باشد.
- **AIV-005** قرارداد تولید provider-neutral با seed/پارامتر قابل انتقال و fallback پیش‌نمایش ثابت باشد.
- **AIV-006** بودجه resolution/تلاش/هزینه هر job و routing کیفیت‌محور اعمال شود.
## ناورداها
بدون حق/رضایت تولید نیست؛ lineage کامل؛ دارایی ردشده سرو نمی‌شود؛ حذف مشتقات را پاک می‌کند؛ خروجی AI مرجع نیست.
## اثر API / داده
`POST/GET /visualizations`، `/approve`، `/delete`. رضایت/حق، hash منبع، نسخه prompt/model/provider، seed، moderation، هزینه، انقضا و مشتقات ذخیره شوند.
## امنیت / حریم خصوصی
upload/URL امضاشده، malware/DLP scan، رمزنگاری، محدودیت چهره/بیومتریک، isolation tenant، RBAC بازبین و audit.
## مشاهده‌پذیری
صف/تاخیر، علت moderation، پذیرش بازبین، eval fidelity، fallback، خطای provider، GPU/token/هزینه و SLA حذف.
## مدیریت شکست
لغو/timeout job، retry مرحله امن، failover provider، پیش‌نمایش ثابت، قرنطینه رسانه ناامن و پاکسازی مشتق ناقص.
## آزمون
حق/رضایت، حذف، prompt/image خصمانه، dataset eval، برابری provider، fallback، دسترس‌پذیری، بار و بودجه.
## معیار پذیرش قابل اندازه‌گیری
lineage/رضایت ۱۰۰٪؛ عبور ناامن زیر ۰٫۱٪ red-team؛ ۹۵٪ preview زیر ۳۰s؛ حذف زیر ۲۴h؛ هزینه/job در ۱۰٪.

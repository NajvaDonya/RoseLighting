---
version: V55
title: جست‌وجوی هوش مصنوعی
locale: fa
status: implementation-ready
---
# جست‌وجوی هوش مصنوعی
## دامنه / خارج از دامنه
retrieval واژگانی/vector، درک query، rerank و پاسخ grounded؛ حقیقت کاتالوگ و پاسخ وب باز خارج است.
## بازیگران
مشتری، سرویس جست‌وجو، کاتالوگ، پلتفرم AI، Data/ML، حریم خصوصی و کالا.
## چرخه‌عمر / ماشین حالت
index: `BUILDING -> VALIDATED -> ACTIVE -> DRAINING -> RETIRED`؛ query: `RECEIVED -> RETRIEVED -> RERANKED -> FILTERED -> SERVED | FALLBACK`.
## الزامات
- **AIS-001** برای مصرف شخصی query/history رضایت لازم و جست‌وجوی ناشناس ممکن باشد.
- **AIS-002** retention/hذف query/log/vector، ذخیره منطقه‌ای و opt-out آموزش اعمال شود.
- **AIS-003** dataset نسخه‌دار برای relevance، grounding، چندزبانه، bias، query ناامن و zero-result ارزیابی شود.
- **AIS-004** فیلتر ACL/کاتالوگ/قانون، دفاع injection، citation و refusal پاسخ بی‌پایه اعمال شود.
- **AIS-005** interface embedding/reranker و adapter قابل انتقال با fallback lexical باشد.
- **AIS-006** هزینه embedding/rerank/generation با cache و کف کیفیت/تاخیر بودجه‌بندی شود.
## ناورداها
محصول غیرمجاز/ناموجود نمایش داده نمی‌شود؛ ادعای تولیدی به حقیقت index citation دارد؛ لغو بر شخصی‌سازی تازه اثر؛ lineage کامل.
## اثر API / داده
`POST /search` و API suggest/feedback؛ index سند/ACL/نسخه/provenance embedding و log رضایت، نسخه مدل/policy، هزینه و انقضا را ذخیره کند.
## امنیت / حریم خصوصی
redaction query، رمزنگاری، فیلتر ACL پیش/پس retrieval، isolation tenant، rate-limit، DSR و دسترسی محدود eval.
## مشاهده‌پذیری
NDCG/recall، zero-result، دقت citation، block ناامن، drift، تازگی index، fallback، P95 و token/compute/هزینه هر زبان.
## مدیریت شکست
fallback واژگانی، آخرین index سالم، نتیجه جزئی timeout، circuit breaker، قرنطینه سند بد و disable مستقل generation.
## آزمون
query طلایی/eval، نشت ACL، injection، رضایت/حذف، bias چندزبانه، برابری provider، rollback index، بار و بودجه.
## معیار پذیرش قابل اندازه‌گیری
صفر نشت ACL؛ دقت citation حداقل ۹۹٪؛ P95 بدون generation زیر ۵۰۰ms؛ fallback حداقل ۹۹٫۹٪؛ تازگی زیر ۱۰min؛ هزینه در ۵٪.

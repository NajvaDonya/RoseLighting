---
id: V99
title: سوابق تصمیم معماری
locale: fa
status: baseline
---
# سوابق تصمیم معماری
## دامنه و موارد خارج از دامنه
پیشنهاد، پذیرش، supersede و کشف تصمیم فنی ماندگار را تعریف می‌کند؛ ADR جای مستند پیاده‌سازی نیست.
## الزامات
- **V99-REQ-001:** تصمیم مهم باید status، date، owner، context، option، decision، consequence، risk و link داشته باشد.
- **V99-REQ-002:** شناسه ADR ترتیبی و immutable است؛ محتوای accepted فقط با ADR جانشین تغییر می‌کند.
- **V99-REQ-003:** review شامل مهندسی، امنیت، عملیات و محصول درگیر باشد.
- **V99-REQ-004:** implementation به ADR حاکم link و فرض‌ها را پس از تحویل validate کند.
## ناورداها
history حفظ؛ گزینه ردشده مرئی؛ جفت locale هم‌معنا؛ reversibility مشخص است.
## امنیت
پیامد threat/privacy اجباری؛ ADR بدون secret؛ annex حساس در storage کنترل‌شده است.
## مشاهده‌پذیری
سن proposal، تکمیل review، link supersede، وضعیت implementation، بررسی فرض و orphan پایش شود.
## حالت‌های خرابی
proposal stale منقضی؛ ADR متعارض implementation را block؛ فرض باطل review را فعال می‌کند.
## آزمون‌ها
frontmatter، ID یکتا، link، transition، section، parity locale و graph supersede validate شود.
## معیارهای پذیرش
- **V99-AC-001:** همه ADRهای accepted تمام fieldها را دارند.
- **V99-AC-002:** PR معماری مهم به ADR accepted link دارد.
- **V99-AC-003:** فرض ADR حداقل سالانه review شود.

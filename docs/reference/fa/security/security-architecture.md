---
id: REF-SEC-ARCH
locale: fa
---
# معماری امنیت
trust boundary مرورگر/CDN، برنامه، worker، data store و admin را جدا می‌کند. identity مرکزی session کوتاه؛ MFA برای privileged؛ service مجوز tenant/object را deny-by-default اعمال می‌کند. TLS، شبکه خصوصی، managed secret، KMS، WAF/rate limit، validation، encoding و audit immutable دفاع چندلایه‌اند. threat model، scan، penetration test، access review، key rotation و incident exercise کنترل‌ها را verify می‌کند.

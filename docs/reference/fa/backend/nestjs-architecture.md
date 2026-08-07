---
id: REF-BE-NESTJS
locale: fa
---
# معماری NestJS
modular monolith استفاده می‌شود: domain/application کم‌وابسته به framework؛ controller برای validate/authorize و DTO؛ فقط repository به Prisma؛ adapter مالک queue/cache/storage/search است. module token صریح دارد و cyclic import ممنوع است. request context شامل tenant، correlation، locale و trace است. transaction، aggregate و outbox را اتمیک می‌نویسد. تست unit دامنه، integration repository، contract API، boundary و شکست dependency را پوشش می‌دهد.

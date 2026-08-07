# RoseLighting (Rose Commerce Platform / RCP)

Bilingual specifications (V01–V100) plus a Phase-1 B2C MVP monorepo.

## Documentation
- [English index](docs/en/INDEX.md)
- [فهرست فارسی](docs/fa/INDEX.md)
- [OpenAPI](docs/shared/openapi.yaml)
- [Prisma baseline](docs/shared/schema.prisma) (runtime schema: `packages/database`)

## Apps
| App | Path | Port |
|---|---|---|
| API | `apps/api` | 4000 |
| Website | `apps/website` | 3000 |
| Admin | `apps/admin` | 3001 |

## Quick start
```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:generate
pnpm --filter @rose-lighting/database exec prisma migrate deploy
pnpm db:seed
pnpm --filter @rose-lighting/api dev
pnpm --filter @rose-lighting/website dev
pnpm --filter @rose-lighting/admin dev
```

Dev OTP: phone `+989121111111`, code from `OTP_DEV_CODE` (default `123456`).

## MVP scope
Auth OTP + JWT/RBAC, catalog, inventory reserve/sale, cart, checkout, sandbox payment, RTL storefront, admin basics, outbox worker, Docker Compose, CI workflow.

Out of scope for MVP: dealer pricing, AI visualizer, full CMS, Elasticsearch, Kubernetes.

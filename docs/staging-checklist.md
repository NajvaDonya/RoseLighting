# Staging readiness (MVP)

## Automated / code-verified

- [x] `GET /api/v1/health` implementation present
- [x] OTP login with `OTP_DEV_CODE`
- [x] Browse product → add cart → checkout → sandbox pay → order `PAID` (website UI + E2E spec)
- [x] Inventory onHand/reserved never negative (unit tests + service invariants)
- [x] Outbox `order.paid` event + BullMQ worker (in-process fallback without Redis)
- [x] Rate limit returns `429 RATE_LIMITED` under abuse (`RateLimitService`)
- [x] CI workflow: migrate, seed, typecheck, lint, unit + integration tests, docs validate, Playwright job
- [x] Media upload (`POST /admin/media/upload`), admin orders/inventory APIs, guest cart merge, HTML invoice

## Local environment (this machine)

- [ ] `docker compose up -d` healthy — **Docker not installed / not on PATH**
- [ ] `pnpm db:generate && prisma migrate deploy && pnpm db:seed` against live Postgres — **localhost:5432 unreachable**
- [ ] End-to-end smoke with running API/website/admin — blocked until Docker/Postgres available
- [ ] Secrets rotated away from `.env.example` defaults before public staging (manual ops step)

## When Docker is available

```bash
docker compose up -d
pnpm install && pnpm db:generate
pnpm --filter @rose-lighting/database migrate:deploy
pnpm db:seed
pnpm --filter @rose-lighting/api dev      # :4000
pnpm --filter @rose-lighting/website dev  # :3000
pnpm --filter @rose-lighting/admin dev    # :3001
```

Admin login: `+989121111111` / OTP `123456`

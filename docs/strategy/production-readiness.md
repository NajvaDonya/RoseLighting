# Production readiness checklist (implemented stubs + ops notes)

## Environment

See root [`.env.example`](../../.env.example):

- `DATABASE_URL`, `REDIS_URL`
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` (rotate in prod)
- `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`, `API_PUBLIC_URL`
- Optional S3 (`S3_*`) for CDN-backed media; local disk fallback in API
- `SENTRY_DSN` — API logs presence; install `@sentry/node` for full SDK

## Database migrations

```bash
pnpm --filter @rose-lighting/database exec prisma migrate deploy
pnpm --filter @rose-lighting/database seed
```

Strategy: forward-only Prisma migrations in `packages/database/prisma/migrations`.

## SEO / crawl

- Website `app/sitemap.ts` — live catalog with showroom fallback
- Website `app/robots.ts`
- PDP Product JSON-LD
- Security headers in `apps/website/next.config.ts`

## Media / CDN

- Upload via `POST /admin/media/upload` (S3 if configured, else local `uploads/`)
- Public files: `GET /api/v1/media/files/...`
- Focal/alt editable in admin Media Library
- Next Image remotePatterns include API host + common CDN host patterns

## Backup

- Prefer managed Postgres PITR (Neon/RDS)
- Nightly `pg_dump` to offsite object storage
- Media: versioned S3 bucket or sync `uploads/`

## Monitoring / analytics

- API structured JSON logs + health `GET /api/v1/health`
- Sentry hook ready via `SENTRY_DSN`
- Analytics ID placeholder in `.env.example` (`NEXT_PUBLIC_ANALYTICS_ID`)

## DNS / SSL

- Point apex + www to hosting
- Terminate TLS at edge (Vercel/Cloudflare/Nginx)
- Set `NEXT_PUBLIC_SITE_URL` to HTTPS canonical

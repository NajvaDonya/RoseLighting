# RoseLighting API

NestJS modular monolith for RoseLighting (Rose Commerce Platform / RCP).

```bash
# from repo root
docker compose up -d
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm --filter @rose-lighting/api dev
```

Health: `GET http://localhost:4000/api/v1/health`  
Dev OTP code: value of `OTP_DEV_CODE` (default `123456`)

import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ProblemFilter } from "./platform/problem.filter";

/** Optional Sentry hook — no-op unless SENTRY_DSN is set (SDK can be wired later). */
function initSentry() {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  console.log(
    JSON.stringify({
      level: "info",
      msg: "SENTRY_DSN present — install @sentry/node to enable reporting",
      service: "rcp-api",
    }),
  );
}

async function bootstrap() {
  initSentry();
  const app = await NestFactory.create(AppModule, {
    cors: true,
    logger: ["log", "warn", "error"],
  });
  app.setGlobalPrefix("api/v1");
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalFilters(new ProblemFilter());
  const port = Number(process.env.API_PORT || 4000);
  await app.listen(port);
  console.log(
    JSON.stringify({
      level: "info",
      msg: "RoseLighting API listening",
      port,
      service: "rcp-api",
    }),
  );
}

bootstrap();

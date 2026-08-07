import { Global, Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { PrismaService } from "./prisma.service";
import { RedisService } from "./redis.service";
import { RateLimitService } from "./rate-limit.service";
import { CorrelationMiddleware } from "./correlation.middleware";
import { RateLimitMiddleware } from "./rate-limit.middleware";
import { OutboxWorker } from "./outbox.worker";

@Global()
@Module({
  controllers: [HealthController],
  providers: [
    PrismaService,
    RedisService,
    RateLimitService,
    CorrelationMiddleware,
    RateLimitMiddleware,
    OutboxWorker,
  ],
  exports: [
    PrismaService,
    RedisService,
    RateLimitService,
    CorrelationMiddleware,
    RateLimitMiddleware,
  ],
})
export class PlatformModule {}

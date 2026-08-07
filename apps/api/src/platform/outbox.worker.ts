import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";
import { PrismaService } from "./prisma.service";

function redisOpts(url: string) {
  return {
    maxRetriesPerRequest: null as null,
    enableOfflineQueue: false,
    connectTimeout: 1500,
    retryStrategy: () => null,
  };
}

/** Outbox publisher via BullMQ when Redis is reachable; otherwise in-process poll. */
@Injectable()
export class OutboxWorker implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OutboxWorker.name);
  private timer?: NodeJS.Timeout;
  private queue?: Queue;
  private worker?: Worker;
  private connections: IORedis[] = [];
  private usingBull = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  onModuleInit() {
    void this.start();
  }

  private makeConnection(url: string): IORedis {
    const conn = new IORedis(url, redisOpts(url));
    conn.on("error", () => {
      /* suppress reconnect spam */
    });
    this.connections.push(conn);
    return conn;
  }

  private async start() {
    const url = this.config.get<string>("REDIS_URL");
    if (url) {
      try {
        const probe = new IORedis(url, {
          maxRetriesPerRequest: 1,
          lazyConnect: true,
          enableOfflineQueue: false,
          connectTimeout: 1500,
          retryStrategy: () => null,
        });
        probe.on("error", () => {});
        await probe.connect();
        await probe.ping();
        await probe.quit();

        this.queue = new Queue("outbox", { connection: this.makeConnection(url) });
        await this.queue.add(
          "tick",
          {},
          { repeat: { every: 5000 }, removeOnComplete: true, removeOnFail: 100 },
        );
        this.worker = new Worker("outbox", async () => this.tick(), {
          connection: this.makeConnection(url),
        });
        this.worker.on("failed", (job, err) => {
          this.logger.warn(`outbox job ${job?.id} failed: ${String(err)}`);
        });
        this.usingBull = true;
        this.logger.log("Outbox worker started (BullMQ)");
        return;
      } catch (err) {
        this.logger.warn(`BullMQ unavailable, using in-process poll: ${String(err)}`);
        await this.cleanupBull();
      }
    }

    this.timer = setInterval(() => {
      void this.tick();
    }, 5000);
    this.logger.log("Outbox worker started (in-process fallback)");
  }

  private async cleanupBull() {
    try {
      await this.worker?.close();
    } catch {
      /* ignore */
    }
    try {
      await this.queue?.close();
    } catch {
      /* ignore */
    }
    for (const c of this.connections) {
      try {
        await c.quit();
      } catch {
        c.disconnect();
      }
    }
    this.connections = [];
    this.worker = undefined;
    this.queue = undefined;
    this.usingBull = false;
  }

  async onModuleDestroy() {
    if (this.timer) clearInterval(this.timer);
    await this.cleanupBull();
  }

  async tick() {
    try {
      const events = await this.prisma.outboxEvent.findMany({
        where: { publishedAt: null },
        orderBy: { occurredAt: "asc" },
        take: 25,
      });
      for (const event of events) {
        this.logger.log(
          JSON.stringify({
            level: "info",
            msg: "outbox publish",
            type: event.type,
            aggregateId: event.aggregateId,
            via: this.usingBull ? "bullmq" : "in-process",
          }),
        );
        await this.prisma.outboxEvent.update({
          where: { id: event.id },
          data: {
            publishedAt: new Date(),
            attempts: { increment: 1 },
          },
        });
      }
    } catch (err) {
      this.logger.warn(`outbox tick failed: ${String(err)}`);
    }
  }
}

import { Injectable, NestMiddleware } from "@nestjs/common";
import type { NextFunction, Request, Response } from "express";
import { RateLimitService } from "./rate-limit.service";

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  constructor(private readonly rateLimit: RateLimitService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.ip ||
      "unknown";
    const ok = await this.rateLimit.hit(`ip:${ip}`, 300);
    if (!ok) {
      res.status(429).type("application/problem+json").json({
        type: "about:blank#rate_limited",
        title: "Too Many Requests",
        status: 429,
        code: "RATE_LIMITED",
        detail: "Rate limit exceeded",
        correlationId:
          (req as Request & { correlationId?: string }).correlationId ||
          "unknown",
      });
      return;
    }
    next();
  }
}

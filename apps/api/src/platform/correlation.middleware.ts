import { Injectable, NestMiddleware } from "@nestjs/common";
import { createCorrelationId } from "@rose-lighting/utils";
import type { NextFunction, Request, Response } from "express";

@Injectable()
export class CorrelationMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const id = createCorrelationId(
      (req.headers["x-correlation-id"] as string) || null,
    );
    (req as Request & { correlationId?: string }).correlationId = id;
    res.setHeader("x-correlation-id", id);
    next();
  }
}

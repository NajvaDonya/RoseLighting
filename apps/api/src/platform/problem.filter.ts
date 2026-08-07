import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from "@nestjs/common";
import type { Request, Response } from "express";

@Catch()
export class ProblemFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request & { correlationId?: string }>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const body =
      exception instanceof HttpException ? exception.getResponse() : null;
    const detail =
      typeof body === "string"
        ? body
        : body && typeof body === "object" && "message" in body
          ? Array.isArray((body as { message: unknown }).message)
            ? (body as { message: string[] }).message.join(", ")
            : String((body as { message: unknown }).message)
          : exception instanceof Error
            ? exception.message
            : "Unexpected error";
    const code =
      body && typeof body === "object" && "code" in body
        ? String((body as { code: unknown }).code)
        : status === 401
          ? "AUTH_REQUIRED"
          : status === 403
            ? "PERMISSION_DENIED"
            : status === 404
              ? "RESOURCE_NOT_FOUND"
              : status === 409
                ? "STATE_CONFLICT"
                : status === 422 || status === 400
                  ? "VALIDATION_FAILED"
                  : "INTERNAL_ERROR";

    res.status(status).type("application/problem+json").json({
      type: `about:blank#${code.toLowerCase()}`,
      title: HttpStatus[status] || "Error",
      status,
      code,
      detail,
      correlationId: req.correlationId || "unknown",
    });
  }
}

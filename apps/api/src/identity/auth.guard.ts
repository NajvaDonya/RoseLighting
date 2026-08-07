import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import type { JwtAccessPayload } from "@rose-lighting/types";
import type { Request } from "express";
import { problem } from "../platform/http-error";
import { HttpStatus } from "@nestjs/common";

export const IS_OPTIONAL_AUTH = "isOptionalAuth";
export const OptionalAuth = () => SetMetadata(IS_OPTIONAL_AUTH, true);

export type AuthRequest = Request & {
  user?: JwtAccessPayload;
  correlationId?: string;
};

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const optional = this.reflector.getAllAndOverride<boolean>(IS_OPTIONAL_AUTH, [
      context.getHandler(),
      context.getClass(),
    ]);
    const req = context.switchToHttp().getRequest<AuthRequest>();
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      if (optional) return true;
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Bearer token required");
    }
    const token = header.slice(7);
    try {
      const payload = await this.jwt.verifyAsync<JwtAccessPayload>(token, {
        secret: this.config.get<string>("JWT_ACCESS_SECRET") || "dev-access-secret",
      });
      if (payload.typ !== "access") {
        throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Invalid token type");
      }
      req.user = payload;
      return true;
    } catch (err) {
      if (optional && !(err instanceof Error && "getStatus" in err)) {
        return true;
      }
      if (err && typeof err === "object" && "getStatus" in err) throw err;
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Invalid or expired token");
    }
  }
}

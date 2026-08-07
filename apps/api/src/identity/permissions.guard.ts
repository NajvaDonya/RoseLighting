import {
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PERMISSIONS_KEY } from "./permissions.decorator";
import type { AuthRequest } from "./auth.guard";
import { problem } from "../platform/http-error";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required?.length) return true;

    const req = context.switchToHttp().getRequest<AuthRequest>();
    const perms = req.user?.permissions || [];
    const ok = required.every((p) => perms.includes(p));
    if (!ok) {
      throw problem(
        HttpStatus.FORBIDDEN,
        "PERMISSION_DENIED",
        `Missing permission: ${required.join(", ")}`,
      );
    }
    return true;
  }
}

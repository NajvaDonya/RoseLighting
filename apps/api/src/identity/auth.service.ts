import { HttpStatus, Inject, Injectable, forwardRef } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { randomInt } from "crypto";
import type { AuthTokens, JwtAccessPayload } from "@rose-lighting/types";
import { randomToken, sha256 } from "@rose-lighting/utils";
import { PrismaService } from "../platform/prisma.service";
import { RateLimitService } from "../platform/rate-limit.service";
import { problem } from "../platform/http-error";
import { SmsService } from "../notifications/sms.service";
import { CommerceService } from "../commerce/commerce.service";
import { WishlistService } from "../wishlist/wishlist.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly sms: SmsService,
    private readonly rateLimit: RateLimitService,
    @Inject(forwardRef(() => CommerceService))
    private readonly commerce: CommerceService,
    @Inject(forwardRef(() => WishlistService))
    private readonly wishlist: WishlistService,
  ) {}

  async requestOtp(phone: string): Promise<{ accepted: true }> {
    const allowed = await this.rateLimit.hit(`otp:${phone}`, 5);
    if (!allowed) {
      throw problem(HttpStatus.TOO_MANY_REQUESTS, "RATE_LIMITED", "Too many OTP requests");
    }

    const devCode = this.config.get<string>("OTP_DEV_CODE");
    const code = devCode && devCode.length >= 4 ? devCode : String(randomInt(100000, 999999));
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await this.prisma.otpChallenge.create({
      data: {
        phone,
        codeHash: sha256(code),
        expiresAt,
      },
    });

    await this.sms.sendOtp(phone, code);
    return { accepted: true };
  }

  async verifyOtp(
    phone: string,
    code: string,
    clientIp?: string,
    guestKey?: string,
  ): Promise<AuthTokens> {
    const challenge = await this.prisma.otpChallenge.findFirst({
      where: { phone, consumed: false },
      orderBy: { createdAt: "desc" },
    });

    if (!challenge || challenge.expiresAt < new Date()) {
      throw problem(HttpStatus.UNAUTHORIZED, "OTP_INVALID", "OTP expired or missing");
    }

    if (challenge.attempts >= 5) {
      throw problem(HttpStatus.UNAUTHORIZED, "OTP_LOCKED", "Too many attempts");
    }

    const ok = challenge.codeHash === sha256(code);
    await this.prisma.otpChallenge.update({
      where: { id: challenge.id },
      data: {
        attempts: { increment: 1 },
        consumed: ok,
      },
    });

    if (!ok) {
      throw problem(HttpStatus.UNAUTHORIZED, "OTP_INVALID", "Invalid OTP code");
    }

    let user = await this.prisma.user.findUnique({
      where: { phone },
      include: {
        roles: {
          include: {
            role: {
              include: { permissions: { include: { permission: true } } },
            },
          },
        },
      },
    });

    if (!user) {
      const customerRole = await this.prisma.role.findUniqueOrThrow({
        where: { key: "customer" },
      });
      user = await this.prisma.user.create({
        data: {
          phone,
          roles: { create: [{ roleId: customerRole.id }] },
        },
        include: {
          roles: {
            include: {
              role: {
                include: { permissions: { include: { permission: true } } },
              },
            },
          },
        },
      });
    }

    if (guestKey) {
      await this.commerce.mergeGuestCart(user.id, guestKey);
      await this.wishlist.mergeGuestIntoUser(user.id, guestKey);
    }

    const roles = user.roles.map((r) => r.role.key);
    const permissions = [
      ...new Set(
        user.roles.flatMap((r) =>
          r.role.permissions.map((p) => p.permission.key),
        ),
      ),
    ];

    const accessSecret =
      this.config.get<string>("JWT_ACCESS_SECRET") || "dev-access-secret";
    const refreshSecret =
      this.config.get<string>("JWT_REFRESH_SECRET") || "dev-refresh-secret";

    const accessPayload: JwtAccessPayload = {
      sub: user.id,
      phone: user.phone,
      roles,
      permissions,
      typ: "access",
    };

    const accessToken = await this.jwt.signAsync(accessPayload, {
      secret: accessSecret,
      expiresIn: "15m",
    });

    const refreshRaw = randomToken(32);
    const refreshExpires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: sha256(refreshRaw),
        expiresAt: refreshExpires,
      },
    });

    const refreshToken = await this.jwt.signAsync(
      { sub: user.id, typ: "refresh", jti: sha256(refreshRaw) },
      { secret: refreshSecret, expiresIn: "30d" },
    );

    await this.prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "auth.login",
        target: `user:${user.id}`,
        outcome: "success",
        metadata: { phone, ip: clientIp || null },
      },
    });

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, phone: user.phone, roles, permissions },
    };
  }

  async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
    const refreshSecret =
      this.config.get<string>("JWT_REFRESH_SECRET") || "dev-refresh-secret";

    let payload: { sub: string; typ: string; jti: string };
    try {
      payload = await this.jwt.verifyAsync(refreshToken, { secret: refreshSecret });
    } catch {
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Invalid or expired refresh token");
    }

    if (payload.typ !== "refresh" || !payload.sub || !payload.jti) {
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Invalid refresh token");
    }

    const stored = await this.prisma.refreshToken.findFirst({
      where: {
        userId: payload.sub,
        tokenHash: payload.jti,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
    });
    if (!stored) {
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "Invalid or expired refresh token");
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      include: {
        roles: {
          include: {
            role: {
              include: { permissions: { include: { permission: true } } },
            },
          },
        },
      },
    });
    if (!user) {
      throw problem(HttpStatus.UNAUTHORIZED, "AUTH_REQUIRED", "User not found");
    }

    const roles = user.roles.map((r) => r.role.key);
    const permissions = [
      ...new Set(
        user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.key)),
      ),
    ];

    const accessSecret =
      this.config.get<string>("JWT_ACCESS_SECRET") || "dev-access-secret";
    const accessPayload: JwtAccessPayload = {
      sub: user.id,
      phone: user.phone,
      roles,
      permissions,
      typ: "access",
    };

    const accessToken = await this.jwt.signAsync(accessPayload, {
      secret: accessSecret,
      expiresIn: "15m",
    });

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, phone: user.phone, roles, permissions },
    };
  }
}

import { HttpStatus, Injectable } from "@nestjs/common";
import { OrderStatus, Prisma } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import { UpdateUserDto } from "./dto/users.dto";

const nonCancelledOrder: Prisma.OrderWhereInput = {
  status: { not: OrderStatus.CANCELLED },
};

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async listAdminUsers(opts: {
    purchase?: string;
    colleague?: string;
    q?: string;
    cursor?: string;
    take?: number;
  }) {
    const take = Math.min(Math.max(opts.take ?? 50, 1), 100);
    const purchase = opts.purchase === "yes" || opts.purchase === "no" ? opts.purchase : "all";
    const colleague =
      opts.colleague === "yes" || opts.colleague === "no" ? opts.colleague : "all";
    const q = opts.q?.trim();

    const where: Prisma.UserWhereInput = {
      deletedAt: null,
      ...(purchase === "yes"
        ? { orders: { some: nonCancelledOrder } }
        : purchase === "no"
          ? { orders: { none: nonCancelledOrder } }
          : {}),
      ...(colleague === "yes"
        ? { isColleague: true }
        : colleague === "no"
          ? { isColleague: false }
          : {}),
      ...(q
        ? {
            OR: [
              { phone: { contains: q, mode: "insensitive" } },
              { displayName: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(opts.cursor ? { id: { gt: opts.cursor } } : {}),
    };

    const users = await this.prisma.user.findMany({
      where,
      orderBy: { id: "asc" },
      take: take + 1,
      select: {
        id: true,
        phone: true,
        displayName: true,
        isColleague: true,
        createdAt: true,
        _count: {
          select: {
            orders: { where: nonCancelledOrder },
          },
        },
      },
    });

    const page = users.slice(0, take);
    const hasMore = users.length > take;
    const ids = page.map((u) => u.id);

    const lastLoginByUser = new Map<string, Date>();
    if (ids.length > 0) {
      const logins = await this.prisma.auditLog.findMany({
        where: {
          actorId: { in: ids },
          action: "auth.login",
          outcome: "success",
        },
        orderBy: { createdAt: "desc" },
        select: { actorId: true, createdAt: true },
      });
      for (const log of logins) {
        if (!log.actorId) continue;
        if (!lastLoginByUser.has(log.actorId)) {
          lastLoginByUser.set(log.actorId, log.createdAt);
        }
      }
    }

    return {
      data: page.map((u) => {
        const orderCount = u._count.orders;
        const lastLoginAt = lastLoginByUser.get(u.id) ?? u.createdAt;
        return {
          id: u.id,
          phone: u.phone,
          displayName: u.displayName,
          isColleague: u.isColleague,
          createdAt: u.createdAt.toISOString(),
          lastLoginAt: lastLoginAt.toISOString(),
          orderCount,
          hasPurchased: orderCount > 0,
        };
      }),
      meta: {
        nextCursor: hasMore ? page[page.length - 1]?.id ?? null : null,
        hasMore,
      },
    };
  }

  async updateAdminUser(id: string, dto: UpdateUserDto) {
    const existing = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "کاربر یافت نشد.");
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: { isColleague: dto.isColleague },
      select: {
        id: true,
        phone: true,
        displayName: true,
        isColleague: true,
      },
    });

    return user;
  }
}

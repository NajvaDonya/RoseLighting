import { Injectable } from "@nestjs/common";
import {
  LeadStatus,
  OrderStatus,
  ProductStatus,
} from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";

const REVENUE_STATUSES: OrderStatus[] = [
  OrderStatus.PAID,
  OrderStatus.PREPARING,
  OrderStatus.SHIPPED,
  OrderStatus.COMPLETED,
];

const OPEN_LEAD_STATUSES: LeadStatus[] = [
  LeadStatus.NEW,
  LeadStatus.CONTACTED,
  LeadStatus.QUALIFIED,
];

const ALL_ORDER_STATUSES = Object.values(OrderStatus);
const ALL_LEAD_STATUSES = Object.values(LeadStatus);

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async summary() {
    const [orderGroups, revenueAgg, leadGroups, inventoryRows] = await Promise.all([
      this.prisma.order.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      this.prisma.order.aggregate({
        where: { status: { in: REVENUE_STATUSES } },
        _sum: { totalMinor: true },
        _count: { _all: true },
      }),
      this.prisma.lead.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      this.prisma.inventory.findMany({
        where: {
          variant: {
            deletedAt: null,
            product: {
              deletedAt: null,
              status: ProductStatus.ACTIVE,
            },
          },
        },
        include: {
          variant: { include: { product: true } },
        },
      }),
    ]);

    const ordersByStatus: Record<string, number> = {};
    for (const status of ALL_ORDER_STATUSES) {
      ordersByStatus[status] = 0;
    }
    let orderTotal = 0;
    for (const row of orderGroups) {
      ordersByStatus[row.status] = row._count._all;
      orderTotal += row._count._all;
    }

    const leadsByStatus: Record<string, number> = {};
    for (const status of ALL_LEAD_STATUSES) {
      leadsByStatus[status] = 0;
    }
    let leadTotal = 0;
    let openLeads = 0;
    for (const row of leadGroups) {
      leadsByStatus[row.status] = row._count._all;
      leadTotal += row._count._all;
      if (OPEN_LEAD_STATUSES.includes(row.status)) {
        openLeads += row._count._all;
      }
    }

    const stockItems = inventoryRows.map((r) => {
      const available = r.onHand - r.reserved;
      return {
        sku: r.variant.sku,
        productName: r.variant.product.nameFa,
        available,
      };
    });

    const lowOrOut = stockItems
      .filter((i) => i.available <= 5)
      .sort((a, b) => a.available - b.available);

    const outOfStock = stockItems.filter((i) => i.available <= 0).length;
    const lowStock = stockItems.filter((i) => i.available > 0 && i.available <= 5).length;

    return {
      orders: {
        total: orderTotal,
        byStatus: ordersByStatus,
        revenueMinor: Number(revenueAgg._sum.totalMinor ?? 0),
        currency: "IRR" as const,
      },
      leads: {
        total: leadTotal,
        open: openLeads,
        byStatus: leadsByStatus,
      },
      inventory: {
        skuCount: stockItems.length,
        lowStock,
        outOfStock,
        lowStockItems: lowOrOut.slice(0, 10),
      },
      generatedAt: new Date().toISOString(),
    };
  }
}

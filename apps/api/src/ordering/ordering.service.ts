import { HttpStatus, Injectable } from "@nestjs/common";
import {
  OrderStatus,
  PaymentStatus,
} from "@rose-lighting/database";
import { randomToken } from "@rose-lighting/utils";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import { CommerceService } from "../commerce/commerce.service";
import { InventoryService } from "../inventory/inventory.service";
import { lineTotalMinor } from "../inventory/inventory.math";
import type { CheckoutDto } from "./dto/checkout.dto";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

@Injectable()
export class OrderingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly commerce: CommerceService,
    private readonly inventory: InventoryService,
  ) {}

  private serializeOrder(order: {
    id: string;
    number: string;
    status: OrderStatus;
    currency: string;
    totalMinor: bigint;
    items: Array<{
      sku: string;
      nameFa: string;
      quantity: number;
      unitPriceMinor: bigint;
    }>;
  }) {
    return {
      id: order.id,
      number: order.number,
      status: order.status,
      currency: order.currency,
      total: {
        amountMinor: Number(order.totalMinor),
        currency: order.currency,
      },
      items: order.items.map((i) => ({
        sku: i.sku,
        name: i.nameFa,
        quantity: i.quantity,
        unitPriceMinor: Number(i.unitPriceMinor),
      })),
    };
  }

  async checkout(userId: string, dto: CheckoutDto, idempotencyKey?: string) {
    const key = idempotencyKey || `checkout:${userId}:${randomToken(8)}`;
    const existing = await this.prisma.order.findUnique({
      where: { idempotencyKey: key },
      include: { items: true },
    });
    if (existing) return this.serializeOrder(existing);

    const cart = await this.commerce.getCartEntityForCheckout(userId);
    const ship = dto.shippingAddress;

    let subtotal = 0;
    for (const item of cart.items) {
      subtotal += lineTotalMinor(Number(item.variant.priceMinor), item.quantity);
    }

    const orderNumber = `ROSE-${Date.now().toString(36).toUpperCase()}`;

    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          number: orderNumber,
          userId,
          status: OrderStatus.PLACED,
          currency: "IRR",
          subtotalMinor: BigInt(subtotal),
          totalMinor: BigInt(subtotal),
          shippingFullName: ship.fullName,
          shippingLine1: ship.line1,
          shippingCity: ship.city,
          shippingPostalCode: ship.postalCode,
          shippingPhone: ship.phone,
          idempotencyKey: key,
          items: {
            create: cart.items.map((item) => ({
              variantId: item.variantId,
              sku: item.variant.sku,
              nameFa: item.variant.product.nameFa,
              quantity: item.quantity,
              unitPriceMinor: item.variant.priceMinor,
            })),
          },
          payments: {
            create: {
              provider: "sandbox",
              status: PaymentStatus.PENDING,
              amountMinor: BigInt(subtotal),
              currency: "IRR",
            },
          },
        },
        include: { items: true },
      });

      for (const item of cart.items) {
        await this.inventory.reserve(item.variantId, item.quantity, created.id, tx);
      }

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return created;
    });

    return this.serializeOrder(order);
  }

  async getOrder(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: true },
    });
    if (!order) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Order not found");
    }
    return this.serializeOrder(order);
  }

  async listAdminOrders(status?: OrderStatus, cursor?: string) {
    const take = 20;
    const orders = await this.prisma.order.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(cursor ? { id: { lt: cursor } } : {}),
      },
      include: { items: true },
      orderBy: { createdAt: "desc" },
      take: take + 1,
    });
    const page = orders.slice(0, take);
    const hasMore = orders.length > take;
    return {
      data: page.map((o) => this.serializeOrder(o)),
      meta: {
        hasMore,
        nextCursor: hasMore ? page[page.length - 1]?.id ?? null : null,
      },
    };
  }

  async getAdminOrder(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Order not found");
    }
    return this.serializeOrder(order);
  }

  async getOrderInvoiceHtml(userId: string, orderId: string): Promise<string> {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: true },
    });
    if (!order) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Order not found");
    }
    if (order.status !== OrderStatus.PAID) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "Invoice only for paid orders");
    }

    const rows = order.items
      .map(
        (i) =>
          `<tr><td>${escapeHtml(i.nameFa)}</td><td dir="ltr">${escapeHtml(i.sku)}</td><td>${i.quantity}</td><td>${Number(i.unitPriceMinor).toLocaleString("fa-IR")}</td></tr>`,
      )
      .join("");

    return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8"/>
  <title>فاکتور ${escapeHtml(order.number)}</title>
  <style>
    body { font-family: Tahoma, sans-serif; margin: 2rem; color: #1a1a1a; }
    h1 { font-size: 1.5rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1.5rem; }
    th, td { border: 1px solid #ccc; padding: 0.5rem; text-align: right; }
    .total { margin-top: 1rem; font-weight: bold; }
  </style>
</head>
<body>
  <h1>فاکتور فروش — Rose Lighting</h1>
  <p>شماره سفارش: ${escapeHtml(order.number)}</p>
  <p>شناسه: ${order.id}</p>
  <p>گیرنده: ${escapeHtml(order.shippingFullName)} — ${escapeHtml(order.shippingCity)}</p>
  <table>
    <thead><tr><th>محصول</th><th>SKU</th><th>تعداد</th><th>قیمت واحد (ریال)</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="total">جمع کل: ${Number(order.totalMinor).toLocaleString("fa-IR")} ریال</p>
</body>
</html>`;
  }

  async completeSandboxPayment(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: true, payments: true },
    });
    if (!order) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Order not found");
    }
    if (order.status === OrderStatus.PAID) {
      return this.serializeOrder(order);
    }
    if (order.status !== OrderStatus.PLACED) {
      throw problem(
        HttpStatus.CONFLICT,
        "STATE_CONFLICT",
        "Order is not awaiting payment",
      );
    }

    const payment = order.payments.find((p) => p.status === PaymentStatus.PENDING);
    if (!payment) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "No pending payment");
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: PaymentStatus.SUCCEEDED,
          providerReference: `sandbox-${order.id}`,
        },
      });
      const paid = await tx.order.update({
        where: { id: order.id },
        data: { status: OrderStatus.PAID },
        include: { items: true },
      });
      for (const item of order.items) {
        await this.inventory.sale(item.variantId, item.quantity, order.id, tx);
      }
      await tx.outboxEvent.create({
        data: {
          type: "order.paid",
          aggregateId: order.id,
          version: 1,
          payload: {
            orderId: order.id,
            orderNumber: order.number,
            userId: order.userId,
            totalMinor: Number(order.totalMinor),
            currency: order.currency,
          },
        },
      });
      return paid;
    });

    return this.serializeOrder(updated);
  }
}

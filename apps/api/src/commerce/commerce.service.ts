import { HttpStatus, Injectable } from "@nestjs/common";
import { randomToken } from "@rose-lighting/utils";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import { lineTotalMinor } from "../inventory/inventory.math";

const cartInclude = {
  items: {
    include: {
      variant: {
        include: { product: true },
      },
    },
  },
} as const;

@Injectable()
export class CommerceService {
  constructor(private readonly prisma: PrismaService) {}

  private async resolveCart(userId?: string, guestKey?: string) {
    if (userId) {
      let cart = await this.prisma.cart.findFirst({
        where: { userId },
        include: cartInclude,
      });
      if (!cart) {
        cart = await this.prisma.cart.create({
          data: { userId },
          include: cartInclude,
        });
      }
      return cart;
    }

    if (!guestKey) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        "X-Guest-Key required for guest carts",
      );
    }

    let cart = await this.prisma.cart.findUnique({
      where: { guestKey },
      include: cartInclude,
    });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { guestKey },
        include: cartInclude,
      });
    }
    return cart;
  }

  private serialize(cart: Awaited<ReturnType<CommerceService["resolveCart"]>>) {
    const items = cart.items.map((item) => {
      const unit = Number(item.variant.priceMinor);
      const line = lineTotalMinor(unit, item.quantity);
      return {
        variantId: item.variantId,
        sku: item.variant.sku,
        name: item.variant.product.nameFa,
        quantity: item.quantity,
        unitPrice: { amountMinor: unit, currency: item.variant.currency },
        lineTotal: { amountMinor: line, currency: item.variant.currency },
      };
    });
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal.amountMinor, 0);
    return {
      id: cart.id,
      guestKey: cart.guestKey,
      items,
      subtotal: { amountMinor: subtotal, currency: "IRR" },
    };
  }

  async getCart(userId?: string, guestKey?: string) {
    const cart = await this.resolveCart(userId, guestKey || undefined);
    return this.serialize(cart);
  }

  async addItem(
    userId: string | undefined,
    guestKey: string | undefined,
    variantId: string,
    quantity: number,
  ) {
    const variant = await this.prisma.productVariant.findFirst({
      where: { id: variantId, deletedAt: null },
    });
    if (!variant) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Variant not found");
    }

    const key = guestKey || (userId ? undefined : randomToken(16));
    const cart = await this.resolveCart(userId, key);

    const existing = cart.items.find((i) => i.variantId === variantId);
    if (existing) {
      await this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
    } else {
      await this.prisma.cartItem.create({
        data: { cartId: cart.id, variantId, quantity },
      });
    }

    return this.getCart(userId, cart.guestKey || key);
  }

  async getCartEntityForCheckout(userId: string) {
    const cart = await this.prisma.cart.findFirst({
      where: { userId },
      include: cartInclude,
    });
    if (!cart || cart.items.length === 0) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "Cart is empty");
    }
    return cart;
  }

  async clearCartItems(cartId: string) {
    await this.prisma.cartItem.deleteMany({ where: { cartId } });
  }

  async mergeGuestCart(userId: string, guestKey: string) {
    const guestCart = await this.prisma.cart.findUnique({
      where: { guestKey },
      include: cartInclude,
    });
    if (!guestCart || guestCart.items.length === 0) return;

    let userCart = await this.prisma.cart.findFirst({
      where: { userId },
      include: cartInclude,
    });
    if (!userCart) {
      userCart = await this.prisma.cart.create({
        data: { userId },
        include: cartInclude,
      });
    }

    await this.prisma.$transaction(async (tx) => {
      const freshUserCart = await tx.cart.findFirst({
        where: { userId },
        include: cartInclude,
      });
      const targetCart =
        freshUserCart ??
        (await tx.cart.create({
          data: { userId },
          include: cartInclude,
        }));

      for (const item of guestCart.items) {
        const existing = targetCart.items.find((i) => i.variantId === item.variantId);
        if (existing) {
          await tx.cartItem.update({
            where: { id: existing.id },
            data: { quantity: existing.quantity + item.quantity },
          });
        } else {
          await tx.cartItem.create({
            data: {
              cartId: targetCart.id,
              variantId: item.variantId,
              quantity: item.quantity,
            },
          });
        }
      }
      await tx.cartItem.deleteMany({ where: { cartId: guestCart.id } });
      await tx.cart.delete({ where: { id: guestCart.id } });
    });
  }
}

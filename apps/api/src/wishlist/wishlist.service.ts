import { HttpStatus, Injectable } from "@nestjs/common";
import { ProductStatus } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";

function money(amountMinor: bigint | number, currency = "IRR") {
  return { amountMinor: Number(amountMinor), currency };
}

@Injectable()
export class WishlistService {
  constructor(private readonly prisma: PrismaService) {}

  private async resolveWishlist(userId?: string, guestKey?: string) {
    if (userId) {
      let wishlist = await this.prisma.wishlist.findFirst({
        where: { userId },
        orderBy: { createdAt: "asc" },
      });
      if (!wishlist) {
        wishlist = await this.prisma.wishlist.create({ data: { userId } });
      }
      return wishlist;
    }

    if (!guestKey?.trim()) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "guestKey required");
    }

    let wishlist = await this.prisma.wishlist.findFirst({
      where: { guestKey, userId: null },
      orderBy: { createdAt: "asc" },
    });
    if (!wishlist) {
      wishlist = await this.prisma.wishlist.create({ data: { guestKey } });
    }
    return wishlist;
  }

  private async serialize(wishlistId: string) {
    const items = await this.prisma.wishlistItem.findMany({
      where: { wishlistId },
      include: {
        product: {
          include: {
            variants: {
              where: { deletedAt: null },
              orderBy: { priceMinor: "asc" },
              take: 1,
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return {
      id: wishlistId,
      items: items
        .filter((item) => item.product.deletedAt == null && item.product.status === ProductStatus.ACTIVE)
        .map((item) => ({
          id: item.id,
          productId: item.productId,
          slug: item.product.slug,
          name: item.product.nameFa,
          imageUrl: item.product.imageUrl,
          price: item.product.variants[0]
            ? money(item.product.variants[0].priceMinor, item.product.variants[0].currency)
            : money(0),
          variantId: item.product.variants[0]?.id ?? null,
          createdAt: item.createdAt.toISOString(),
        })),
    };
  }

  async get(userId?: string, guestKey?: string) {
    const wishlist = await this.resolveWishlist(userId, guestKey);
    return this.serialize(wishlist.id);
  }

  async add(productId: string, userId?: string, guestKey?: string) {
    const product = await this.prisma.product.findFirst({
      where: { id: productId, deletedAt: null, status: ProductStatus.ACTIVE },
    });
    if (!product) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "محصول یافت نشد.");
    }

    const wishlist = await this.resolveWishlist(userId, guestKey);
    await this.prisma.wishlistItem.upsert({
      where: {
        wishlistId_productId: { wishlistId: wishlist.id, productId },
      },
      update: {},
      create: { wishlistId: wishlist.id, productId },
    });

    return this.serialize(wishlist.id);
  }

  async remove(productId: string, userId?: string, guestKey?: string) {
    const wishlist = await this.resolveWishlist(userId, guestKey);
    await this.prisma.wishlistItem.deleteMany({
      where: { wishlistId: wishlist.id, productId },
    });
    return this.serialize(wishlist.id);
  }

  async mergeGuestIntoUser(userId: string, guestKey?: string | null) {
    if (!guestKey) return;
    const guest = await this.prisma.wishlist.findFirst({
      where: { guestKey, userId: null },
      include: { items: true },
    });
    if (!guest?.items.length) return;

    const userWishlist = await this.resolveWishlist(userId);
    for (const item of guest.items) {
      await this.prisma.wishlistItem.upsert({
        where: {
          wishlistId_productId: {
            wishlistId: userWishlist.id,
            productId: item.productId,
          },
        },
        update: {},
        create: { wishlistId: userWishlist.id, productId: item.productId },
      });
    }
    await this.prisma.wishlistItem.deleteMany({ where: { wishlistId: guest.id } });
    await this.prisma.wishlist.delete({ where: { id: guest.id } }).catch(() => undefined);
  }
}

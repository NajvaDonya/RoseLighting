import { HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import {
  AdjustSupplierPricesDto,
  CreateSupplierDto,
  PriceAdjustMode,
  PriceAdjustTarget,
  UpdateSupplierDto,
} from "./dto/suppliers.dto";

function applyDelta(current: bigint, mode: PriceAdjustMode, value: number): bigint {
  const base = Number(current);
  const next =
    mode === PriceAdjustMode.PERCENT
      ? Math.round(base * (1 + value / 100))
      : base + value;
  return BigInt(Math.max(0, next));
}

@Injectable()
export class SuppliersService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const suppliers = await this.prisma.supplier.findMany({
      where: { deletedAt: null },
      include: {
        _count: {
          select: { products: { where: { deletedAt: null } } },
        },
      },
      orderBy: { nameFa: "asc" },
    });

    return {
      data: suppliers.map((s) => ({
        id: s.id,
        nameFa: s.nameFa,
        nameEn: s.nameEn,
        phone: s.phone,
        note: s.note,
        productCount: s._count.products,
      })),
    };
  }

  async create(dto: CreateSupplierDto) {
    const supplier = await this.prisma.supplier.create({
      data: {
        nameFa: dto.nameFa,
        nameEn: dto.nameEn,
        phone: dto.phone,
        note: dto.note,
      },
    });
    return {
      id: supplier.id,
      nameFa: supplier.nameFa,
      nameEn: supplier.nameEn,
      phone: supplier.phone,
      note: supplier.note,
      productCount: 0,
    };
  }

  async update(id: string, dto: UpdateSupplierDto) {
    const existing = await this.prisma.supplier.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
    }

    const supplier = await this.prisma.supplier.update({
      where: { id },
      data: {
        ...(dto.nameFa !== undefined ? { nameFa: dto.nameFa } : {}),
        ...(dto.nameEn !== undefined ? { nameEn: dto.nameEn } : {}),
        ...(dto.phone !== undefined ? { phone: dto.phone } : {}),
        ...(dto.note !== undefined ? { note: dto.note } : {}),
      },
      include: {
        _count: {
          select: { products: { where: { deletedAt: null } } },
        },
      },
    });

    return {
      id: supplier.id,
      nameFa: supplier.nameFa,
      nameEn: supplier.nameEn,
      phone: supplier.phone,
      note: supplier.note,
      productCount: supplier._count.products,
    };
  }

  async delete(id: string) {
    const existing = await this.prisma.supplier.findFirst({
      where: { id, deletedAt: null },
      include: {
        _count: {
          select: { products: { where: { deletedAt: null } } },
        },
      },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
    }
    if (existing._count.products > 0) {
      throw problem(
        HttpStatus.CONFLICT,
        "STATE_CONFLICT",
        "ابتدا محصولات این تأمین‌کننده را تغییر دهید",
      );
    }

    await this.prisma.supplier.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { deleted: true, id };
  }

  async previewAdjust(id: string) {
    const supplier = await this.prisma.supplier.findFirst({
      where: { id, deletedAt: null },
    });
    if (!supplier) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
    }

    const products = await this.prisma.product.findMany({
      where: { supplierId: id, deletedAt: null },
      select: {
        id: true,
        variants: {
          where: { deletedAt: null },
          select: { id: true },
        },
      },
    });

    return {
      supplierId: id,
      updatedProducts: products.length,
      updatedVariants: products.reduce((sum, p) => sum + p.variants.length, 0),
    };
  }

  async adjustPrices(id: string, dto: AdjustSupplierPricesDto) {
    if (dto.value === 0) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "مقدار تغییر نمی‌تواند صفر باشد.");
    }

    const supplier = await this.prisma.supplier.findFirst({
      where: { id, deletedAt: null },
    });
    if (!supplier) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
    }

    const products = await this.prisma.product.findMany({
      where: { supplierId: id, deletedAt: null },
      include: {
        variants: { where: { deletedAt: null } },
      },
    });

    let updatedVariants = 0;

    await this.prisma.$transaction(async (tx) => {
      for (const product of products) {
        for (const variant of product.variants) {
          const data: { purchasePriceMinor?: bigint; priceMinor?: bigint } = {};
          if (
            dto.target === PriceAdjustTarget.PURCHASE ||
            dto.target === PriceAdjustTarget.BOTH
          ) {
            data.purchasePriceMinor = applyDelta(
              variant.purchasePriceMinor,
              dto.mode,
              dto.value,
            );
          }
          if (
            dto.target === PriceAdjustTarget.SELL ||
            dto.target === PriceAdjustTarget.BOTH
          ) {
            data.priceMinor = applyDelta(variant.priceMinor, dto.mode, dto.value);
          }
          await tx.productVariant.update({
            where: { id: variant.id },
            data,
          });
          updatedVariants += 1;
        }
      }
    });

    return {
      updatedProducts: products.length,
      updatedVariants,
    };
  }
}

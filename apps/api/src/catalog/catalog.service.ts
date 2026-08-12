import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Prisma, ProductOrigin, ProductStatus } from "@rose-lighting/database";
import {
  generateProductDescriptionFa,
  generateProductSlug,
  type ProductSeoOrigin,
} from "@rose-lighting/utils";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import type { CreateProductDto } from "./dto/create-product.dto";
import type { UpdateProductDto } from "./dto/update-product.dto";
import { mapProductAttributes, resolveCategoryFilterIds } from "./product-attributes";
import {
  buildProductImportTemplateCsv,
  parseProductCsv,
  type ProductCsvRow,
} from "./product-csv-import";

const MAX_IMPORT_ROWS = 200;

type SeoCategory = {
  slug: string;
  nameFa: string;
  parent?: { nameFa: string } | null;
};

function money(amountMinor: bigint | number, currency = "IRR") {
  return { amountMinor: Number(amountMinor), currency };
}

export type CategoryNode = {
  id: string;
  slug: string;
  name: string;
  children: CategoryNode[];
};

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  async listCategories(): Promise<{ data: CategoryNode[] }> {
    const roots = await this.prisma.category.findMany({
      where: { parentId: null, deletedAt: null },
      include: {
        children: {
          where: { deletedAt: null },
          include: { children: { where: { deletedAt: null } } },
        },
      },
      orderBy: { nameFa: "asc" },
    });

    const mapNode = (c: {
      id: string;
      slug: string;
      nameFa: string;
      children?: Array<{
        id: string;
        slug: string;
        nameFa: string;
        children?: Array<{ id: string; slug: string; nameFa: string; children?: never[] }>;
      }>;
    }): CategoryNode => ({
      id: c.id,
      slug: c.slug,
      name: c.nameFa,
      children: (c.children || []).map(mapNode),
    });

    return { data: roots.map(mapNode) };
  }

  async listProducts(categorySlug?: string, cursor?: string, q?: string) {
    const take = 20;
    const categoryIds = categorySlug
      ? await resolveCategoryFilterIds(async (slug) => {
          return this.prisma.category.findUnique({
            where: { slug, deletedAt: null },
            include: { children: { where: { deletedAt: null }, select: { id: true } } },
          });
        }, categorySlug)
      : undefined;

    const query = q?.trim();
    const products = await this.prisma.product.findMany({
      where: {
        deletedAt: null,
        status: ProductStatus.ACTIVE,
        ...(categoryIds?.length ? { categoryId: { in: categoryIds } } : {}),
        ...(cursor ? { id: { gt: cursor } } : {}),
        ...(query
          ? {
              OR: [
                { nameFa: { contains: query, mode: "insensitive" } },
                { nameEn: { contains: query, mode: "insensitive" } },
                { slug: { contains: query, mode: "insensitive" } },
                { descriptionFa: { contains: query, mode: "insensitive" } },
                { variants: { some: { sku: { contains: query, mode: "insensitive" }, deletedAt: null } } },
              ],
            }
          : {}),
      },
      include: {
        category: { include: { parent: true } },
        supplier: true,
        variants: { where: { deletedAt: null }, orderBy: { priceMinor: "asc" }, take: 1 },
      },
      orderBy: { id: "asc" },
      take: take + 1,
    });

    const page = products.slice(0, take);
    const hasMore = products.length > take;
    return {
      data: page.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.nameFa,
        status: p.status,
        imageUrl: p.imageUrl,
        price: money(p.variants[0]?.priceMinor ?? 0n, p.variants[0]?.currency || "IRR"),
        purchasePrice: money(
          p.variants[0]?.purchasePriceMinor ?? 0n,
          p.variants[0]?.currency || "IRR",
        ),
        supplier: p.supplier
          ? { id: p.supplier.id, name: p.supplier.nameFa }
          : null,
        attributes: mapProductAttributes(p.category, p.origin),
      })),
      meta: {
        nextCursor: hasMore ? page[page.length - 1]?.id ?? null : null,
        hasMore,
      },
    };
  }

  async getBySlug(slug: string) {
    const product = await this.prisma.product.findFirst({
      where: { slug, deletedAt: null },
      include: {
        category: { include: { parent: true } },
        supplier: true,
        variants: {
          where: { deletedAt: null },
          include: { inventoryItems: true },
        },
      },
    });
    if (!product) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "محصول یافت نشد.");
    }

    const first = product.variants[0];
    return {
      id: product.id,
      slug: product.slug,
      name: product.nameFa,
      status: product.status,
      imageUrl: product.imageUrl,
      description: product.descriptionFa,
      price: money(first?.priceMinor ?? 0n, first?.currency || "IRR"),
      attributes: mapProductAttributes(product.category, product.origin),
      supplier: product.supplier
        ? { id: product.supplier.id, name: product.supplier.nameFa }
        : null,
      category: {
        id: product.category.id,
        slug: product.category.slug,
        name: product.category.nameFa,
        children: [] as [],
      },
      variants: product.variants.map((v) => {
        const inv = v.inventoryItems[0];
        const available = inv ? Math.max(0, inv.onHand - inv.reserved) : 0;
        return {
          id: v.id,
          sku: v.sku,
          price: money(v.priceMinor, v.currency),
          purchasePrice: money(v.purchasePriceMinor, v.currency),
          available,
        };
      }),
    };
  }

  async createProduct(dto: CreateProductDto) {
    const warehouse = await this.prisma.warehouse.findUnique({
      where: { code: "MAIN" },
    });
    if (!warehouse) {
      throw problem(HttpStatus.CONFLICT, "STATE_CONFLICT", "MAIN warehouse missing");
    }

    const origin = dto.origin ?? ProductOrigin.DOMESTIC;
    const category = await this.prisma.category.findFirst({
      where: { id: dto.categoryId, deletedAt: null },
      include: { parent: true },
    });
    if (!category) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "دسته یافت نشد.");
    }

    const seo = this.buildProductSeoFields(dto, category, origin);

    await this.ensureSlugAvailable(seo.slug);
    await this.ensureSkusAvailable(dto.variants.map((v) => v.sku));

    const supplier = await this.prisma.supplier.findFirst({
      where: { id: dto.supplierId, deletedAt: null },
    });
    if (!supplier) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
    }

    let imageUrl = dto.imageUrl;
    if (dto.imageMediaId) {
      const asset = await this.prisma.mediaAsset.findFirst({
        where: { id: dto.imageMediaId, deletedAt: null },
      });
      if (!asset) {
        throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تصویر انتخاب‌شده یافت نشد.");
      }
      imageUrl = asset.url;
    }

    let product;
    try {
      product = await this.prisma.product.create({
        data: {
          slug: seo.slug,
          nameFa: dto.nameFa,
          nameEn: dto.nameEn,
          descriptionFa: seo.descriptionFa,
          descriptionEn: dto.descriptionEn,
          categoryId: dto.categoryId,
          brandId: dto.brandId,
          supplierId: dto.supplierId,
          origin,
          imageUrl,
          status: ProductStatus.ACTIVE,
          variants: {
            create: dto.variants.map((v) => ({
              sku: v.sku,
              priceMinor: BigInt(v.priceMinor),
              purchasePriceMinor: BigInt(v.purchasePriceMinor),
              currency: v.currency || "IRR",
            })),
          },
        },
        include: { variants: true },
      });
    } catch (err) {
      this.rethrowUniqueConstraint(err);
    }

    for (const variant of product.variants) {
      const match = dto.variants.find((v) => v.sku === variant.sku);
      await this.prisma.inventory.create({
        data: {
          warehouseId: warehouse.id,
          variantId: variant.id,
          onHand: match?.onHand ?? 0,
          reserved: 0,
        },
      });
    }

    return this.getBySlug(product.slug);
  }

  private buildProductSeoFields(
    dto: Pick<CreateProductDto, "nameFa" | "slug" | "descriptionFa" | "variants">,
    category: SeoCategory,
    origin: ProductOrigin,
  ): { slug: string; descriptionFa: string } {
    const firstVariant = dto.variants[0];
    const attributes = mapProductAttributes(category, origin);
    const categoryLabel =
      attributes.family === attributes.style
        ? attributes.family
        : `${attributes.family} · ${attributes.style}`;
    const input = {
      nameFa: dto.nameFa,
      categorySlug: category.slug,
      categoryLabel,
      origin: origin as ProductSeoOrigin,
      sku: firstVariant?.sku,
      priceMinor: firstVariant?.priceMinor,
    };

    return {
      slug: dto.slug?.trim() || generateProductSlug(input),
      descriptionFa: dto.descriptionFa?.trim() || generateProductDescriptionFa(input),
    };
  }

  private async ensureSlugAvailable(slug: string) {
    const existing = await this.prisma.product.findUnique({ where: { slug } });
    if (!existing) return;
    if (!existing.deletedAt) {
      throw problem(
        HttpStatus.CONFLICT,
        "STATE_CONFLICT",
        "این نامک (URL) قبلاً استفاده شده است.",
      );
    }
    await this.prisma.product.update({
      where: { id: existing.id },
      data: { slug: `${slug}-archived-${existing.id.slice(0, 8)}` },
    });
  }

  private async ensureSkusAvailable(skus: string[]) {
    for (const sku of skus) {
      const existing = await this.prisma.productVariant.findUnique({ where: { sku } });
      if (!existing) continue;
      if (!existing.deletedAt) {
        throw problem(
          HttpStatus.CONFLICT,
          "STATE_CONFLICT",
          "این کد کالا قبلاً استفاده شده است.",
        );
      }
      await this.prisma.productVariant.update({
        where: { id: existing.id },
        data: { sku: `${sku}-archived-${existing.id.slice(0, 8)}` },
      });
    }
  }

  private rethrowUniqueConstraint(err: unknown): never {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      const target = Array.isArray(err.meta?.target)
        ? err.meta.target.join(",")
        : String(err.meta?.target ?? "");
      if (target.includes("slug")) {
        throw problem(
          HttpStatus.CONFLICT,
          "STATE_CONFLICT",
          "این نامک (URL) قبلاً استفاده شده است.",
        );
      }
      if (target.includes("sku")) {
        throw problem(
          HttpStatus.CONFLICT,
          "STATE_CONFLICT",
          "این کد کالا قبلاً استفاده شده است.",
        );
      }
    }
    throw err;
  }

  getProductImportTemplateCsv(): string {
    return buildProductImportTemplateCsv();
  }

  async importProductsFromCsv(file?: Express.Multer.File) {
    if (!file?.buffer?.length) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "فایل الزامی است.");
    }

    const content = file.buffer.toString("utf8");
    const parsed = parseProductCsv(content);
    if (parsed.error) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", parsed.error);
    }
    if (parsed.rows.length === 0) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "هیچ ردیف داده‌ای یافت نشد.");
    }
    if (parsed.rows.length > MAX_IMPORT_ROWS) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        `حداکثر ${MAX_IMPORT_ROWS} ردیف در هر فایل مجاز است.`,
      );
    }

    let created = 0;
    const errors: Array<{ row: number; message: string }> = [];

    for (const { rowNumber, data } of parsed.rows) {
      try {
        const dto = await this.mapCsvRowToCreateDto(data);
        await this.createProduct(dto);
        created += 1;
      } catch (err) {
        errors.push({ row: rowNumber, message: this.extractErrorMessage(err) });
      }
    }

    return {
      total: parsed.rows.length,
      created,
      failed: errors.length,
      errors,
    };
  }

  private async mapCsvRowToCreateDto(row: ProductCsvRow): Promise<CreateProductDto> {
    const required: Array<keyof ProductCsvRow> = [
      "nameFa",
      "categorySlug",
      "supplierName",
      "origin",
      "sku",
      "purchasePriceMinor",
      "priceMinor",
    ];
    for (const key of required) {
      if (!row[key]) {
        throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", `مقدار «${key}» الزامی است.`);
      }
    }

    const origin = row.origin.toUpperCase();
    if (origin !== ProductOrigin.IMPORTED && origin !== ProductOrigin.DOMESTIC) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        "origin باید IMPORTED یا DOMESTIC باشد.",
      );
    }

    const purchasePriceMinor = Number(row.purchasePriceMinor);
    const priceMinor = Number(row.priceMinor);
    const onHand = row.onHand ? Number(row.onHand) : 0;
    if (
      !Number.isInteger(purchasePriceMinor) ||
      purchasePriceMinor < 0 ||
      !Number.isInteger(priceMinor) ||
      priceMinor < 0 ||
      !Number.isInteger(onHand) ||
      onHand < 0
    ) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        "قیمت‌ها و موجودی باید عدد صحیح غیرمنفی باشند.",
      );
    }

    const category = await this.prisma.category.findFirst({
      where: { slug: row.categorySlug, deletedAt: null },
      include: { parent: true },
    });
    if (!category) {
      throw problem(
        HttpStatus.NOT_FOUND,
        "RESOURCE_NOT_FOUND",
        `دسته یافت نشد: ${row.categorySlug}`,
      );
    }

    const supplier = await this.prisma.supplier.findFirst({
      where: { nameFa: row.supplierName, deletedAt: null },
    });
    if (!supplier) {
      throw problem(
        HttpStatus.NOT_FOUND,
        "RESOURCE_NOT_FOUND",
        `تأمین‌کننده یافت نشد: ${row.supplierName}`,
      );
    }

    const seo = this.buildProductSeoFields(
      {
        nameFa: row.nameFa,
        slug: row.slug,
        descriptionFa: row.descriptionFa,
        variants: [{ sku: row.sku, priceMinor, purchasePriceMinor, onHand, currency: "IRR" }],
      },
      category,
      origin as ProductOrigin,
    );

    return {
      nameFa: row.nameFa,
      slug: seo.slug,
      descriptionFa: seo.descriptionFa,
      categoryId: category.id,
      supplierId: supplier.id,
      origin: origin as ProductOrigin,
      ...(row.imageUrl ? { imageUrl: row.imageUrl } : {}),
      variants: [
        {
          sku: row.sku,
          purchasePriceMinor,
          priceMinor,
          currency: "IRR",
          onHand,
        },
      ],
    };
  }

  private extractErrorMessage(err: unknown): string {
    if (err instanceof HttpException) {
      const body = err.getResponse();
      if (typeof body === "string") return body;
      if (body && typeof body === "object" && "message" in body) {
        const msg = (body as { message: unknown }).message;
        if (Array.isArray(msg)) return msg.join(", ");
        if (typeof msg === "string") return msg;
      }
    }
    if (err instanceof Error) return err.message;
    return "خطای ناشناخته";
  }

  async updateProduct(id: string, dto: UpdateProductDto) {
    const existing = await this.prisma.product.findFirst({
      where: { id, deletedAt: null },
      include: { category: { include: { parent: true } }, variants: { where: { deletedAt: null } } },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "محصول یافت نشد.");
    }

    let category = existing.category;
    if (dto.categoryId && dto.categoryId !== existing.categoryId) {
      const next = await this.prisma.category.findFirst({
        where: { id: dto.categoryId, deletedAt: null },
        include: { parent: true },
      });
      if (!next) {
        throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "دسته یافت نشد.");
      }
      category = next;
    }

    if (dto.supplierId && dto.supplierId !== existing.supplierId) {
      const supplier = await this.prisma.supplier.findFirst({
        where: { id: dto.supplierId, deletedAt: null },
      });
      if (!supplier) {
        throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تأمین‌کننده یافت نشد.");
      }
    }

    let imageUrl = dto.imageUrl !== undefined ? dto.imageUrl : existing.imageUrl;
    if (dto.imageMediaId) {
      const asset = await this.prisma.mediaAsset.findFirst({
        where: { id: dto.imageMediaId, deletedAt: null },
      });
      if (!asset) {
        throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "تصویر انتخاب‌شده یافت نشد.");
      }
      imageUrl = asset.url;
    }

    const origin = dto.origin ?? existing.origin;
    const nameFa = dto.nameFa?.trim() || existing.nameFa;
    const seo = this.buildProductSeoFields(
      {
        nameFa,
        slug: dto.slug,
        descriptionFa: dto.descriptionFa,
        variants: existing.variants.map((v) => ({
          sku: v.sku,
          priceMinor: Number(v.priceMinor),
          purchasePriceMinor: Number(v.purchasePriceMinor),
        })),
      },
      category,
      origin,
    );

    if (seo.slug !== existing.slug) {
      await this.ensureSlugAvailable(seo.slug);
    }

    try {
      const product = await this.prisma.product.update({
        where: { id },
        data: {
          slug: seo.slug,
          nameFa,
          nameEn: dto.nameEn !== undefined ? dto.nameEn : existing.nameEn,
          descriptionFa: seo.descriptionFa,
          descriptionEn:
            dto.descriptionEn !== undefined ? dto.descriptionEn : existing.descriptionEn,
          categoryId: dto.categoryId ?? existing.categoryId,
          supplierId: dto.supplierId ?? existing.supplierId,
          origin,
          status: dto.status ?? existing.status,
          imageUrl,
          version: { increment: 1 },
        },
      });
      return this.getBySlug(product.slug);
    } catch (err) {
      this.rethrowUniqueConstraint(err);
    }
  }

  async deleteProduct(id: string) {
    const product = await this.prisma.product.findFirst({
      where: { id, deletedAt: null },
    });
    if (!product) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Product not found");
    }

    const now = new Date();
    await this.prisma.$transaction([
      this.prisma.productVariant.updateMany({
        where: { productId: id, deletedAt: null },
        data: { deletedAt: now },
      }),
      this.prisma.product.update({
        where: { id },
        data: { deletedAt: now, status: ProductStatus.ARCHIVED },
      }),
    ]);

    return { deleted: true, id };
  }
}

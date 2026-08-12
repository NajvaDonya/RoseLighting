import { HttpStatus, Injectable } from "@nestjs/common";
import { Prisma } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";

@Injectable()
export class CollectionsService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(
    row: {
      id: string;
      slug: string;
      titleFa: string;
      titleEn: string | null;
      description: string | null;
      coverUrl: string | null;
      heroUrl: string | null;
      published: boolean;
      sortOrder: number;
      updatedAt: Date;
      _count?: { products: number };
    },
  ) {
    return {
      id: row.id,
      slug: row.slug,
      titleFa: row.titleFa,
      titleEn: row.titleEn,
      description: row.description,
      coverUrl: row.coverUrl,
      heroUrl: row.heroUrl,
      published: row.published,
      sortOrder: row.sortOrder,
      productCount: row._count?.products ?? 0,
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  async list() {
    const rows = await this.prisma.collection.findMany({
      where: { deletedAt: null },
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
      include: { _count: { select: { products: true } } },
    });
    return { data: rows.map((r) => this.serialize(r)) };
  }

  async create(body: {
    slug: string;
    titleFa: string;
    titleEn?: string;
    description?: string;
    coverUrl?: string;
    heroUrl?: string;
    published?: boolean;
    sortOrder?: number;
  }) {
    if (!body.slug?.trim() || !body.titleFa?.trim()) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "عنوان و نامک الزامی است.");
    }
    try {
      const row = await this.prisma.collection.create({
        data: {
          slug: body.slug.trim(),
          titleFa: body.titleFa.trim(),
          titleEn: body.titleEn?.trim() || null,
          description: body.description?.trim() || null,
          coverUrl: body.coverUrl || null,
          heroUrl: body.heroUrl || null,
          published: body.published ?? false,
          sortOrder: body.sortOrder ?? 0,
        },
        include: { _count: { select: { products: true } } },
      });
      return this.serialize(row);
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        throw problem(HttpStatus.CONFLICT, "CONFLICT", "این نامک قبلاً استفاده شده است.");
      }
      throw err;
    }
  }

  async update(
    id: string,
    body: {
      slug?: string;
      titleFa?: string;
      titleEn?: string | null;
      description?: string | null;
      coverUrl?: string | null;
      heroUrl?: string | null;
      published?: boolean;
      sortOrder?: number;
      productIds?: string[];
    },
  ) {
    const existing = await this.prisma.collection.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "مجموعه یافت نشد.");
    }

    if (body.productIds) {
      await this.prisma.$transaction([
        this.prisma.collectionProduct.deleteMany({ where: { collectionId: id } }),
        this.prisma.collectionProduct.createMany({
          data: body.productIds.map((productId, index) => ({
            collectionId: id,
            productId,
            sortOrder: index * 10,
          })),
          skipDuplicates: true,
        }),
      ]);
    }

    try {
      const row = await this.prisma.collection.update({
        where: { id },
        data: {
          ...(body.slug !== undefined ? { slug: body.slug.trim() } : {}),
          ...(body.titleFa !== undefined ? { titleFa: body.titleFa.trim() } : {}),
          ...(body.titleEn !== undefined ? { titleEn: body.titleEn } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.coverUrl !== undefined ? { coverUrl: body.coverUrl } : {}),
          ...(body.heroUrl !== undefined ? { heroUrl: body.heroUrl } : {}),
          ...(body.published !== undefined ? { published: body.published } : {}),
          ...(body.sortOrder !== undefined ? { sortOrder: body.sortOrder } : {}),
        },
        include: { _count: { select: { products: true } } },
      });
      return this.serialize(row);
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        throw problem(HttpStatus.CONFLICT, "CONFLICT", "این نامک قبلاً استفاده شده است.");
      }
      throw err;
    }
  }

  async remove(id: string) {
    const existing = await this.prisma.collection.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "مجموعه یافت نشد.");
    }
    await this.prisma.collection.update({
      where: { id },
      data: { deletedAt: new Date(), published: false },
    });
    return { deleted: true };
  }

  async reorder(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, index) =>
        this.prisma.collection.updateMany({
          where: { id, deletedAt: null },
          data: { sortOrder: (index + 1) * 10 },
        }),
      ),
    );
    return this.list();
  }
}

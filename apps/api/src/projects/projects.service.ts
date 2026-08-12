import { HttpStatus, Injectable } from "@nestjs/common";
import { Prisma } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(row: {
    id: string;
    slug: string;
    titleFa: string;
    location: string | null;
    projectType: string | null;
    description: string | null;
    coverUrl: string | null;
    gallery: Prisma.JsonValue;
    designer: string | null;
    year: number | null;
    featured: boolean;
    published: boolean;
    updatedAt: Date;
  }) {
    const gallery = Array.isArray(row.gallery)
      ? (row.gallery as unknown[]).filter((x): x is string => typeof x === "string")
      : [];
    return {
      id: row.id,
      slug: row.slug,
      titleFa: row.titleFa,
      location: row.location,
      projectType: row.projectType,
      description: row.description,
      coverUrl: row.coverUrl,
      gallery,
      designer: row.designer,
      year: row.year,
      featured: row.featured,
      published: row.published,
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  async list() {
    const rows = await this.prisma.project.findMany({
      where: { deletedAt: null },
      orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
    });
    return { data: rows.map((r) => this.serialize(r)) };
  }

  async create(body: {
    slug: string;
    titleFa: string;
    location?: string;
    projectType?: string;
    description?: string;
    coverUrl?: string;
    gallery?: string[];
    designer?: string;
    year?: number;
    featured?: boolean;
    published?: boolean;
  }) {
    if (!body.slug?.trim() || !body.titleFa?.trim()) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "عنوان و نامک الزامی است.");
    }
    try {
      const row = await this.prisma.project.create({
        data: {
          slug: body.slug.trim(),
          titleFa: body.titleFa.trim(),
          location: body.location?.trim() || null,
          projectType: body.projectType?.trim() || null,
          description: body.description?.trim() || null,
          coverUrl: body.coverUrl || null,
          gallery: (body.gallery ?? []) as Prisma.InputJsonValue,
          designer: body.designer?.trim() || null,
          year: body.year ?? null,
          featured: body.featured ?? false,
          published: body.published ?? false,
        },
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
      location?: string | null;
      projectType?: string | null;
      description?: string | null;
      coverUrl?: string | null;
      gallery?: string[];
      designer?: string | null;
      year?: number | null;
      featured?: boolean;
      published?: boolean;
    },
  ) {
    const existing = await this.prisma.project.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "پروژه یافت نشد.");
    }
    try {
      const row = await this.prisma.project.update({
        where: { id },
        data: {
          ...(body.slug !== undefined ? { slug: body.slug.trim() } : {}),
          ...(body.titleFa !== undefined ? { titleFa: body.titleFa.trim() } : {}),
          ...(body.location !== undefined ? { location: body.location } : {}),
          ...(body.projectType !== undefined ? { projectType: body.projectType } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.coverUrl !== undefined ? { coverUrl: body.coverUrl } : {}),
          ...(body.gallery !== undefined
            ? { gallery: body.gallery as Prisma.InputJsonValue }
            : {}),
          ...(body.designer !== undefined ? { designer: body.designer } : {}),
          ...(body.year !== undefined ? { year: body.year } : {}),
          ...(body.featured !== undefined ? { featured: body.featured } : {}),
          ...(body.published !== undefined ? { published: body.published } : {}),
        },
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
    const existing = await this.prisma.project.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "پروژه یافت نشد.");
    }
    await this.prisma.project.update({
      where: { id },
      data: { deletedAt: new Date(), published: false },
    });
    return { deleted: true };
  }
}

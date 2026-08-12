import { HttpStatus, Injectable } from "@nestjs/common";
import { CmsSectionStatus, Prisma } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";

const SECTION_META: Record<string, { label: string; order: number }> = {
  hero: { label: "هیرو", order: 10 },
  featured: { label: "محصولات ویژه", order: 20 },
  collections_rail: { label: "مجموعه‌ها", order: 30 },
  inspiration: { label: "الهام", order: 40 },
  story: { label: "داستان برند", order: 50 },
  testimonials: { label: "نظرات مشتریان", order: 60 },
  social: { label: "شبکه‌های اجتماعی", order: 70 },
  closing_cta: { label: "فراخوان پایانی", order: 80 },
};

const HOME_KEYS = Object.keys(SECTION_META);

@Injectable()
export class CmsService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(section: {
    id: string;
    key: string;
    title: string;
    status: CmsSectionStatus;
    payload: Prisma.JsonValue;
    sortOrder: number;
    enabled: boolean;
    createdAt: Date;
    updatedAt: Date;
  }) {
    const meta = SECTION_META[section.key];
    return {
      id: section.id,
      key: section.key,
      label: meta?.label ?? section.title,
      title: section.title,
      status: section.status,
      payload: section.payload,
      sortOrder: section.sortOrder,
      enabled: section.enabled,
      createdAt: section.createdAt.toISOString(),
      updatedAt: section.updatedAt.toISOString(),
    };
  }

  async ensureDefaults() {
    for (const key of HOME_KEYS) {
      const meta = SECTION_META[key]!;
      await this.prisma.cmsSection.upsert({
        where: { key },
        update: {},
        create: {
          key,
          title: meta.label,
          status: CmsSectionStatus.DRAFT,
          payload: {},
          sortOrder: meta.order,
          enabled: true,
        },
      });
    }
  }

  async listAdmin() {
    await this.ensureDefaults();
    const sections = await this.prisma.cmsSection.findMany({
      orderBy: [{ sortOrder: "asc" }, { key: "asc" }],
    });
    return { data: sections.map((s) => this.serialize(s)) };
  }

  async getAdmin(key: string) {
    await this.ensureDefaults();
    const section = await this.prisma.cmsSection.findUnique({ where: { key } });
    if (!section) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "بخش یافت نشد.");
    }
    return this.serialize(section);
  }

  async upsertAdmin(
    key: string,
    body: {
      title?: string;
      payload?: Record<string, unknown>;
      status?: CmsSectionStatus;
      enabled?: boolean;
      sortOrder?: number;
      createRevision?: boolean;
      revisionNote?: string;
    },
  ) {
    if (!HOME_KEYS.includes(key)) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "کلید بخش نامعتبر است.");
    }
    const meta = SECTION_META[key]!;
    const existing = await this.prisma.cmsSection.findUnique({ where: { key } });

    const section = await this.prisma.cmsSection.upsert({
      where: { key },
      create: {
        key,
        title: body.title || meta.label,
        payload: (body.payload ?? {}) as Prisma.InputJsonValue,
        status: body.status ?? CmsSectionStatus.DRAFT,
        enabled: body.enabled ?? true,
        sortOrder: body.sortOrder ?? meta.order,
      },
      update: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.payload !== undefined
          ? { payload: body.payload as Prisma.InputJsonValue }
          : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.enabled !== undefined ? { enabled: body.enabled } : {}),
        ...(body.sortOrder !== undefined ? { sortOrder: body.sortOrder } : {}),
      },
    });

    if (body.createRevision !== false) {
      await this.prisma.cmsSectionRevision.create({
        data: {
          sectionId: section.id,
          payload: section.payload as Prisma.InputJsonValue,
          status: section.status,
          note: body.revisionNote ?? (existing ? "ویرایش" : "ایجاد"),
        },
      });
    }

    return this.serialize(section);
  }

  async reorder(keys: string[]) {
    await this.ensureDefaults();
    const updates = keys.map((key, index) =>
      this.prisma.cmsSection.updateMany({
        where: { key },
        data: { sortOrder: (index + 1) * 10 },
      }),
    );
    await this.prisma.$transaction(updates);
    return this.listAdmin();
  }

  async listRevisions(key: string) {
    const section = await this.prisma.cmsSection.findUnique({ where: { key } });
    if (!section) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "بخش یافت نشد.");
    }
    const revisions = await this.prisma.cmsSectionRevision.findMany({
      where: { sectionId: section.id },
      orderBy: { createdAt: "desc" },
      take: 30,
    });
    return {
      data: revisions.map((r) => ({
        id: r.id,
        status: r.status,
        note: r.note,
        createdAt: r.createdAt.toISOString(),
        payload: r.payload,
      })),
    };
  }

  async restoreRevision(key: string, revisionId: string) {
    const section = await this.prisma.cmsSection.findUnique({ where: { key } });
    if (!section) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "بخش یافت نشد.");
    }
    const revision = await this.prisma.cmsSectionRevision.findFirst({
      where: { id: revisionId, sectionId: section.id },
    });
    if (!revision) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "نسخه یافت نشد.");
    }
    return this.upsertAdmin(key, {
      payload: revision.payload as Record<string, unknown>,
      status: revision.status,
      revisionNote: "بازیابی نسخه",
    });
  }

  async getHomePage() {
    await this.ensureDefaults();
    const sections = await this.prisma.cmsSection.findMany({
      where: { status: CmsSectionStatus.PUBLISHED, enabled: true },
      orderBy: { sortOrder: "asc" },
    });
    const byKey: Record<string, unknown> = {};
    for (const section of sections) {
      byKey[section.key] = section.payload;
    }
    return { data: byKey };
  }

  async dashboard() {
    await this.ensureDefaults();
    const [products, drafts, leads, sections, collections, projects] = await Promise.all([
      this.prisma.product.count({ where: { deletedAt: null } }),
      this.prisma.cmsSection.count({ where: { status: CmsSectionStatus.DRAFT } }),
      this.prisma.lead.count({ where: { status: "NEW" } }),
      this.prisma.cmsSection.findMany({
        orderBy: { updatedAt: "desc" },
        take: 8,
      }),
      this.prisma.collection.count({ where: { deletedAt: null } }).catch(() => 0),
      this.prisma.project.count({ where: { deletedAt: null } }).catch(() => 0),
    ]);

    return {
      products,
      collections,
      projects,
      drafts,
      openLeads: leads,
      recent: sections.map((s) => this.serialize(s)),
    };
  }
}

import { HttpStatus, Injectable } from "@nestjs/common";
import { LeadStatus, LeadType } from "@rose-lighting/database";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import type { CreateLeadDto } from "./dto/create-lead.dto";
import type { UpdateLeadDto } from "./dto/update-lead.dto";

@Injectable()
export class LeadsService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(lead: {
    id: string;
    type: LeadType;
    name: string;
    phone: string;
    email: string | null;
    message: string;
    source: string | null;
    productId: string | null;
    status: LeadStatus;
    note: string | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: lead.id,
      type: lead.type,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      message: lead.message,
      source: lead.source,
      productId: lead.productId,
      status: lead.status,
      note: lead.note,
      createdAt: lead.createdAt.toISOString(),
      updatedAt: lead.updatedAt.toISOString(),
    };
  }

  async create(dto: CreateLeadDto) {
    const lead = await this.prisma.lead.create({
      data: {
        type: dto.type ?? LeadType.CONTACT,
        name: dto.name.trim(),
        phone: dto.phone.trim(),
        email: dto.email?.trim() || null,
        message: dto.message.trim(),
        source: dto.source?.trim() || "website",
        productId: dto.productId || null,
      },
    });
    return this.serialize(lead);
  }

  async list(status?: LeadStatus) {
    const leads = await this.prisma.lead.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return { data: leads.map((l) => this.serialize(l)) };
  }

  async update(id: string, dto: UpdateLeadDto) {
    const existing = await this.prisma.lead.findUnique({ where: { id } });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "درخواست یافت نشد.");
    }
    const lead = await this.prisma.lead.update({
      where: { id },
      data: {
        ...(dto.status !== undefined ? { status: dto.status } : {}),
        ...(dto.note !== undefined ? { note: dto.note } : {}),
      },
    });
    return this.serialize(lead);
  }
}

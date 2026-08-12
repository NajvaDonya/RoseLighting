import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { LeadStatus } from "@rose-lighting/database";
import { AuthGuard } from "../identity/auth.guard";
import { Permissions } from "../identity/permissions.decorator";
import { PermissionsGuard } from "../identity/permissions.guard";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";
import { LeadsService } from "./leads.service";

@Controller()
export class LeadsController {
  constructor(private readonly leads: LeadsService) {}

  @Post("leads")
  create(@Body() dto: CreateLeadDto) {
    return this.leads.create(dto);
  }

  @Get("admin/leads")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("order:read:any")
  list(@Query("status") status?: LeadStatus) {
    return this.leads.list(status);
  }

  @Patch("admin/leads/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("order:update:any")
  update(@Param("id") id: string, @Body() dto: UpdateLeadDto) {
    return this.leads.update(id, dto);
  }
}

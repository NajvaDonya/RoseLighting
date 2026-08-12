import { Body, Controller, Get, Param, Patch, Post, Put, UseGuards } from "@nestjs/common";
import { CmsSectionStatus } from "@rose-lighting/database";
import { AuthGuard } from "../identity/auth.guard";
import { Permissions } from "../identity/permissions.decorator";
import { PermissionsGuard } from "../identity/permissions.guard";
import { CmsService } from "./cms.service";

type SectionDto = {
  id: string;
  key: string;
  label: string;
  title: string;
  status: CmsSectionStatus;
  payload: unknown;
  sortOrder: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
};

type RevisionDto = {
  id: string;
  status: CmsSectionStatus;
  note: string | null;
  createdAt: string;
  payload: unknown;
};

type DashboardDto = {
  products: number;
  collections: number;
  projects: number;
  drafts: number;
  openLeads: number;
  recent: SectionDto[];
};

@Controller()
export class CmsController {
  constructor(private readonly cms: CmsService) {}

  @Get("cms/pages/home")
  getHome(): Promise<{ data: Record<string, unknown> }> {
    return this.cms.getHomePage();
  }

  @Get("admin/cms/dashboard")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  dashboard(): Promise<DashboardDto> {
    return this.cms.dashboard();
  }

  @Get("admin/cms/sections")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  list(): Promise<{ data: SectionDto[] }> {
    return this.cms.listAdmin();
  }

  @Patch("admin/cms/sections/reorder")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  reorder(@Body() body: { keys: string[] }): Promise<{ data: SectionDto[] }> {
    return this.cms.reorder(body.keys ?? []);
  }

  @Get("admin/cms/sections/:key")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  get(@Param("key") key: string): Promise<SectionDto> {
    return this.cms.getAdmin(key);
  }

  @Put("admin/cms/sections/:key")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  upsert(
    @Param("key") key: string,
    @Body()
    body: {
      title?: string;
      payload?: Record<string, unknown>;
      status?: CmsSectionStatus;
      enabled?: boolean;
      sortOrder?: number;
      revisionNote?: string;
    },
  ): Promise<SectionDto> {
    return this.cms.upsertAdmin(key, body);
  }

  @Get("admin/cms/sections/:key/revisions")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  revisions(@Param("key") key: string): Promise<{ data: RevisionDto[] }> {
    return this.cms.listRevisions(key);
  }

  @Post("admin/cms/sections/:key/revisions/:revisionId/restore")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("settings:update:any")
  restore(
    @Param("key") key: string,
    @Param("revisionId") revisionId: string,
  ): Promise<SectionDto> {
    return this.cms.restoreRevision(key, revisionId);
  }
}

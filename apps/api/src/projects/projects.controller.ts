import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "../identity/auth.guard";
import { Permissions } from "../identity/permissions.decorator";
import { PermissionsGuard } from "../identity/permissions.guard";
import { ProjectsService } from "./projects.service";

@Controller()
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get("admin/projects")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:read:any")
  list() {
    return this.projects.list();
  }

  @Post("admin/projects")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  create(
    @Body()
    body: {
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
    },
  ) {
    return this.projects.create(body);
  }

  @Patch("admin/projects/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  update(
    @Param("id") id: string,
    @Body()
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
    return this.projects.update(id, body);
  }

  @Delete("admin/projects/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  remove(@Param("id") id: string) {
    return this.projects.remove(id);
  }
}

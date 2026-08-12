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
import { CollectionsService } from "./collections.service";

@Controller()
export class CollectionsController {
  constructor(private readonly collections: CollectionsService) {}

  @Get("admin/collections")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:read:any")
  list() {
    return this.collections.list();
  }

  @Post("admin/collections")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  create(
    @Body()
    body: {
      slug: string;
      titleFa: string;
      titleEn?: string;
      description?: string;
      coverUrl?: string;
      heroUrl?: string;
      published?: boolean;
      sortOrder?: number;
    },
  ) {
    return this.collections.create(body);
  }

  @Patch("admin/collections/reorder")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  reorder(@Body() body: { ids: string[] }) {
    return this.collections.reorder(body.ids ?? []);
  }

  @Patch("admin/collections/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  update(
    @Param("id") id: string,
    @Body()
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
    return this.collections.update(id, body);
  }

  @Delete("admin/collections/:id")
  @UseGuards(AuthGuard, PermissionsGuard)
  @Permissions("product:update:any")
  remove(@Param("id") id: string) {
    return this.collections.remove(id);
  }
}

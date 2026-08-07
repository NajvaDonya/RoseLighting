import { Body, Controller, Get, Patch, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../identity/auth.guard";
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";
import { SettingsService } from "./settings.service";
import { UpdateSettingsDto } from "./dto/settings.dto";

@Controller("admin/settings")
@UseGuards(AuthGuard, PermissionsGuard)
export class SettingsController {
  constructor(private readonly settings: SettingsService) {}

  @Get()
  @Permissions("settings:update:any")
  get() {
    return this.settings.get();
  }

  @Patch()
  @Permissions("settings:update:any")
  update(@Body() dto: UpdateSettingsDto) {
    return this.settings.update(dto);
  }
}

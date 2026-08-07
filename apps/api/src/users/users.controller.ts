import { Body, Controller, Get, Param, Patch, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../identity/auth.guard";
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";
import { UpdateUserDto } from "./dto/users.dto";
import { UsersService } from "./users.service";

@Controller("admin/users")
@UseGuards(AuthGuard, PermissionsGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @Permissions("user:read:any")
  list(
    @Query("purchase") purchase?: string,
    @Query("colleague") colleague?: string,
    @Query("q") q?: string,
    @Query("cursor") cursor?: string,
    @Query("take") take?: string,
  ) {
    const takeNum = take ? Number(take) : undefined;
    return this.users.listAdminUsers({
      purchase,
      colleague,
      q,
      cursor,
      take: Number.isFinite(takeNum) ? takeNum : undefined,
    });
  }

  @Patch(":id")
  @Permissions("user:update:any")
  update(@Param("id") id: string, @Body() dto: UpdateUserDto) {
    return this.users.updateAdminUser(id, dto);
  }
}

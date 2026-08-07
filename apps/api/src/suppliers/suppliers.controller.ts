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
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";
import { SuppliersService } from "./suppliers.service";
import {
  AdjustSupplierPricesDto,
  CreateSupplierDto,
  UpdateSupplierDto,
} from "./dto/suppliers.dto";

@Controller("admin/suppliers")
@UseGuards(AuthGuard, PermissionsGuard)
export class SuppliersController {
  constructor(private readonly suppliers: SuppliersService) {}

  @Get()
  @Permissions("supplier:read:any")
  list() {
    return this.suppliers.list();
  }

  @Post()
  @Permissions("supplier:create:any")
  create(@Body() dto: CreateSupplierDto) {
    return this.suppliers.create(dto);
  }

  @Patch(":id")
  @Permissions("supplier:update:any")
  update(@Param("id") id: string, @Body() dto: UpdateSupplierDto) {
    return this.suppliers.update(id, dto);
  }

  @Delete(":id")
  @Permissions("supplier:update:any")
  delete(@Param("id") id: string) {
    return this.suppliers.delete(id);
  }

  @Get(":id/adjust-preview")
  @Permissions("product:update:any")
  previewAdjust(@Param("id") id: string) {
    return this.suppliers.previewAdjust(id);
  }

  @Post(":id/adjust-prices")
  @Permissions("product:update:any")
  adjustPrices(@Param("id") id: string, @Body() dto: AdjustSupplierPricesDto) {
    return this.suppliers.adjustPrices(id, dto);
  }
}

import {
  Body,
  Controller,
  Get,
  Header,
  Headers,
  HttpCode,
  Param,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import type { Response } from "express";
import { OrderStatus } from "@rose-lighting/database";
import { AuthGuard, type AuthRequest } from "../identity/auth.guard";
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";
import { OrderingService } from "./ordering.service";
import { CheckoutDto } from "./dto/checkout.dto";
import { SandboxCompleteDto } from "./dto/sandbox-complete.dto";

@Controller()
@UseGuards(AuthGuard)
export class OrderingController {
  constructor(private readonly ordering: OrderingService) {}

  @Post("checkout")
  @HttpCode(201)
  checkout(
    @Req() req: AuthRequest,
    @Body() dto: CheckoutDto,
    @Headers("idempotency-key") idempotencyKey?: string,
  ) {
    return this.ordering.checkout(req.user!.sub, dto, idempotencyKey);
  }

  @Get("orders/:id/invoice")
  @Header("Content-Type", "text/html; charset=utf-8")
  async getInvoice(
    @Req() req: AuthRequest,
    @Param("id") id: string,
    @Res() res: Response,
  ) {
    const html = await this.ordering.getOrderInvoiceHtml(req.user!.sub, id);
    res.send(html);
  }

  @Get("orders/:id")
  getOrder(@Req() req: AuthRequest, @Param("id") id: string) {
    return this.ordering.getOrder(req.user!.sub, id);
  }

  @Get("admin/orders")
  @UseGuards(PermissionsGuard)
  @Permissions("order:read:any")
  listAdminOrders(
    @Query("status") status?: OrderStatus,
    @Query("cursor") cursor?: string,
  ) {
    return this.ordering.listAdminOrders(status, cursor);
  }

  @Get("admin/orders/:id")
  @UseGuards(PermissionsGuard)
  @Permissions("order:read:any")
  getAdminOrder(@Param("id") id: string) {
    return this.ordering.getAdminOrder(id);
  }

  @Post("payments/sandbox/complete")
  sandboxComplete(
    @Req() req: AuthRequest,
    @Body() dto: SandboxCompleteDto,
  ) {
    return this.ordering.completeSandboxPayment(req.user!.sub, dto.orderId);
  }
}

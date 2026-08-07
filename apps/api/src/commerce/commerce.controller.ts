import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard, OptionalAuth, type AuthRequest } from "../identity/auth.guard";
import { CommerceService } from "./commerce.service";
import { AddCartItemDto } from "./dto/add-cart-item.dto";

@Controller("cart")
@UseGuards(AuthGuard)
@OptionalAuth()
export class CommerceController {
  constructor(private readonly commerce: CommerceService) {}

  @Get()
  getCart(
    @Req() req: AuthRequest,
    @Headers("x-guest-key") guestKey?: string,
  ) {
    return this.commerce.getCart(req.user?.sub, guestKey);
  }

  @Post()
  addItem(
    @Req() req: AuthRequest,
    @Body() dto: AddCartItemDto,
    @Headers("x-guest-key") guestKey?: string,
  ) {
    return this.commerce.addItem(req.user?.sub, guestKey, dto.variantId, dto.quantity);
  }
}

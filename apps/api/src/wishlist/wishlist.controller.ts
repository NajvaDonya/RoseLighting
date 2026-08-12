import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpStatus,
  Param,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard, OptionalAuth, type AuthRequest } from "../identity/auth.guard";
import { problem } from "../platform/http-error";
import { WishlistService } from "./wishlist.service";

@Controller("wishlist")
@UseGuards(AuthGuard)
@OptionalAuth()
export class WishlistController {
  constructor(private readonly wishlist: WishlistService) {}

  @Get()
  get(@Req() req: AuthRequest, @Headers("x-guest-key") guestKey?: string) {
    return this.wishlist.get(req.user?.sub, guestKey);
  }

  @Post("items")
  add(
    @Req() req: AuthRequest,
    @Body("productId") productId: string | undefined,
    @Headers("x-guest-key") guestKey?: string,
  ) {
    if (!productId?.trim()) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "productId required");
    }
    return this.wishlist.add(productId, req.user?.sub, guestKey);
  }

  @Delete("items/:productId")
  remove(
    @Req() req: AuthRequest,
    @Param("productId") productId: string,
    @Headers("x-guest-key") guestKey?: string,
  ) {
    return this.wishlist.remove(productId, req.user?.sub, guestKey);
  }
}

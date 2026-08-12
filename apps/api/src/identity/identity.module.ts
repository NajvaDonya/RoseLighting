import { Module, forwardRef } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./auth.guard";
import { PermissionsGuard } from "./permissions.guard";
import { CommerceModule } from "../commerce/commerce.module";
import { WishlistModule } from "../wishlist/wishlist.module";

@Module({
  imports: [
    JwtModule.register({}),
    forwardRef(() => CommerceModule),
    forwardRef(() => WishlistModule),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, PermissionsGuard],
  exports: [AuthService, AuthGuard, PermissionsGuard, JwtModule],
})
export class IdentityModule {}

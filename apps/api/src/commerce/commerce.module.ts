import { Module, forwardRef } from "@nestjs/common";
import { CommerceController } from "./commerce.controller";
import { CommerceService } from "./commerce.service";
import { IdentityModule } from "../identity/identity.module";

@Module({
  imports: [forwardRef(() => IdentityModule)],
  controllers: [CommerceController],
  providers: [CommerceService],
  exports: [CommerceService],
})
export class CommerceModule {}

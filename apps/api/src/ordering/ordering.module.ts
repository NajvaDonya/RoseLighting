import { Module } from "@nestjs/common";
import { OrderingController } from "./ordering.controller";
import { OrderingService } from "./ordering.service";
import { IdentityModule } from "../identity/identity.module";
import { InventoryModule } from "../inventory/inventory.module";
import { CommerceModule } from "../commerce/commerce.module";

@Module({
  imports: [IdentityModule, InventoryModule, CommerceModule],
  controllers: [OrderingController],
  providers: [OrderingService],
})
export class OrderingModule {}

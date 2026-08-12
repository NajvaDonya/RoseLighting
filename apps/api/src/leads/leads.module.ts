import { Module } from "@nestjs/common";
import { IdentityModule } from "../identity/identity.module";
import { PlatformModule } from "../platform/platform.module";
import { LeadsController } from "./leads.controller";
import { LeadsService } from "./leads.service";

@Module({
  imports: [PlatformModule, IdentityModule],
  controllers: [LeadsController],
  providers: [LeadsService],
})
export class LeadsModule {}

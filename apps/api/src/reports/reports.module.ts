import { Module } from "@nestjs/common";
import { IdentityModule } from "../identity/identity.module";
import { PlatformModule } from "../platform/platform.module";
import { ReportsController } from "./reports.controller";
import { ReportsService } from "./reports.service";

@Module({
  imports: [PlatformModule, IdentityModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}

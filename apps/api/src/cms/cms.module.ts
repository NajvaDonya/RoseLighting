import { Module } from "@nestjs/common";
import { IdentityModule } from "../identity/identity.module";
import { PlatformModule } from "../platform/platform.module";
import { CmsController } from "./cms.controller";
import { CmsService } from "./cms.service";

@Module({
  imports: [PlatformModule, IdentityModule],
  controllers: [CmsController],
  providers: [CmsService],
})
export class CmsModule {}

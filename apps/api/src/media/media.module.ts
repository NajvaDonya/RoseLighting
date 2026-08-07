import { Module } from "@nestjs/common";
import { MediaController } from "./media.controller";
import { MediaFilesController } from "./media-files.controller";
import { MediaService } from "./media.service";
import { IdentityModule } from "../identity/identity.module";

@Module({
  imports: [IdentityModule],
  controllers: [MediaController, MediaFilesController],
  providers: [MediaService],
  exports: [MediaService],
})
export class MediaModule {}


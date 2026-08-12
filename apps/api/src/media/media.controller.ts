import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { AuthGuard } from "../identity/auth.guard";
import { PermissionsGuard } from "../identity/permissions.guard";
import { Permissions } from "../identity/permissions.decorator";
import { MediaService } from "./media.service";
import { UpdateMediaDto } from "./dto/update-media.dto";

@Controller("admin/media")
@UseGuards(AuthGuard, PermissionsGuard)
export class MediaController {
  constructor(private readonly media: MediaService) {}

  @Get()
  @Permissions("product:read:any")
  list(@Query("folder") folder?: string) {
    return this.media.list(folder);
  }

  @Post("upload")
  @Permissions("product:create:any")
  @UseInterceptors(
    FileInterceptor("file", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body("alt") alt?: string,
    @Body("folder") folder?: string,
  ) {
    return this.media.upload(file, { alt, folder });
  }

  @Patch(":id")
  @Permissions("product:update:any")
  update(@Param("id") id: string, @Body() dto: UpdateMediaDto) {
    return this.media.update(id, dto);
  }
}

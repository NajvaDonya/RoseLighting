import { Controller, Get, HttpStatus, Param, Res } from "@nestjs/common";
import type { Response } from "express";
import { createReadStream, existsSync } from "fs";
import { MediaService } from "./media.service";
import { problem } from "../platform/http-error";

@Controller("media/files")
export class MediaFilesController {
  constructor(private readonly media: MediaService) {}

  @Get("products/:filename")
  serve(@Param("filename") filename: string, @Res() res: Response) {
    const key = `products/${filename}`;
    const fullPath = this.media.getLocalFilePath(key);

    if (!existsSync(fullPath)) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "Media file not found");
    }

    const ext = filename.split(".").pop()?.toLowerCase();
    const mimeType =
      ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";

    res.setHeader("Content-Type", mimeType);
    res.setHeader("Cache-Control", "public, max-age=86400");
    createReadStream(fullPath).pipe(res);
  }
}

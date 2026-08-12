import { HttpStatus, Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import type { UpdateMediaDto } from "./dto/update-media.dto";

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

@Injectable()
export class MediaService {
  private readonly logger = new Logger(MediaService.name);
  private readonly client: S3Client | null;
  private readonly bucket: string;
  private readonly publicBase: string;
  private readonly localPublicBase: string;
  private readonly localRoot: string;

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    const endpoint = this.config.get<string>("S3_ENDPOINT");
    const accessKey = this.config.get<string>("S3_ACCESS_KEY");
    const secretKey = this.config.get<string>("S3_SECRET_KEY");
    this.bucket = this.config.get<string>("S3_BUCKET") || "rose-lighting-media";
    this.publicBase = endpoint
      ? `${endpoint.replace(/\/$/, "")}/${this.bucket}`
      : `http://localhost:9000/${this.bucket}`;

    const port = Number(this.config.get<string>("API_PORT") || 4000);
    this.localPublicBase =
      this.config.get<string>("API_PUBLIC_URL") || `http://localhost:${port}/api/v1`;
    this.localRoot = join(process.cwd(), "uploads");

    if (endpoint && accessKey && secretKey) {
      this.client = new S3Client({
        endpoint,
        region: "us-east-1",
        forcePathStyle: true,
        credentials: { accessKeyId: accessKey, secretAccessKey: secretKey },
      });
    } else {
      this.client = null;
    }
  }

  private serialize(asset: {
    id: string;
    key: string;
    url: string;
    mimeType: string;
    sizeBytes: number;
    alt: string | null;
    focalX: number;
    focalY: number;
    width: number | null;
    height: number | null;
    folder: string | null;
    createdAt: Date;
  }) {
    return {
      id: asset.id,
      key: asset.key,
      url: asset.url,
      mimeType: asset.mimeType,
      sizeBytes: asset.sizeBytes,
      alt: asset.alt,
      focalX: asset.focalX,
      focalY: asset.focalY,
      width: asset.width,
      height: asset.height,
      folder: asset.folder,
      createdAt: asset.createdAt.toISOString(),
    };
  }

  async list(folder?: string) {
    const assets = await this.prisma.mediaAsset.findMany({
      where: {
        deletedAt: null,
        ...(folder ? { folder } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return { data: assets.map((a) => this.serialize(a)) };
  }

  async upload(file: Express.Multer.File, opts?: { alt?: string; folder?: string }) {
    if (!file?.buffer?.length) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "File required");
    }
    if (!ALLOWED_MIME.has(file.mimetype)) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        "فقط تصاویر JPG، PNG یا WebP مجاز هستند.",
      );
    }
    if (file.size > MAX_BYTES) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "حجم فایل بیش از ۵ مگابایت است.");
    }

    const ext =
      file.mimetype === "image/png" ? "png" : file.mimetype === "image/webp" ? "webp" : "jpg";
    const key = `products/${randomUUID()}.${ext}`;

    const storedRemotely = await this.tryS3Upload(key, file);
    const url = storedRemotely
      ? `${this.publicBase}/${key}`
      : await this.saveLocal(key, file.buffer, file.mimetype);

    const asset = await this.prisma.mediaAsset.create({
      data: {
        key,
        url,
        mimeType: file.mimetype,
        sizeBytes: file.size,
        alt: opts?.alt?.trim() || null,
        folder: opts?.folder?.trim() || "products",
        focalX: 0.5,
        focalY: 0.5,
      },
    });

    return this.serialize(asset);
  }

  async update(id: string, dto: UpdateMediaDto) {
    const existing = await this.prisma.mediaAsset.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw problem(HttpStatus.NOT_FOUND, "RESOURCE_NOT_FOUND", "رسانه یافت نشد.");
    }

    const asset = await this.prisma.mediaAsset.update({
      where: { id },
      data: {
        ...(dto.alt !== undefined ? { alt: dto.alt?.trim() || null } : {}),
        ...(dto.focalX !== undefined ? { focalX: dto.focalX } : {}),
        ...(dto.focalY !== undefined ? { focalY: dto.focalY } : {}),
        ...(dto.folder !== undefined ? { folder: dto.folder?.trim() || null } : {}),
      },
    });

    return this.serialize(asset);
  }

  getLocalFilePath(key: string) {
    const normalized = key.replace(/\\/g, "/").replace(/^\/+/, "");
    if (normalized.includes("..")) {
      throw problem(HttpStatus.BAD_REQUEST, "VALIDATION_FAILED", "Invalid media key");
    }
    return join(this.localRoot, normalized);
  }

  private async tryS3Upload(key: string, file: Express.Multer.File): Promise<boolean> {
    if (!this.client) return false;

    try {
      await this.client.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
        }),
      );
      return true;
    } catch (err) {
      this.logger.warn(`S3 upload failed, falling back to local storage: ${String(err)}`);
      return false;
    }
  }

  private async saveLocal(key: string, buffer: Buffer, mimeType: string) {
    const fullPath = this.getLocalFilePath(key);
    await mkdir(dirname(fullPath), { recursive: true });
    await writeFile(fullPath, buffer);
    this.logger.log(`Stored media locally at ${key} (${mimeType})`);
    return `${this.localPublicBase}/media/files/${key}`;
  }
}

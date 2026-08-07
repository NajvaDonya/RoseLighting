import { HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../platform/prisma.service";
import { problem } from "../platform/http-error";
import type { UpdateSettingsDto } from "./dto/settings.dto";

const INSTALLMENT_FEE_KEY = "installmentFeePercent";

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async get() {
    const row = await this.prisma.setting.findUnique({
      where: { key: INSTALLMENT_FEE_KEY },
    });
    const parsed = row ? Number(row.value) : 0;
    return {
      installmentFeePercent: Number.isFinite(parsed) ? parsed : 0,
    };
  }

  async update(dto: UpdateSettingsDto) {
    if (
      typeof dto.installmentFeePercent !== "number" ||
      !Number.isFinite(dto.installmentFeePercent) ||
      dto.installmentFeePercent < 0 ||
      dto.installmentFeePercent > 100
    ) {
      throw problem(
        HttpStatus.BAD_REQUEST,
        "VALIDATION_FAILED",
        "درصد هزینه اقساط باید بین ۰ تا ۱۰۰ باشد.",
      );
    }

    await this.prisma.setting.upsert({
      where: { key: INSTALLMENT_FEE_KEY },
      update: { value: String(dto.installmentFeePercent) },
      create: {
        key: INSTALLMENT_FEE_KEY,
        value: String(dto.installmentFeePercent),
      },
    });

    return this.get();
  }
}

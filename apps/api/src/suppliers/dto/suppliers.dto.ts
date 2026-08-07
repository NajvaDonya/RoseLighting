import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class CreateSupplierDto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  nameFa!: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  nameEn?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @IsOptional()
  @IsString()
  note?: string;
}

export class UpdateSupplierDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  nameFa?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  nameEn?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string | null;

  @IsOptional()
  @IsString()
  note?: string | null;
}

export enum PriceAdjustTarget {
  PURCHASE = "PURCHASE",
  SELL = "SELL",
  BOTH = "BOTH",
}

export enum PriceAdjustMode {
  PERCENT = "PERCENT",
  FIXED = "FIXED",
}

export class AdjustSupplierPricesDto {
  @IsEnum(PriceAdjustTarget)
  target!: PriceAdjustTarget;

  @IsEnum(PriceAdjustMode)
  mode!: PriceAdjustMode;

  @IsNumber()
  value!: number;
}

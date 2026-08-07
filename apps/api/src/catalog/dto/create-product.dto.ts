import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
import { ProductOrigin } from "@rose-lighting/database";

class CreateVariantDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  sku!: string;

  @IsInt()
  @Min(0)
  priceMinor!: number;

  @IsInt()
  @Min(0)
  purchasePriceMinor!: number;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  onHand?: number;
}

export class CreateProductDto {
  @ValidateIf((_, value) => value !== undefined && value !== null && value !== "")
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  slug?: string;

  @IsString()
  @MaxLength(300)
  nameFa!: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  nameEn?: string;

  @IsOptional()
  @IsString()
  descriptionFa?: string;

  @IsOptional()
  @IsString()
  descriptionEn?: string;

  @IsString()
  categoryId!: string;

  @IsString()
  supplierId!: string;

  @IsOptional()
  @IsEnum(ProductOrigin)
  origin?: ProductOrigin;

  @IsOptional()
  @IsString()
  brandId?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageUrl?: string;

  @IsOptional()
  @IsString()
  imageMediaId?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateVariantDto)
  variants!: CreateVariantDto[];
}

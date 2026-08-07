import { IsInt, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class AdjustInventoryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  sku!: string;

  @IsInt()
  delta!: number;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  warehouseCode?: string;

  @IsOptional()
  @IsString()
  @MaxLength(256)
  reason?: string;
}

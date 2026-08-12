import { IsEnum, IsOptional, IsString, MaxLength } from "class-validator";
import { LeadStatus } from "@rose-lighting/database";

export class UpdateLeadDto {
  @IsOptional()
  @IsEnum(LeadStatus)
  status?: LeadStatus;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  note?: string | null;
}

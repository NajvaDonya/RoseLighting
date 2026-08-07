import { IsUUID } from "class-validator";

export class SandboxCompleteDto {
  @IsUUID()
  orderId!: string;
}

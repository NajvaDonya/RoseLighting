import { IsString, Matches, MaxLength, MinLength } from "class-validator";

export class RequestOtpDto {
  @IsString()
  @MinLength(10)
  @MaxLength(20)
  @Matches(/^\+?[0-9]+$/)
  phone!: string;
}

export class VerifyOtpDto {
  @IsString()
  @MinLength(10)
  @MaxLength(20)
  phone!: string;

  @IsString()
  @MinLength(4)
  @MaxLength(8)
  code!: string;
}

export class RefreshTokenDto {
  @IsString()
  @MinLength(20)
  refreshToken!: string;
}

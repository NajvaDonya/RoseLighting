import {
  Body,
  Controller,
  Headers,
  HttpCode,
  Post,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RequestOtpDto, RefreshTokenDto, VerifyOtpDto } from "./dto/auth.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("otp/request")
  @HttpCode(202)
  requestOtp(@Body() dto: RequestOtpDto) {
    return this.auth.requestOtp(dto.phone);
  }

  @Post("otp/verify")
  verifyOtp(
    @Body() dto: VerifyOtpDto,
    @Headers("x-forwarded-for") forwarded?: string,
    @Headers("x-guest-key") guestKey?: string,
  ) {
    return this.auth.verifyOtp(dto.phone, dto.code, forwarded, guestKey);
  }

  @Post("refresh")
  refresh(@Body() dto: RefreshTokenDto) {
    return this.auth.refreshAccessToken(dto.refreshToken);
  }
}

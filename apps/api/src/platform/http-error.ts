import { HttpException, HttpStatus } from "@nestjs/common";

export function problem(
  status: HttpStatus,
  code: string,
  detail: string,
): HttpException {
  return new HttpException({ code, message: detail }, status);
}

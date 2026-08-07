import { Type } from "class-transformer";
import {
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from "class-validator";

class ShippingAddressDto {
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  fullName!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(300)
  line1!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  city!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  postalCode!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(20)
  phone!: string;
}

export class CheckoutDto {
  @ValidateNested()
  @Type(() => ShippingAddressDto)
  shippingAddress!: ShippingAddressDto;
}

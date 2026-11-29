import { IsString, MaxLength, Matches } from "class-validator";

export class BuyProductDto {
  @IsString()
  @MaxLength(80)
  @Matches(/^[a-z0-9-]+$/)
  sku!: string;
}

export class CheckoutDto {
  @IsString()
  @MaxLength(40)
  @Matches(/^[a-z0-9-]+$/)
  packageId!: string;
}

export class ConfirmCheckoutDto {
  @IsString()
  @MaxLength(200)
  sessionId!: string;
}

export class EquipAvatarDto {
  @IsString()
  @MaxLength(40)
  slot!: string;

  @IsString()
  @MaxLength(80)
  @Matches(/^[a-z0-9-]+$/)
  sku!: string;
}

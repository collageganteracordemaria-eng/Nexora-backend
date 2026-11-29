import { IsIn, IsObject, IsString, MaxLength } from "class-validator";
import { Body, Controller, Get, Headers, Post, Put, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { EconomyService } from "./economy.service";
import { BuyProductDto, CheckoutDto, ConfirmCheckoutDto, EquipAvatarDto } from "./dto/economy.dto";

class UnequipAvatarDto {
  @IsIn(["head", "body", "face", "hair", "eyes", "accessory"]) slot!: string;
}

class EquipProfileAvatarDto { @IsString() @MaxLength(80) sku!: string; }

class SaveAvatarDto {
  @IsObject() equipped!: Record<string, string>;
}

@Controller("economy")
export class EconomyController {
  constructor(private readonly economy: EconomyService) {}

  @UseGuards(JwtAuthGuard)
  @Get("catalog")
  catalog() {
    return this.economy.catalog();
  }

  @Post("stripe/webhook")
  webhook(@Req() req: any, @Headers("stripe-signature") signature?: string) {
    return this.economy.stripeWebhook(req.rawBody || Buffer.from(""), signature);
  }

  @UseGuards(JwtAuthGuard)
  @Get("wallet")
  wallet(@Req() req: any) {
    return this.economy.wallet(req.user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Post("shop/buy")
  buy(@Req() req: any, @Body() dto: BuyProductDto) {
    return this.economy.buy(req.user.sub, dto.sku);
  }

  @UseGuards(JwtAuthGuard)
  @Post("profile-avatar/equip")
  equipProfileAvatar(@Req() req: any, @Body() dto: EquipProfileAvatarDto) { return this.economy.equipProfileAvatar(req.user.sub, dto.sku); }

  @UseGuards(JwtAuthGuard)
  @Get("avatar")
  avatar(@Req() req: any) { return this.economy.avatar(req.user.sub); }

  @UseGuards(JwtAuthGuard)
  @Put("avatar")
  saveAvatar(@Req() req: any, @Body() dto: SaveAvatarDto) { return this.economy.saveAvatar(req.user.sub, dto.equipped); }

  @UseGuards(JwtAuthGuard)
  @Post("avatar/unequip")
  unequip(@Req() req: any, @Body() dto: UnequipAvatarDto) { return this.economy.unequipAvatar(req.user.sub, dto.slot); }

  @UseGuards(JwtAuthGuard)
  @Post("avatar/equip")
  equip(@Req() req: any, @Body() dto: EquipAvatarDto) { return this.economy.equipAvatar(req.user.sub, dto.slot, dto.sku); }

  @UseGuards(JwtAuthGuard)
  @Post("checkout/confirm")
  confirm(@Req() req: any, @Body() dto: ConfirmCheckoutDto) { return this.economy.confirmCheckout(req.user.sub, dto.sessionId); }

  @UseGuards(JwtAuthGuard)
  @Post("checkout")
  checkout(@Req() req: any, @Body() dto: CheckoutDto) {
    return this.economy.createCheckout(req.user.sub, dto.packageId);
  }
}


import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthModule } from "../auth/auth.module";
import { User, UserSchema } from "../auth/schemas/user.schema";
import { EconomyController } from "./economy.controller";
import { EconomyService } from "./economy.service";
import { Wallet, WalletSchema, EconomyTransaction, EconomyTransactionSchema, StoreProduct, StoreProductSchema, InventoryItem, InventoryItemSchema, PaymentOrder, PaymentOrderSchema, AvatarLoadout, AvatarLoadoutSchema } from "./economy.schemas";
@Module({
 imports: [AuthModule, MongooseModule.forFeature([
  { name: Wallet.name, schema: WalletSchema }, { name: EconomyTransaction.name, schema: EconomyTransactionSchema },
  { name: StoreProduct.name, schema: StoreProductSchema }, { name: InventoryItem.name, schema: InventoryItemSchema },
  { name: PaymentOrder.name, schema: PaymentOrderSchema }, { name: AvatarLoadout.name, schema: AvatarLoadoutSchema },
  { name: User.name, schema: UserSchema },
 ])],
 controllers: [EconomyController], providers: [EconomyService], exports: [EconomyService],
})
export class EconomyModule {}

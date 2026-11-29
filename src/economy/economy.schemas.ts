
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({ timestamps: true })
export class Wallet {
  @Prop({ required: true, unique: true, index: true }) userId!: string;
  @Prop({ default: 0, min: 0 }) balance!: number;
  @Prop({ type: [String], default: [] }) processedPayments!: string[];
}
export type WalletDocument = HydratedDocument<Wallet>;
export const WalletSchema = SchemaFactory.createForClass(Wallet);

@Schema({ timestamps: true })
export class EconomyTransaction {
  @Prop({ required: true, index: true }) userId!: string;
  @Prop({ required: true, enum: ["credit", "debit"] }) type!: string;
  @Prop({ required: true, min: 1 }) amount!: number;
  @Prop({ required: true }) reason!: string;
  @Prop({ default: "completed" }) status!: string;
  @Prop() reference?: string;
}
export const EconomyTransactionSchema = SchemaFactory.createForClass(EconomyTransaction);
EconomyTransactionSchema.index({ userId: 1, type: 1, reference: 1 }, { unique: true, partialFilterExpression: { type: "credit", reference: { $type: "string" } } });

@Schema({ timestamps: true })
export class StoreProduct {
  @Prop({ required: true, unique: true }) sku!: string;
  @Prop({ required: true }) name!: string;
  @Prop({ required: true }) description!: string;
  @Prop({ required: true, min: 1 }) priceNC!: number;
  @Prop({ default: "cosmetic" }) category!: string;
  @Prop({ default: "✨" }) icon!: string;
  @Prop() slot?: string;
  @Prop() game?: string;
  @Prop() unlockId?: string;
  @Prop({ default: "" }) imageUrl!: string;
  @Prop({ default: true }) active!: boolean;
}
export const StoreProductSchema = SchemaFactory.createForClass(StoreProduct);

@Schema({ timestamps: true })
export class InventoryItem {
  @Prop({ required: true, index: true }) userId!: string;
  @Prop({ required: true }) sku!: string;
  @Prop({ required: true }) name!: string;
  @Prop({ default: 1 }) quantity!: number;
}
export const InventoryItemSchema = SchemaFactory.createForClass(InventoryItem);

@Schema({ timestamps: true })
export class PaymentOrder {
  @Prop({ required: true, unique: true }) sessionId!: string;
  @Prop({ required: true, index: true }) userId!: string;
  @Prop({ required: true }) packageId!: string;
  @Prop({ required: true }) coins!: number;
  @Prop({ default: "pending" }) status!: string;
}
export const PaymentOrderSchema = SchemaFactory.createForClass(PaymentOrder);

@Schema({ timestamps: true })
export class AvatarLoadout {
  @Prop({ required: true, unique: true, index: true }) userId!: string;
  @Prop({ type: Object, default: {} }) equipped!: Record<string, string>;
}
export const AvatarLoadoutSchema = SchemaFactory.createForClass(AvatarLoadout);

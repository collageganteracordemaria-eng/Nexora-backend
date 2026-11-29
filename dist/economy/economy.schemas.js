"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AvatarLoadoutSchema = exports.AvatarLoadout = exports.PaymentOrderSchema = exports.PaymentOrder = exports.InventoryItemSchema = exports.InventoryItem = exports.StoreProductSchema = exports.StoreProduct = exports.EconomyTransactionSchema = exports.EconomyTransaction = exports.WalletSchema = exports.Wallet = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Wallet = class Wallet {
};
exports.Wallet = Wallet;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, index: true }),
    __metadata("design:type", String)
], Wallet.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Wallet.prototype, "balance", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], Wallet.prototype, "processedPayments", void 0);
exports.Wallet = Wallet = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Wallet);
exports.WalletSchema = mongoose_1.SchemaFactory.createForClass(Wallet);
let EconomyTransaction = class EconomyTransaction {
};
exports.EconomyTransaction = EconomyTransaction;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], EconomyTransaction.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ["credit", "debit"] }),
    __metadata("design:type", String)
], EconomyTransaction.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 1 }),
    __metadata("design:type", Number)
], EconomyTransaction.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], EconomyTransaction.prototype, "reason", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "completed" }),
    __metadata("design:type", String)
], EconomyTransaction.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], EconomyTransaction.prototype, "reference", void 0);
exports.EconomyTransaction = EconomyTransaction = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], EconomyTransaction);
exports.EconomyTransactionSchema = mongoose_1.SchemaFactory.createForClass(EconomyTransaction);
exports.EconomyTransactionSchema.index({ userId: 1, type: 1, reference: 1 }, { unique: true, partialFilterExpression: { type: "credit", reference: { $type: "string" } } });
let StoreProduct = class StoreProduct {
};
exports.StoreProduct = StoreProduct;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], StoreProduct.prototype, "sku", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], StoreProduct.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], StoreProduct.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 1 }),
    __metadata("design:type", Number)
], StoreProduct.prototype, "priceNC", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "cosmetic" }),
    __metadata("design:type", String)
], StoreProduct.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "✨" }),
    __metadata("design:type", String)
], StoreProduct.prototype, "icon", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], StoreProduct.prototype, "slot", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], StoreProduct.prototype, "game", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], StoreProduct.prototype, "unlockId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "" }),
    __metadata("design:type", String)
], StoreProduct.prototype, "imageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], StoreProduct.prototype, "active", void 0);
exports.StoreProduct = StoreProduct = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], StoreProduct);
exports.StoreProductSchema = mongoose_1.SchemaFactory.createForClass(StoreProduct);
let InventoryItem = class InventoryItem {
};
exports.InventoryItem = InventoryItem;
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], InventoryItem.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], InventoryItem.prototype, "sku", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], InventoryItem.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 1 }),
    __metadata("design:type", Number)
], InventoryItem.prototype, "quantity", void 0);
exports.InventoryItem = InventoryItem = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], InventoryItem);
exports.InventoryItemSchema = mongoose_1.SchemaFactory.createForClass(InventoryItem);
let PaymentOrder = class PaymentOrder {
};
exports.PaymentOrder = PaymentOrder;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], PaymentOrder.prototype, "sessionId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], PaymentOrder.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], PaymentOrder.prototype, "packageId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], PaymentOrder.prototype, "coins", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "pending" }),
    __metadata("design:type", String)
], PaymentOrder.prototype, "status", void 0);
exports.PaymentOrder = PaymentOrder = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], PaymentOrder);
exports.PaymentOrderSchema = mongoose_1.SchemaFactory.createForClass(PaymentOrder);
let AvatarLoadout = class AvatarLoadout {
};
exports.AvatarLoadout = AvatarLoadout;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, index: true }),
    __metadata("design:type", String)
], AvatarLoadout.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], AvatarLoadout.prototype, "equipped", void 0);
exports.AvatarLoadout = AvatarLoadout = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], AvatarLoadout);
exports.AvatarLoadoutSchema = mongoose_1.SchemaFactory.createForClass(AvatarLoadout);
//# sourceMappingURL=economy.schemas.js.map
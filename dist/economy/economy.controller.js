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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EconomyController = void 0;
const class_validator_1 = require("class-validator");
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const economy_service_1 = require("./economy.service");
const economy_dto_1 = require("./dto/economy.dto");
class UnequipAvatarDto {
}
__decorate([
    (0, class_validator_1.IsIn)(["head", "body", "face", "hair", "eyes", "accessory"]),
    __metadata("design:type", String)
], UnequipAvatarDto.prototype, "slot", void 0);
class EquipProfileAvatarDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], EquipProfileAvatarDto.prototype, "sku", void 0);
class SaveAvatarDto {
}
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SaveAvatarDto.prototype, "equipped", void 0);
let EconomyController = class EconomyController {
    constructor(economy) {
        this.economy = economy;
    }
    catalog() {
        return this.economy.catalog();
    }
    webhook(req, signature) {
        return this.economy.stripeWebhook(req.rawBody || Buffer.from(""), signature);
    }
    wallet(req) {
        return this.economy.wallet(req.user.sub);
    }
    buy(req, dto) {
        return this.economy.buy(req.user.sub, dto.sku);
    }
    equipProfileAvatar(req, dto) { return this.economy.equipProfileAvatar(req.user.sub, dto.sku); }
    avatar(req) { return this.economy.avatar(req.user.sub); }
    saveAvatar(req, dto) { return this.economy.saveAvatar(req.user.sub, dto.equipped); }
    unequip(req, dto) { return this.economy.unequipAvatar(req.user.sub, dto.slot); }
    equip(req, dto) { return this.economy.equipAvatar(req.user.sub, dto.slot, dto.sku); }
    confirm(req, dto) { return this.economy.confirmCheckout(req.user.sub, dto.sessionId); }
    checkout(req, dto) {
        return this.economy.createCheckout(req.user.sub, dto.packageId);
    }
};
exports.EconomyController = EconomyController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)("catalog"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "catalog", null);
__decorate([
    (0, common_1.Post)("stripe/webhook"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)("stripe-signature")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "webhook", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)("wallet"),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "wallet", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("shop/buy"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, economy_dto_1.BuyProductDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "buy", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("profile-avatar/equip"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, EquipProfileAvatarDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "equipProfileAvatar", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)("avatar"),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "avatar", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Put)("avatar"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SaveAvatarDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "saveAvatar", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("avatar/unequip"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UnequipAvatarDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "unequip", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("avatar/equip"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, economy_dto_1.EquipAvatarDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "equip", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("checkout/confirm"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, economy_dto_1.ConfirmCheckoutDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "confirm", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)("checkout"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, economy_dto_1.CheckoutDto]),
    __metadata("design:returntype", void 0)
], EconomyController.prototype, "checkout", null);
exports.EconomyController = EconomyController = __decorate([
    (0, common_1.Controller)("economy"),
    __metadata("design:paramtypes", [economy_service_1.EconomyService])
], EconomyController);
//# sourceMappingURL=economy.controller.js.map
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
exports.EquipAvatarDto = exports.ConfirmCheckoutDto = exports.CheckoutDto = exports.BuyProductDto = void 0;
const class_validator_1 = require("class-validator");
class BuyProductDto {
}
exports.BuyProductDto = BuyProductDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.Matches)(/^[a-z0-9-]+$/),
    __metadata("design:type", String)
], BuyProductDto.prototype, "sku", void 0);
class CheckoutDto {
}
exports.CheckoutDto = CheckoutDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    (0, class_validator_1.Matches)(/^[a-z0-9-]+$/),
    __metadata("design:type", String)
], CheckoutDto.prototype, "packageId", void 0);
class ConfirmCheckoutDto {
}
exports.ConfirmCheckoutDto = ConfirmCheckoutDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], ConfirmCheckoutDto.prototype, "sessionId", void 0);
class EquipAvatarDto {
}
exports.EquipAvatarDto = EquipAvatarDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], EquipAvatarDto.prototype, "slot", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.Matches)(/^[a-z0-9-]+$/),
    __metadata("design:type", String)
], EquipAvatarDto.prototype, "sku", void 0);
//# sourceMappingURL=economy.dto.js.map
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
exports.ContactController = exports.ContactDto = exports.CONTACT_TOPICS = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const optional_jwt_auth_guard_1 = require("../auth/optional-jwt-auth.guard");
const contact_service_1 = require("./contact.service");
const client_info_1 = require("../common/client-info");
const trim = ({ value }) => (typeof value === "string" ? value.trim() : value);
const email = ({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value);
exports.CONTACT_TOPICS = ["soporte", "compra", "bug", "sugerencia", "colaboracion", "otro"];
class ContactDto {
}
exports.ContactDto = ContactDto;
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], ContactDto.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Transform)(email),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(254),
    __metadata("design:type", String)
], ContactDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsIn)(exports.CONTACT_TOPICS),
    __metadata("design:type", String)
], ContactDto.prototype, "topic", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10, { message: "El mensaje es demasiado corto" }),
    (0, class_validator_1.MaxLength)(3000),
    __metadata("design:type", String)
], ContactDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], ContactDto.prototype, "website", void 0);
let ContactController = class ContactController {
    constructor(contact) {
        this.contact = contact;
    }
    send(dto, req) {
        return this.contact.send(dto, (0, client_info_1.getClientInfo)(req).ip, req.user?.sub);
    }
};
exports.ContactController = ContactController;
__decorate([
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ContactDto, Object]),
    __metadata("design:returntype", void 0)
], ContactController.prototype, "send", null);
exports.ContactController = ContactController = __decorate([
    (0, common_1.Controller)("contact"),
    __metadata("design:paramtypes", [contact_service_1.ContactService])
], ContactController);
//# sourceMappingURL=contact.controller.js.map
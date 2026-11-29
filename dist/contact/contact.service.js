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
exports.ContactService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const contact_schema_1 = require("./contact.schema");
const user_schema_1 = require("../auth/schemas/user.schema");
const mail_service_1 = require("../mail/mail.service");
const rate_limit_1 = require("../common/rate-limit");
let ContactService = class ContactService {
    constructor(messages, users, mail) {
        this.messages = messages;
        this.users = users;
        this.mail = mail;
        this.limiter = new rate_limit_1.RateLimiter(5, 60 * 60 * 1000);
    }
    async send(dto, ip, userId) {
        if (dto.website)
            return { ok: true };
        this.limiter.check(`ip:${ip}`, "Has enviado varios mensajes seguidos. Inténtalo de nuevo en un rato.");
        const saved = await this.messages.create({
            userId, name: dto.name, email: dto.email, topic: dto.topic, message: dto.message, ip,
        });
        const user = userId ? await this.users.findById(userId).select("language").lean().catch(() => null) : null;
        const [toAdmin] = await Promise.all([
            this.mail.sendContactAdmin({ name: dto.name, email: dto.email, topic: dto.topic, message: dto.message, userId }),
            this.mail.sendContactConfirmation({ name: dto.name, email: dto.email, message: dto.message }, user?.language),
        ]);
        if (toAdmin)
            await this.messages.updateOne({ _id: saved._id }, { $set: { emailed: true } });
        return { ok: true };
    }
};
exports.ContactService = ContactService;
exports.ContactService = ContactService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(contact_schema_1.ContactMessage.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mail_service_1.MailService])
], ContactService);
//# sourceMappingURL=contact.service.js.map
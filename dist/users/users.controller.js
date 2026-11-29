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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const user_schema_1 = require("../auth/schemas/user.schema");
const preferences_dto_1 = require("./dto/preferences.dto");
const profile_dto_1 = require("./dto/profile.dto");
let UsersController = class UsersController {
    constructor(users) {
        this.users = users;
    }
    async preferences(req, dto) {
        await this.users.updateOne({ _id: req.user.sub }, { $set: { language: dto.language } });
        return { language: dto.language };
    }
    async updateProfile(req, dto) {
        const update = Object.fromEntries(Object.entries(dto).filter(([, value]) => value !== undefined));
        const user = await this.users.findByIdAndUpdate(req.user.sub, { $set: update }, { new: true, runValidators: true }).select("name email avatar profileAvatarUrl profileAvatarSku xp level language bio publicProfile showActivity notificationsEnabled createdAt").lean();
        if (!user)
            throw new common_1.NotFoundException("Usuario no encontrado");
        return {
            id: user._id.toString(), name: user.name, email: user.email, avatar: user.avatar, profileAvatarUrl: user.profileAvatarUrl ?? "", profileAvatarSku: user.profileAvatarSku ?? "",
            xp: user.xp, level: user.level, language: user.language, bio: user.bio ?? "",
            publicProfile: user.publicProfile ?? true, showActivity: user.showActivity ?? true,
            notificationsEnabled: user.notificationsEnabled ?? true, createdAt: user.createdAt,
        };
    }
    async me(req) {
        const user = await this.users
            .findById(req.user.sub)
            .select("name email avatar profileAvatarUrl profileAvatarSku xp level language bio publicProfile showActivity notificationsEnabled createdAt")
            .lean();
        if (!user)
            throw new common_1.NotFoundException("Usuario no encontrado");
        return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            avatar: user.avatar, profileAvatarUrl: user.profileAvatarUrl ?? "", profileAvatarSku: user.profileAvatarSku ?? "",
            xp: user.xp,
            level: user.level,
            language: user.language,
            bio: user.bio ?? "",
            publicProfile: user.publicProfile ?? true,
            showActivity: user.showActivity ?? true,
            notificationsEnabled: user.notificationsEnabled ?? true,
            createdAt: user.createdAt,
        };
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Patch)("preferences"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, preferences_dto_1.PreferencesDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "preferences", null);
__decorate([
    (0, common_1.Patch)("profile"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, profile_dto_1.ProfileDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Get)("me"),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "me", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)("users"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UsersController);
//# sourceMappingURL=users.controller.js.map
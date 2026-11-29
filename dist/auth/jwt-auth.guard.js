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
exports.JwtAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./schemas/user.schema");
const cache = new Map();
let JwtAuthGuard = class JwtAuthGuard {
    constructor(jwt, users) {
        this.jwt = jwt;
        this.users = users;
    }
    async canActivate(ctx) {
        const req = ctx.switchToHttp().getRequest();
        const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
        if (!token)
            throw new common_1.UnauthorizedException("Inicia sesión para continuar");
        let payload;
        try {
            payload = this.jwt.verify(token);
        }
        catch {
            throw new common_1.UnauthorizedException("Sesión no válida o caducada");
        }
        let entry = cache.get(payload.sub);
        if (!entry || Date.now() - entry.at > 20_000) {
            const user = await this.users.findById(payload.sub).select("tokenVersion isBanned").lean().catch(() => null);
            if (!user)
                throw new common_1.UnauthorizedException("Sesión no válida o caducada");
            entry = { tv: user.tokenVersion ?? 0, banned: !!user.isBanned, at: Date.now() };
            cache.set(payload.sub, entry);
            if (cache.size > 5000)
                cache.clear();
        }
        if (entry.banned)
            throw new common_1.UnauthorizedException("Cuenta desactivada");
        if ((payload.tv ?? 0) !== entry.tv)
            throw new common_1.UnauthorizedException("Tu sesión se cerró por seguridad. Vuelve a iniciar sesión.");
        req.user = payload;
        return true;
    }
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [jwt_1.JwtService, mongoose_2.Model])
], JwtAuthGuard);
//# sourceMappingURL=jwt-auth.guard.js.map
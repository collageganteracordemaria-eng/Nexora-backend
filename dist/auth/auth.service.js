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
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const user_schema_1 = require("./schemas/user.schema");
const crypto_1 = require("crypto");
const mail_service_1 = require("../mail/mail.service");
const rate_limit_1 = require("../common/rate-limit");
const sha256 = (value) => (0, crypto_1.createHash)("sha256").update(value).digest("hex");
let AuthService = AuthService_1 = class AuthService {
    constructor(users, jwt, mail) {
        this.users = users;
        this.jwt = jwt;
        this.mail = mail;
        this.logger = new common_1.Logger(AuthService_1.name);
        this.forgotLimiter = new rate_limit_1.RateLimiter(5, 15 * 60 * 1000);
        this.resetLimiter = new rate_limit_1.RateLimiter(10, 15 * 60 * 1000);
        this.loginLimiter = new rate_limit_1.RateLimiter(12, 15 * 60 * 1000);
        this.registerLimiter = new rate_limit_1.RateLimiter(8, 60 * 60 * 1000);
    }
    assertStrongPassword(password, email, name) {
        const lower = password.toLowerCase();
        const common = ["password", "contraseña", "contrasenya", "12345678", "qwerty", "abc12345", "nexora", "admin123", "letmein", "iloveyou", "football", "123456789"];
        if (common.some(c => lower.includes(c)))
            throw new common_1.BadRequestException("Esa contraseña es demasiado común. Elige otra.");
        const local = email.split("@")[0].toLowerCase();
        if (local.length >= 4 && lower.includes(local))
            throw new common_1.BadRequestException("La contraseña no puede contener tu correo.");
        if (name.length >= 4 && lower.includes(name.toLowerCase().replace(/\s+/g, "")))
            throw new common_1.BadRequestException("La contraseña no puede contener tu nombre.");
        if (/^(.)\1+$/.test(password))
            throw new common_1.BadRequestException("La contraseña es demasiado simple.");
    }
    async response(user) {
        const accessToken = await this.jwt.signAsync({
            sub: user._id.toString(),
            email: user.email,
            name: user.name,
            tv: user.tokenVersion ?? 0,
        });
        return {
            accessToken,
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                xp: user.xp,
                level: user.level,
            },
        };
    }
    async register(dto, info) {
        if (info)
            this.registerLimiter.check(`ip:${info.ip}`, "Demasiados registros desde esta conexión. Inténtalo más tarde.");
        this.assertStrongPassword(dto.password, dto.email, dto.name);
        const email = dto.email.trim().toLowerCase();
        if (await this.users.exists({ email })) {
            throw new common_1.ConflictException("Este correo ya está registrado");
        }
        try {
            const user = await this.users.create({
                name: dto.name.trim(),
                email,
                password: await bcrypt.hash(dto.password, 12),
            });
            void this.mail.sendWelcome({ name: user.name, email: user.email, language: user.language });
            return this.response(user);
        }
        catch (error) {
            if (error?.code === 11000) {
                throw new common_1.ConflictException("Este correo ya está registrado");
            }
            throw error;
        }
    }
    async login(dto, info) {
        const email = dto.email.trim().toLowerCase();
        const user = await this.users.findOne({ email }).select("+password");
        if (info) {
            this.loginLimiter.check(`ip:${info.ip}`, "Demasiados intentos de acceso. Espera unos minutos.");
            this.loginLimiter.check(`mail:${email}`, "Demasiados intentos de acceso. Espera unos minutos.");
        }
        if (user?.lockUntil && user.lockUntil.getTime() > Date.now()) {
            const minutes = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
            throw new common_1.HttpException({ statusCode: 423, message: `Cuenta bloqueada temporalmente por demasiados intentos. Inténtalo en ${minutes} min o recupera la contraseña.` }, 423);
        }
        const hash = user?.password;
        if (user && (typeof hash !== "string" || hash.length === 0)) {
            this.logger.warn(`El usuario ${email} no tiene contraseña válida guardada; hay que volver a registrarlo.`);
        }
        const passwordOk = await bcrypt
            .compare(dto.password, typeof hash === "string" && hash.length > 0 ? hash : AuthService_1.DUMMY_HASH)
            .then(ok => ok && typeof hash === "string" && hash.length > 0)
            .catch(() => false);
        if (!user || !passwordOk) {
            if (user) {
                const failed = (user.failedLogins ?? 0) + 1;
                await this.users.updateOne({ _id: user._id }, failed >= 5 ? { $set: { failedLogins: 0, lockUntil: new Date(Date.now() + 15 * 60 * 1000) } } : { $set: { failedLogins: failed } });
            }
            throw new common_1.UnauthorizedException("Correo o contraseña incorrectos");
        }
        if ((user.failedLogins ?? 0) > 0 || user.lockUntil) {
            await this.users.updateOne({ _id: user._id }, { $set: { failedLogins: 0 }, $unset: { lockUntil: "" } });
        }
        if (user.isBanned)
            throw new common_1.ForbiddenException("Cuenta desactivada");
        if (info) {
            try {
                const withDevices = await this.users.findById(user._id).select("+knownDevices").lean();
                const known = withDevices?.knownDevices ?? [];
                const isNewDevice = !known.includes(info.deviceKey);
                await this.users.updateOne({ _id: user._id }, {
                    $set: { lastLoginAt: new Date() },
                    ...(isNewDevice ? { $push: { knownDevices: { $each: [info.deviceKey], $slice: -10 } } } : {}),
                });
                const securityToken = (0, crypto_1.randomBytes)(32).toString("hex");
                await this.users.updateOne({ _id: user._id }, { $set: { resetTokenHash: sha256(securityToken), resetTokenExpires: new Date(Date.now() + 60 * 60 * 1000) } });
                void this.mail.sendLoginNotice({ name: user.name, email: user.email, language: user.language }, { ip: info.ip, device: info.device, isNewDevice, securityToken });
            }
            catch (error) {
                this.logger.warn(`No se pudo registrar el acceso de ${email}: ${error?.message}`);
            }
        }
        return this.response(user);
    }
    async forgotPassword(dto, info) {
        this.forgotLimiter.check(`ip:${info.ip}`, "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos.");
        const email = dto.email.trim().toLowerCase();
        this.forgotLimiter.check(`mail:${email}`, "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos.");
        const user = await this.users.findOne({ email });
        if (user && !user.isBanned) {
            const code = String((0, crypto_1.randomInt)(0, 1_000_000)).padStart(6, "0");
            await this.users.updateOne({ _id: user._id }, { $set: { resetCodeHash: sha256(`${user.email}:${code}`), resetCodeExpires: new Date(Date.now() + 15 * 60 * 1000), resetCodeAttempts: 0 } });
            void this.mail.sendPasswordResetCode({ name: user.name, email: user.email, language: user.language }, code);
        }
        return { ok: true, message: "Si el correo existe, te hemos enviado un código para restablecer la contraseña." };
    }
    async resetPassword(dto, info) {
        this.resetLimiter.check(`ip:${info.ip}`);
        let user = null;
        if (dto.token) {
            user = await this.users.findOne({ resetTokenHash: sha256(dto.token), resetTokenExpires: { $gt: new Date() } });
            if (!user)
                throw new common_1.BadRequestException("El enlace no es válido o ha caducado. Pide uno nuevo.");
        }
        else if (dto.email && dto.code) {
            const email = dto.email.trim().toLowerCase();
            this.resetLimiter.check(`mail:${email}`);
            const candidate = await this.users.findOne({ email }).select("+resetCodeHash +resetCodeExpires +resetCodeAttempts");
            const invalid = "El código no es correcto o ha caducado. Pide uno nuevo.";
            if (!candidate?.resetCodeHash || !candidate.resetCodeExpires || candidate.resetCodeExpires.getTime() < Date.now() || (candidate.resetCodeAttempts ?? 0) >= 5) {
                throw new common_1.BadRequestException(invalid);
            }
            const given = Buffer.from(sha256(`${email}:${dto.code}`)), real = Buffer.from(candidate.resetCodeHash);
            if (given.length !== real.length || !(0, crypto_1.timingSafeEqual)(given, real)) {
                await this.users.updateOne({ _id: candidate._id }, { $inc: { resetCodeAttempts: 1 } });
                throw new common_1.BadRequestException(invalid);
            }
            user = candidate;
        }
        else {
            throw new common_1.BadRequestException("Indica el código que te hemos enviado por correo.");
        }
        this.assertStrongPassword(dto.password, user.email, user.name);
        await this.users.updateOne({ _id: user._id }, {
            $set: { password: await bcrypt.hash(dto.password, 12), failedLogins: 0 },
            $inc: { tokenVersion: 1 },
            $unset: { resetTokenHash: "", resetTokenExpires: "", resetCodeHash: "", resetCodeExpires: "", resetCodeAttempts: "", lockUntil: "" },
        });
        void this.mail.sendPasswordChanged({ name: user.name, email: user.email, language: user.language }, { ip: info.ip, device: info.device, isNewDevice: false });
        return { ok: true, message: "Contraseña actualizada. Ya puedes iniciar sesión." };
    }
};
exports.AuthService = AuthService;
AuthService.DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5X5v3bGZ4kYQ3x0nF6D0q8g1Y2sQzWa";
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        jwt_1.JwtService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
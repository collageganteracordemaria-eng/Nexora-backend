import {
  Injectable,
  Logger,
  ConflictException,
  UnauthorizedException,
  ForbiddenException,
  BadRequestException,
  HttpException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { User } from "./schemas/user.schema";
import { createHash, randomBytes, randomInt, timingSafeEqual } from "crypto";
import { RegisterDto, LoginDto, ForgotPasswordDto, ResetPasswordDto } from "./dto/auth.dto";
import { MailService } from "../mail/mail.service";
import { RateLimiter } from "../common/rate-limit";
import type { ClientInfo } from "../common/client-info";

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectModel(User.name) private readonly users: Model<User>,
    private readonly jwt: JwtService,
    private readonly mail: MailService,
  ) {}

  private readonly forgotLimiter = new RateLimiter(5, 15 * 60 * 1000);
  private readonly resetLimiter = new RateLimiter(10, 15 * 60 * 1000);
  private readonly loginLimiter = new RateLimiter(12, 15 * 60 * 1000);
  private readonly registerLimiter = new RateLimiter(8, 60 * 60 * 1000);
  // Hash falso para gastar el mismo tiempo cuando el correo no existe (evita adivinar qué cuentas existen).
  private static readonly DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5X5v3bGZ4kYQ3x0nF6D0q8g1Y2sQzWa";

  private assertStrongPassword(password: string, email: string, name: string) {
    const lower = password.toLowerCase();
    const common = ["password", "contraseña", "contrasenya", "12345678", "qwerty", "abc12345", "nexora", "admin123", "letmein", "iloveyou", "football", "123456789"];
    if (common.some(c => lower.includes(c))) throw new BadRequestException("Esa contraseña es demasiado común. Elige otra.");
    const local = email.split("@")[0].toLowerCase();
    if (local.length >= 4 && lower.includes(local)) throw new BadRequestException("La contraseña no puede contener tu correo.");
    if (name.length >= 4 && lower.includes(name.toLowerCase().replace(/\s+/g, ""))) throw new BadRequestException("La contraseña no puede contener tu nombre.");
    if (/^(.)\1+$/.test(password)) throw new BadRequestException("La contraseña es demasiado simple.");
  }

  private async response(user: any) {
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

  async register(dto: RegisterDto, info?: ClientInfo) {
    if (info) this.registerLimiter.check(`ip:${info.ip}`, "Demasiados registros desde esta conexión. Inténtalo más tarde.");
    this.assertStrongPassword(dto.password, dto.email, dto.name);
    const email = dto.email.trim().toLowerCase();
    if (await this.users.exists({ email })) {
      throw new ConflictException("Este correo ya está registrado");
    }

    try {
      const user = await this.users.create({
        name: dto.name.trim(),
        email,
        password: await bcrypt.hash(dto.password, 12),
      });
      void this.mail.sendWelcome({ name: user.name, email: user.email, language: user.language });
      return this.response(user);
    } catch (error: any) {
      // El índice único es la autoridad final si dos registros llegan a la vez.
      if (error?.code === 11000) {
        throw new ConflictException("Este correo ya está registrado");
      }
      throw error;
    }
  }

  async login(dto: LoginDto, info?: ClientInfo) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.users.findOne({ email }).select("+password");

    // Antes: si el usuario existía pero no tenía hash válido (cuenta creada con otro
    // esquema), bcrypt.compare lanzaba "Illegal arguments: string, undefined" -> 500.
    if (info) {
      this.loginLimiter.check(`ip:${info.ip}`, "Demasiados intentos de acceso. Espera unos minutos.");
      this.loginLimiter.check(`mail:${email}`, "Demasiados intentos de acceso. Espera unos minutos.");
    }
    if (user?.lockUntil && user.lockUntil.getTime() > Date.now()) {
      const minutes = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
      throw new HttpException({ statusCode: 423, message: `Cuenta bloqueada temporalmente por demasiados intentos. Inténtalo en ${minutes} min o recupera la contraseña.` }, 423);
    }

    const hash = user?.password;
    if (user && (typeof hash !== "string" || hash.length === 0)) {
      this.logger.warn(`El usuario ${email} no tiene contraseña válida guardada; hay que volver a registrarlo.`);
    }
    const passwordOk = await bcrypt
      .compare(dto.password, typeof hash === "string" && hash.length > 0 ? hash : AuthService.DUMMY_HASH)
      .then(ok => ok && typeof hash === "string" && hash.length > 0)
      .catch(() => false);

    if (!user || !passwordOk) {
      if (user) {
        const failed = (user.failedLogins ?? 0) + 1;
        await this.users.updateOne(
          { _id: user._id },
          failed >= 5 ? { $set: { failedLogins: 0, lockUntil: new Date(Date.now() + 15 * 60 * 1000) } } : { $set: { failedLogins: failed } },
        );
      }
      throw new UnauthorizedException("Correo o contraseña incorrectos");
    }
    if ((user.failedLogins ?? 0) > 0 || user.lockUntil) {
      await this.users.updateOne({ _id: user._id }, { $set: { failedLogins: 0 }, $unset: { lockUntil: "" } });
    }
    if (user.isBanned) throw new ForbiddenException("Cuenta desactivada");

    // Aviso por correo en cada acceso; si el dispositivo (navegador + sistema) es nuevo, se manda como alerta.
    if (info) {
      try {
        const withDevices = await this.users.findById(user._id).select("+knownDevices").lean();
        const known: string[] = (withDevices as any)?.knownDevices ?? [];
        const isNewDevice = !known.includes(info.deviceKey);
        await this.users.updateOne(
          { _id: user._id },
          {
            $set: { lastLoginAt: new Date() },
            ...(isNewDevice ? { $push: { knownDevices: { $each: [info.deviceKey], $slice: -10 } } } : {}),
          },
        );
        // Enlace de un clic para «no he sido yo»: lleva directo a crear contraseña nueva (y cierra las demás sesiones).
        const securityToken = randomBytes(32).toString("hex");
        await this.users.updateOne(
          { _id: user._id },
          { $set: { resetTokenHash: sha256(securityToken), resetTokenExpires: new Date(Date.now() + 60 * 60 * 1000) } },
        );
        void this.mail.sendLoginNotice(
          { name: user.name, email: user.email, language: user.language },
          { ip: info.ip, device: info.device, isNewDevice, securityToken },
        );
      } catch (error: any) {
        this.logger.warn(`No se pudo registrar el acceso de ${email}: ${error?.message}`);
      }
    }
    return this.response(user);
  }

  /** Siempre responde igual, exista o no el correo (no revela qué cuentas hay). */
  async forgotPassword(dto: ForgotPasswordDto, info: ClientInfo) {
    this.forgotLimiter.check(`ip:${info.ip}`, "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos.");
    const email = dto.email.trim().toLowerCase();
    this.forgotLimiter.check(`mail:${email}`, "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos.");
    const user = await this.users.findOne({ email });
    if (user && !user.isBanned) {
      // Código de 6 dígitos que llega SOLO al correo de la cuenta. Caduca en 15 min y se anula tras 5 fallos.
      const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
      await this.users.updateOne(
        { _id: user._id },
        { $set: { resetCodeHash: sha256(`${user.email}:${code}`), resetCodeExpires: new Date(Date.now() + 15 * 60 * 1000), resetCodeAttempts: 0 } },
      );
      void this.mail.sendPasswordResetCode({ name: user.name, email: user.email, language: user.language }, code);
    }
    return { ok: true, message: "Si el correo existe, te hemos enviado un código para restablecer la contraseña." };
  }

  async resetPassword(dto: ResetPasswordDto, info: ClientInfo) {
    this.resetLimiter.check(`ip:${info.ip}`);
    let user: any = null;
    if (dto.token) {
      user = await this.users.findOne({ resetTokenHash: sha256(dto.token), resetTokenExpires: { $gt: new Date() } });
      if (!user) throw new BadRequestException("El enlace no es válido o ha caducado. Pide uno nuevo.");
    } else if (dto.email && dto.code) {
      const email = dto.email.trim().toLowerCase();
      this.resetLimiter.check(`mail:${email}`);
      const candidate: any = await this.users.findOne({ email }).select("+resetCodeHash +resetCodeExpires +resetCodeAttempts");
      const invalid = "El código no es correcto o ha caducado. Pide uno nuevo.";
      if (!candidate?.resetCodeHash || !candidate.resetCodeExpires || candidate.resetCodeExpires.getTime() < Date.now() || (candidate.resetCodeAttempts ?? 0) >= 5) {
        throw new BadRequestException(invalid);
      }
      const given = Buffer.from(sha256(`${email}:${dto.code}`)), real = Buffer.from(candidate.resetCodeHash);
      if (given.length !== real.length || !timingSafeEqual(given, real)) {
        await this.users.updateOne({ _id: candidate._id }, { $inc: { resetCodeAttempts: 1 } });
        throw new BadRequestException(invalid);
      }
      user = candidate;
    } else {
      throw new BadRequestException("Indica el código que te hemos enviado por correo.");
    }
    this.assertStrongPassword(dto.password, user.email, user.name);
    await this.users.updateOne(
      { _id: user._id },
      {
        $set: { password: await bcrypt.hash(dto.password, 12), failedLogins: 0 },
        $inc: { tokenVersion: 1 }, // invalida todas las sesiones abiertas
        $unset: { resetTokenHash: "", resetTokenExpires: "", resetCodeHash: "", resetCodeExpires: "", resetCodeAttempts: "", lockUntil: "" },
      },
    );
    void this.mail.sendPasswordChanged({ name: user.name, email: user.email, language: user.language }, { ip: info.ip, device: info.device, isNewDevice: false });
    return { ok: true, message: "Contraseña actualizada. Ya puedes iniciar sesión." };
  }
}

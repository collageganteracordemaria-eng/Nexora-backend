import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "./schemas/user.schema";

/**
 * Valida el JWT y además comprueba que la cuenta siga activa y que la sesión no se haya invalidado
 * (cambio de contraseña => tokenVersion sube y los tokens antiguos dejan de valer). Resultado en caché 20 s.
 */
const cache = new Map<string, { tv: number; banned: boolean; at: number }>();

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwt: JwtService, @InjectModel(User.name) private users: Model<User>) {}

  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) throw new UnauthorizedException("Inicia sesión para continuar");
    let payload: any;
    try { payload = this.jwt.verify(token); }
    catch { throw new UnauthorizedException("Sesión no válida o caducada"); }

    let entry = cache.get(payload.sub);
    if (!entry || Date.now() - entry.at > 20_000) {
      const user: any = await this.users.findById(payload.sub).select("tokenVersion isBanned").lean().catch(() => null);
      if (!user) throw new UnauthorizedException("Sesión no válida o caducada");
      entry = { tv: user.tokenVersion ?? 0, banned: !!user.isBanned, at: Date.now() };
      cache.set(payload.sub, entry);
      if (cache.size > 5000) cache.clear();
    }
    if (entry.banned) throw new UnauthorizedException("Cuenta desactivada");
    if ((payload.tv ?? 0) !== entry.tv) throw new UnauthorizedException("Tu sesión se cerró por seguridad. Vuelve a iniciar sesión.");
    req.user = payload;
    return true;
  }
}

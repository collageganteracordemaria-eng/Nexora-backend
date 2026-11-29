import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
@Injectable()
export class OptionalJwtAuthGuard implements CanActivate {
 constructor(private jwt: JwtService) {}
 canActivate(ctx: ExecutionContext) {
  const req = ctx.switchToHttp().getRequest();
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return true;
  try { req.user = this.jwt.verify(token); } catch { req.user = undefined; }
  return true;
 }
}

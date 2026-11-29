import { Body, Controller, Post, Req } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ForgotPasswordDto, LoginDto, RegisterDto, ResetPasswordDto } from "./dto/auth.dto";
import { getClientInfo } from "../common/client-info";

@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post("register") register(@Body() dto: RegisterDto, @Req() req: any) { return this.auth.register(dto, getClientInfo(req)); }
  @Post("login") login(@Body() dto: LoginDto, @Req() req: any) { return this.auth.login(dto, getClientInfo(req)); }
  @Post("forgot-password") forgot(@Body() dto: ForgotPasswordDto, @Req() req: any) { return this.auth.forgotPassword(dto, getClientInfo(req)); }
  @Post("reset-password") reset(@Body() dto: ResetPasswordDto, @Req() req: any) { return this.auth.resetPassword(dto, getClientInfo(req)); }
}

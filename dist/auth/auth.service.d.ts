import { Model } from "mongoose";
import { JwtService } from "@nestjs/jwt";
import { User } from "./schemas/user.schema";
import { RegisterDto, LoginDto, ForgotPasswordDto, ResetPasswordDto } from "./dto/auth.dto";
import { MailService } from "../mail/mail.service";
import type { ClientInfo } from "../common/client-info";
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    private readonly mail;
    private readonly logger;
    constructor(users: Model<User>, jwt: JwtService, mail: MailService);
    private readonly forgotLimiter;
    private readonly resetLimiter;
    private readonly loginLimiter;
    private readonly registerLimiter;
    private static readonly DUMMY_HASH;
    private assertStrongPassword;
    private response;
    register(dto: RegisterDto, info?: ClientInfo): Promise<{
        accessToken: string;
        user: {
            id: any;
            name: any;
            email: any;
            avatar: any;
            xp: any;
            level: any;
        };
    }>;
    login(dto: LoginDto, info?: ClientInfo): Promise<{
        accessToken: string;
        user: {
            id: any;
            name: any;
            email: any;
            avatar: any;
            xp: any;
            level: any;
        };
    }>;
    forgotPassword(dto: ForgotPasswordDto, info: ClientInfo): Promise<{
        ok: boolean;
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto, info: ClientInfo): Promise<{
        ok: boolean;
        message: string;
    }>;
}

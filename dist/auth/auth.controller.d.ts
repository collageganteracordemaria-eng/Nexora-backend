import { AuthService } from "./auth.service";
import { ForgotPasswordDto, LoginDto, RegisterDto, ResetPasswordDto } from "./dto/auth.dto";
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto, req: any): Promise<{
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
    login(dto: LoginDto, req: any): Promise<{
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
    forgot(dto: ForgotPasswordDto, req: any): Promise<{
        ok: boolean;
        message: string;
    }>;
    reset(dto: ResetPasswordDto, req: any): Promise<{
        ok: boolean;
        message: string;
    }>;
}

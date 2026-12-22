import { AuthService } from './auth.service';
import { sendOTPDto } from './dto/send.otp.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(payload: LoginDto): Promise<{
        success: boolean;
        message: string;
        role: import("../../generated/prisma/enums").Roles;
        accessToken: string;
        refreshToken: string;
    }>;
    sendOTP(payload: sendOTPDto): Promise<{
        success: boolean;
        message: string;
    }>;
}

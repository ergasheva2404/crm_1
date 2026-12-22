import { sendOTPDto } from './dto/send.otp.dto';
import { EmailService } from '../../common/emails/email.service';
import { RedisService } from '../../common/redis/redis.service';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { Roles } from '../../generated/prisma/enums';
export declare class AuthService {
    private emailService;
    private redisService;
    private prisma;
    private jwtService;
    constructor(emailService: EmailService, redisService: RedisService, prisma: PrismaService, jwtService: JwtService);
    login(payload: LoginDto): Promise<{
        success: boolean;
        message: string;
        role: Roles;
        accessToken: string;
        refreshToken: string;
    }>;
    sendOTP(payload: sendOTPDto): Promise<{
        success: boolean;
        message: string;
    }>;
}

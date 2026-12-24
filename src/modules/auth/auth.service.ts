import { Injectable, NotFoundException } from '@nestjs/common';
import { sendOTPDto } from './dto/send.otp.dto';
import { EmailService } from '../../common/emails/email.service';
import { RedisService } from '../../common/redis/redis.service';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from '../../core/database/prisma.service';
import argon from "argon2"
import { JwtService } from '@nestjs/jwt';
import { Roles } from '../../generated/prisma/enums';

@Injectable()
export class AuthService {
    constructor(
        private emailService: EmailService,
        private redisService: RedisService,
        private prisma: PrismaService,
        private jwtService: JwtService
    ) { }

    async login(payload: LoginDto) {

        let existsUser = await this.prisma.user.findFirst({
            where: {
                phone: payload.phone
            }
        })

        if (!existsUser) {
            let existsCreator = await this.prisma.creator.findFirst({
                where: {
                    phone: payload.phone
                }
            })
            if (!existsCreator) {
                throw new NotFoundException("User not found")

            }
            if (!await argon.verify(existsCreator.password, payload.password)) {
                throw new NotFoundException("User not found")
            }

            return {
                success: true,
                message: "User successfully logged",
                role: Roles.creator,
                accessToken: this.jwtService.sign({ id: existsCreator.id, role: Roles.creator, center_id: existsCreator.center_id }, { secret: process.env.JWT_SECRET }),
                refreshToken: this.jwtService.sign({ id: existsCreator.id, role: Roles.creator, center_id: existsCreator.center_id }, { secret: process.env.JWT_SECRET })
            }
        }
        if (!await argon.verify(existsUser.password, payload.password)) {
            throw new NotFoundException("User not found")
        }

        return {
            success: true,
            message: "User successfully logged",
            role:existsUser.role,
            accessToken: this.jwtService.sign({ id: existsUser.id, role: existsUser.role, branch_id :existsUser.branch_id }, { secret: process.env.JWT_SECRET }),
            refreshToken: this.jwtService.sign({ id: existsUser.id, role: existsUser.role, branch_id :existsUser.branch_id  }, { secret: process.env.JWT_SECRET })
        }
    }

    async sendOTP(payload: sendOTPDto) {
        let generateDto = Math.floor(100000 + Math.random() * 900000)
       await  this.emailService.sendEmail(payload.email, generateDto)
       await  this.redisService.set(payload.email, generateDto)

        return {
            success: true,
            message: `OTP code waas sent to ${payload.email}`
        }
    }
}

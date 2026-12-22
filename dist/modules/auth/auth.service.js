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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const email_service_1 = require("../../common/emails/email.service");
const redis_service_1 = require("../../common/redis/redis.service");
const prisma_service_1 = require("../../core/database/prisma.service");
const argon2_1 = __importDefault(require("argon2"));
const jwt_1 = require("@nestjs/jwt");
const enums_1 = require("../../generated/prisma/enums");
let AuthService = class AuthService {
    emailService;
    redisService;
    prisma;
    jwtService;
    constructor(emailService, redisService, prisma, jwtService) {
        this.emailService = emailService;
        this.redisService = redisService;
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async login(payload) {
        let existsUser = await this.prisma.user.findFirst({
            where: {
                phone: payload.phone
            }
        });
        if (!existsUser) {
            let existsCreator = await this.prisma.creator.findFirst({
                where: {
                    phone: payload.phone
                }
            });
            if (!existsCreator) {
                throw new common_1.NotFoundException("User not found");
            }
            if (!await argon2_1.default.verify(existsCreator.password, payload.password)) {
                throw new common_1.NotFoundException("User not found");
            }
            return {
                success: true,
                message: "User successfully logged",
                role: enums_1.Roles.creator,
                accessToken: this.jwtService.sign({ id: existsCreator.id, role: enums_1.Roles.creator, center_id: existsCreator.center_id }, { secret: process.env.JWT_SECRET }),
                refreshToken: this.jwtService.sign({ id: existsCreator.id, role: enums_1.Roles.creator, center_id: existsCreator.center_id }, { secret: process.env.JWT_SECRET })
            };
        }
        if (!await argon2_1.default.verify(existsUser.password, payload.password)) {
            throw new common_1.NotFoundException("User not found");
        }
        return {
            success: true,
            message: "User successfully logged",
            role: existsUser.role,
            accessToken: this.jwtService.sign({ id: existsUser.id, role: existsUser.role, branch_id: existsUser.branch_id }, { secret: process.env.JWT_SECRET }),
            refreshToken: this.jwtService.sign({ id: existsUser.id, role: existsUser.role, branch_id: existsUser.branch_id }, { secret: process.env.JWT_SECRET })
        };
    }
    async sendOTP(payload) {
        let generateDto = Math.floor(100000 + Math.random() * 900000);
        this.emailService.sendEmail(payload.email, generateDto);
        this.redisService.set(payload.email, generateDto);
        return {
            success: true,
            message: `OTP code waas sent to ${payload.email}`
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [email_service_1.EmailService,
        redis_service_1.RedisService,
        prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
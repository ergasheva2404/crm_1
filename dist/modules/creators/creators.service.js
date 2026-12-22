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
exports.CreatorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../core/database/prisma.service");
const redis_service_1 = require("../../common/redis/redis.service");
const argon2_1 = __importDefault(require("argon2"));
let CreatorsService = class CreatorsService {
    prisma;
    redisService;
    constructor(prisma, redisService) {
        this.prisma = prisma;
        this.redisService = redisService;
    }
    async getAllCreators() {
        let creators = await this.prisma.creator.findMany({
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                status: true,
                created_at: true
            },
            orderBy: {
                created_at: "desc"
            }
        });
        return {
            success: true,
            data: creators
        };
    }
    async getOneCreator(id) {
        const creator = await this.prisma.creator.findUnique({
            where: { id },
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                center_id: true,
                status: true,
                created_at: true,
                updated_at: true,
            },
        });
        if (!creator) {
            throw new common_1.NotFoundException('Creator not found');
        }
        return {
            success: true,
            data: creator,
        };
    }
    async createCreator(payload) {
        let existOTP = await this.redisService.get(payload.email);
        if (existOTP != payload.otp) {
            throw new common_1.BadRequestException("OTP code is invalid");
        }
        const hashPassword = await argon2_1.default.hash(payload.password);
        await this.prisma.creator.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                password: hashPassword,
                center_id: payload.center_id
            }
        });
        this.redisService.del(payload.email);
        return {
            success: true,
            message: "User created!"
        };
    }
    async updateCreator(id, payload) {
        const creator = await this.prisma.creator.findUnique({
            where: { id },
        });
        if (!creator) {
            throw new common_1.NotFoundException('Creator not found');
        }
        if (payload?.email && payload.email !== creator.email) {
            const existsEmail = await this.prisma.creator.findUnique({
                where: { email: payload.email },
            });
            if (existsEmail) {
                throw new common_1.ConflictException('Creator with this email already exists');
            }
        }
        if (payload?.phone && payload.phone !== creator.phone) {
            const existsPhone = await this.prisma.creator.findUnique({
                where: { phone: payload.phone },
            });
            if (existsPhone) {
                throw new common_1.ConflictException('Creator with this phone already exists');
            }
        }
        const data = {
            fullname: payload?.fullname,
            phone: payload?.phone,
            email: payload?.email,
            center_id: payload?.center_id,
        };
        if (payload?.password) {
            data.password = await argon2_1.default.hash(payload.password);
        }
        const updatedCreator = await this.prisma.creator.update({
            where: { id },
            data,
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                center_id: true,
                status: true,
                updated_at: true,
            },
        });
        return {
            success: true,
            message: 'Creator updated successfully!',
            data: updatedCreator,
        };
    }
    async deleteCreator(id) {
        const creator = await this.prisma.creator.findUnique({
            where: { id },
        });
        if (!creator) {
            throw new common_1.NotFoundException('Creator not found');
        }
        await this.prisma.creator.delete({
            where: { id },
        });
        return {
            success: true,
            message: 'Creator deleted successfully!',
        };
    }
};
exports.CreatorsService = CreatorsService;
exports.CreatorsService = CreatorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], CreatorsService);
//# sourceMappingURL=creators.service.js.map
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { RedisService } from '../../common/redis/redis.service';
import argon from "argon2"

@Injectable()
export class CreatorsService {
    constructor(
        private prisma: PrismaService,
        private redisService: RedisService
    ) { }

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
        })

        return {
            success: true,
            data: creators
        }
    }

    async getOneCreator(id: number) {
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
            throw new NotFoundException('Creator not found');
        }

        return {
            success: true,
            data: creator,
        };
    }

    async createCreator(payload: CreateCreatorDto) {
        let existOTP = await this.redisService.get(payload.email)

        if (existOTP != payload.otp) {
            throw new BadRequestException("OTP code is invalid")
        }


        const hashPassword = await argon.hash(payload.password)
        await this.prisma.creator.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                password: hashPassword,
                center_id: payload.center_id
            }
        })

        this.redisService.del(payload.email)

        return {
            success: true,
            message: "User created!"
        }
    }

    async updateCreator(id: number, payload: Partial<CreateCreatorDto>) {
        const creator = await this.prisma.creator.findUnique({
            where: { id },
        });

        if (!creator) {
            throw new NotFoundException('Creator not found');
        }

        if (payload?.email && payload.email !== creator.email) {
            const existsEmail = await this.prisma.creator.findUnique({
                where: { email: payload.email },
            });
            if (existsEmail) {
                throw new ConflictException('Creator with this email already exists');
            }
        }

        if (payload?.phone && payload.phone !== creator.phone) {
            const existsPhone = await this.prisma.creator.findUnique({
                where: { phone: payload.phone },
            });
            if (existsPhone) {
                throw new ConflictException('Creator with this phone already exists');
            }
        }

        const data: any = {
            fullname: payload?.fullname,
            phone: payload?.phone,
            email: payload?.email,
            center_id: payload?.center_id,
        };

        if (payload?.password) {
            data.password = await argon.hash(payload.password);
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

    async deleteCreator(id: number) {
        const creator = await this.prisma.creator.findUnique({
            where: { id },
        });

        if (!creator) {
            throw new NotFoundException('Creator not found');
        }

        await this.prisma.creator.delete({
            where: { id },
        });

        return {
            success: true,
            message: 'Creator deleted successfully!',
        };
    }


}

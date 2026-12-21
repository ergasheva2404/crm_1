import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCenterDto } from './dto/create.center.dto';

@Injectable()
export class CentersService {
    constructor(private prisma: PrismaService) { }

    async getAllCenters() {
        let centers = await this.prisma.center.findMany()

        return {
            success: true,
            data: centers
        }
    }

    async getOneCenter(id: number) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }

        return {
            success: true,
            data: center,
        };
    }

    async createCenter(payload: CreateCenterDto) {

        let existsCenter = await this.prisma.center.findFirst({
            where: {
                name: payload.name

            }
        })

        if (existsCenter) {
            throw new ConflictException("Center with this name already exists")
        }

        await this.prisma.center.create({
            data: payload
        })

        return {
            success: true,
            message: "Center created successfully!"
        }
    }

    async updateCenter(id: number, payload: Partial<CreateCenterDto>) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }

        if (payload.name && payload.name !== center.name) {
            const existsCenter = await this.prisma.center.findFirst({
                where: { name: payload.name },
            });

            if (existsCenter) {
                throw new ConflictException('Center with this name already exists');
            }
        }

        const updatedCenter = await this.prisma.center.update({
            where: { id },
            data: payload,
        });

        return {
            success: true,
            message: 'Center updated successfully!',
            data: updatedCenter,
        };
    }

    async deleteCenter(id: number) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }

        await this.prisma.center.delete({
            where: { id },
        });

        return {
            success: true,
            message: 'Center deleted successfully!',
        };
    }
}

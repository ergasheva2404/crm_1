import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createBranchDto } from './dto/create-branch-dto';

@Injectable()
export class BranchesService {
    constructor(private prisma: PrismaService) { }
    async createBranch(payload: createBranchDto, user: { center_id: number }) {

        let existBranch = await this.prisma.branches.findFirst({
            where: {
                OR: [
                    { phone: payload.phone },
                    { name: payload.name }
                ]
            }
        })

        if (existBranch) {
            throw new ConflictException("Branch already exists with this name or phone!")
        }
        await this.prisma.branches.create({
            data: {
                name: payload.name,
                phone: payload.phone,
                address: payload.address,
                center_id: user.center_id
            }
        })

        return {
            success: true,
            message: "Branch created successfully!"
        }
    }
    async getMyBranches(user: { center_id: number }) {
        const branches = await this.prisma.branches.findMany({
            where: {
                center_id: user.center_id,
                status: "active"
            },
            orderBy: {
                created_at: 'desc',
            },
        });

        return {
            success: true,
            data: branches,
        }
    }
    async getOneBranch(id: number, user: { center_id: number }) {
        let branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        return {
            success: true,
            data: branch,
        };
    }
    async updateBranch(
        id: number,
        payload: Partial<createBranchDto>,
        user: { center_id: number },
    ) {
        const branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        if (payload?.name && payload.name !== branch.name) {
            const existsName = await this.prisma.branches.findUnique({
                where: { name: payload.name },
            });
            if (existsName) {
                throw new ConflictException('Branch with this name already exists!');
            }
        }

        if (payload?.phone && payload.phone !== branch.phone) {
            const existsPhone = await this.prisma.branches.findUnique({
                where: { phone: payload.phone },
            });
            if (existsPhone) {
                throw new ConflictException('Branch with this phone already exists!');
            }
        }

        const updatedBranch = await this.prisma.branches.update({
            where: { id },
            data: payload,
        });

        return {
            success: true,
            message: 'Branch updated successfully!',
            data: updatedBranch,
        };
    }
    async deleteBranch(id: number, user: { center_id: number }) {
        const branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        await this.prisma.branches.delete({
            where: { id },
        });

        return {
            success: true,
            message: 'Branch deleted successfully!',
        };
    }
}

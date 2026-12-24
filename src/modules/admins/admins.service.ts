import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import argon from 'argon2';
import { createAdminDto } from './dto/create-admin-dto';
import { Roles, Status } from '../../generated/prisma/enums';


@Injectable()
export class AdminsService {
    constructor(private prisma: PrismaService) { }


    private async checkBranch(user: { branch_id: number; center_id: number; role: Roles }, branch_id: number) {
        let existBranch = await this.prisma.branches.findFirst({
            where: {
                id: branch_id
            }
        })
        if (!existBranch) {
            throw new NotFoundException("Branch not found with this id!")
        }

        if (user.role == Roles.admin && user.branch_id != branch_id) {
            throw new ForbiddenException("You haven't enough permissions")
        }

        if (user.role == "creator") {
            let existBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: user.center_id
                },
                select: {
                    id: true
                }
            })

            let BranchId = existBranches.map(branch => branch.id)

            if (!BranchId.includes(branch_id)) {
                throw new ForbiddenException("You haven't enough permissions")
            }

        }
    }
    async createAdmin(
        payload: createAdminDto,
        user: { branch_id: number; center_id: number; role: Roles },
        filename?: string
    ) {
        await this.checkBranch(user, payload.branch_id)

        const existPhone = await this.prisma.user.findFirst({
            where: {
                phone: payload.phone
            }
        })

        if (existPhone) {
            throw new ConflictException('Admin with this phone already exists!')
        }

        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                role: Roles.admin,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                photo: filename ?? null,
                branch: {
                    connect: { id: payload.branch_id }
                }
            }
        })

        return {
            success: true,
            message: 'Admin successfully created!'
        }
    }

    async getAllAdmins(user: { branch_id: number; center_id: number; role: Roles }) {
        if (user.role === Roles.admin) {
            const admins = await this.prisma.user.findMany({
                where: {
                    role: Roles.admin,
                    status: Status.active,
                    branch_id: user.branch_id
                },
                select: {
                id: true,
                fullname: true,
                branch_id: true,
                photo: true,
                phone: true,
                email: true,
                birth_date: true
            }

            })
            return {
                success: true,
                data: admins
            }
        }

        if (user.role === Roles.creator) {
            const admins = await this.prisma.user.findMany({
                where: {
                    role: Roles.admin,
                    status: Status.active,
                    branch: {
                        center_id: user.center_id
                    }
                }
            })
            return {
                success: true,
                data: admins
            }
        }

        throw new ForbiddenException("You haven't enough permissions")
    }

    async getOneAdmin(id: number, user: { branch_id: number; center_id: number; role: Roles }) {
        if (user.role === Roles.admin) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch_id: user.branch_id
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found in this branch')
            }
            return {
                success: true,
                data: admin
            }
        }
        if (user.role === Roles.creator) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch: {
                        center_id: user.center_id
                    }
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found')
            }

            return {
                success: true,
                data: admin
            }
        }

        throw new ForbiddenException("You haven't enough permissions")
    }

    async updateAdmin(
        id: number,
        payload: Partial<createAdminDto>,
        user: { id: number; branch_id: number; center_id: number; role: Roles },
    ) {
        if (user.role === Roles.admin) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch_id: user.branch_id
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found in this branch')
            }

            if (user.id !== id) {
                throw new ForbiddenException("You haven't enough permissions")
            }

            const updatedAdmin = await this.prisma.user.update({
                where: { id },
                data: payload
            })

            return {
                success: true,
                message: 'Admin updated successfully!',
                data: updatedAdmin
            }
        }

        if (user.role === Roles.creator) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch: {
                        center_id: user.center_id
                    }
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found')
            }

            const updatedAdmin = await this.prisma.user.update({
                where: { id },
                data: payload
            })

            return {
                success: true,
                message: 'Admin updated successfully!',
                data: updatedAdmin
            }
        }

        throw new ForbiddenException("You haven't enough permissions")
    }

    async deleteAdmin(
        id: number,
        user: { branch_id: number; center_id: number; role: Roles }
    ) {
        if (user.role === Roles.admin) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch_id: user.branch_id
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found in this branch')
            }

            await this.prisma.user.update({
                where: { id },
                data: {
                    status: Status.inactive
                }
            })

            return {
                success: true,
                message: 'Admin deleted successfully!'
            }
        }

        if (user.role === Roles.creator) {
            const admin = await this.prisma.user.findFirst({
                where: {
                    id,
                    role: Roles.admin,
                    branch: {
                        center_id: user.center_id
                    }
                }
            })

            if (!admin) {
                throw new NotFoundException('Admin not found')
            }

            await this.prisma.user.update({
                where: { id },
                data: {
                    status: Status.inactive
                }
            })

            return {
                success: true,
                message: 'Admin deactivated successfully!'
            }
        }

        throw new ForbiddenException("You haven't enough permissions")
    }
}
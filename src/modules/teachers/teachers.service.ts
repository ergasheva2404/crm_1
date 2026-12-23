import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createTeacherDto } from './dto/create-teacher-dto';
import argon from "argon2"
import { Roles } from '../../generated/prisma/enums';
import { retry } from 'rxjs';

@Injectable()
export class TeachersService {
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
                throw new ForbiddenException("This branch does not belong to your center!")
            }

        }
    }

    async getAllTeachers() {
        let teachers = await this.prisma.user.findMany({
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

        return{
            success: true,
            data:teachers
        }

    }
    async createTeacher(payload: createTeacherDto, user: { branch_id: number, center_id: number; role: Roles }, filename?: string) {
        let branchId: number;

        if (user.role === Roles.admin) {
            branchId = user.branch_id!;
        } else {
            if (!payload.branch_id) {
                throw new BadRequestException('Creator must provide branch_id!');
            }
            await this.checkBranch(user, payload.branch_id);
            branchId = payload.branch_id;
        }

        const existingUser = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: payload.email },
                    { phone: payload.phone }
                ],
            },
            select: {
                id: true,
                email: true, phone: true
            },
        })

        if (existingUser) {
            if (existingUser.email === payload.email) {
                throw new ConflictException('User with this email already exists!');
            }
            throw new ConflictException('User with this phone number already exists!');
        }

        let birthDate = new Date(payload.birth_date);
        if (isNaN(birthDate.getTime()) || birthDate >= new Date()) {
            throw new BadRequestException('Invalid birth_date!');
        }


        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                role: Roles.teacher,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                photo: filename ?? null,
                branch: {
                    connect: {
                        id: branchId,
                    },
                }

            }
        })

        return {
            success: true,
            message: "Teacher successfully created!"
        }
    }
}

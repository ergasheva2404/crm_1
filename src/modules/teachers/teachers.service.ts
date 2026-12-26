import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createTeacherDto } from './dto/create-teacher-dto';
import argon from "argon2"
import { Roles, Status } from '../../generated/prisma/enums';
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

    async getAllTeachers(user: { branch_id: number; center_id: number; role: Roles }) {
        const teachers = await this.prisma.user.findMany({
            where: {
                role: Roles.teacher,
                status: Status.active,
                branch_id: user.role === Roles.admin ? user.branch_id : undefined,
                branch: user.role === Roles.creator ? { center_id: user.center_id } : undefined
            },
            select: {
                id: true,
                fullname: true,
                photo: true,
                phone: true,
                birth_date: true,
                created_at: true
            },
            orderBy: {
                created_at: 'desc'
            }
        })

        return {
            success: true,
            data: teachers
        }
    }

    async getTeacherById(id: number, user: { branch_id: number; center_id: number; role: Roles }) {
        const teacher = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.teacher,
                status: Status.active
            },
            select: {
                id: true,
                fullname: true,
                photo: true,
                phone: true,
                email: true,
                gender: true,
                birth_date: true,
                branch_id: true,
                created_at: true
            }
        })

        if (!teacher) {
            throw new NotFoundException('Teacher not found!')
        }

        await this.checkBranch(user, teacher.branch_id!)

        return {
            success: true,
            data: teacher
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

    async updateTeacher(
        id: number,
        payload: Partial<createTeacherDto>,
        user: { branch_id: number; center_id: number; role: Roles },
        filename?: string
    ) {
        const teacher = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.teacher,
            }
        })

        if (!teacher) {
            throw new NotFoundException('Teacher not found!')
        }

        await this.checkBranch(user, teacher.branch_id!)

        if (payload.email && payload.email !== teacher.email) {
            const existEmail = await this.prisma.user.findFirst({
                where: { email: payload.email }
            })
            if (existEmail) {
                throw new ConflictException('User with this email already exists!')
            }
        }

        if (payload.phone && payload.phone !== teacher.phone) {
            const existPhone = await this.prisma.user.findFirst({
                where: { phone: payload.phone }
            })
            if (existPhone) {
                throw new ConflictException('User with this phone number already exists!')
            }
        }

        const updated = await this.prisma.user.update({
            where: { id },
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                gender: payload.gender,
                branch_id: user.branch_id,
                birth_date: payload.birth_date ? new Date(payload.birth_date) : undefined,
                password: payload.password ? await argon.hash(payload.password) : undefined,
                photo: filename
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
            message: 'Teacher successfully updated!',
            data: updated
        }
    }
    async deleteTeacher(id: number, user: { branch_id: number; center_id: number; role: Roles }) {
        const teacher = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.teacher,
                status: Status.active
            }
        })

        if (!teacher) {
            throw new NotFoundException('Teacher not found!')
        }

        await this.checkBranch(user, teacher.branch_id!)

        await this.prisma.user.update({
            where: { id },
            data: {
                status: Status.inactive
            }
        })

        return {
            success: true,
            message: 'Teacher successfully deleted!'
        }
    }

    async getMyGroups(user: { branch_id: number, id: number }) {
        let groups = await this.prisma.groupTeacher.findMany({
            where: {
                teacher_id: user.id,
                status: "active",
                branch_id: user.branch_id
            },
            select: {
                group: {
                    select: {
                        id: true,
                        name: true,
                        start_date: true,
                        start_time: true,
                        week_days: true,
                        course: {
                            select: {
                                name: true,
                                duration_hours: true
                            }
                        },
                        room: {
                            select: {
                                name: true,
                                capacity: true
                            }
                        },
                        groupTeachers: {
                            select: {
                                user: {
                                    select: {
                                        fullname: true
                                    }
                                }
                            }
                        },
                        branch: {
                            select: {
                                name: true
                            }
                        },
                        _count: {
                            select: {
                                groupStudents: true,
                            }
                        }

                    }
                }
            }
        })

        let formatGroup = groups.map(group => {

            const [hours, minutes] = group.group.start_time.split(":").map(Number)

            const startDate = new Date()
            startDate.setHours(hours, minutes, 0, 0)

            startDate.setMinutes(startDate.getMinutes() + group.group.course.duration_hours)

            const end_time = startDate.toTimeString().slice(0, 5)

            return {
                id: group.group.id,
                group_name: group.group.name,
                start_time: group.group.start_time,
                end_time: end_time,
                branch_name: group.group.branch.name,
                course_name: group.group.course.name,
                start_date: group.group.start_date,
                week_days: group.group.week_days,
                teachers: group.group.groupTeachers.map(gt => gt.user.fullname),
                room_name: group.group.room.name,
                free_seats: group.group.room.capacity - group.group._count.groupStudents

            }

        })

        return {
            success: true,
            data: formatGroup
        }
    }
}

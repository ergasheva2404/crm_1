import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createStudentDto } from './dto/create-student-dto';
import argon from "argon2"
import { Roles, Status } from '../../generated/prisma/enums';

@Injectable()
export class StudentsService {
    constructor(private prisma: PrismaService) { }

   async getStudentsByGroupId(groupId: number, user: { branch_id: number }) {
        const students = await this.prisma.groupStudent.findMany({
            where: {
                group_id: groupId,
                branch_id: user.branch_id,
                status: Status.active,
            },
            select: {
                user: {
                    select: {
                        id: true,
                        fullname: true,
                        status: true,
                        role: true,
                    },
                },
            },
        });

        const activeStudents = students
            .map((row) => row.user)
            .filter(
                (student) =>
                    student &&
                    student.status === Status.active &&
                    student.role === Roles.student,
            )
            .map(({ id, fullname }) => ({ id, fullname }));

        return {
            success: true,
            data: activeStudents,
        };
    }

    async getAllStudents(user: { branch_id: number }) {
        const students = await this.prisma.user.findMany({
            where: {
                role: Roles.student,
                branch_id: user.branch_id,
                status: Status.active,
            },
            orderBy: { id: 'desc' },
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                birth_date: true,
                gender: true,
                role: true,
                status: true,
                branch_id: true,
                photo: true,
                created_at: true,
                groupStudents: {
                    select: {
                        group: {
                            select: {
                                id: true,
                                name: true,
                            }
                        }
                    }
                }
            }
        })

        return {
            success: true,
            data: students,
        };
    }

    async getOneById(id: number, user: { branch_id: number }) {
        const student = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.student,
                branch_id: user.branch_id,
                status: Status.active,
            },
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                birth_date: true,
                gender: true,
                role: true,
                status: true,
                branch_id: true,
                photo: true,
                created_at: true,
                groupStudents: {
                    select: {
                        group: {
                            select: {
                                id: true,
                                name: true,
                            }
                        }
                    }
                }
            }
        })

        if (!student) {
            throw new NotFoundException('Student not found');
        }

        return {
            success: true,
            data: student,
        };
    }

    async CreateStudent(payload: createStudentDto, user: { branch_id: number }, filename?: string) {

        const existPhone = await this.prisma.user.findFirst({
            where: { phone: payload.phone }
        })
        if (existPhone) {
            throw new ConflictException("User already exists with this phone")
        }

        if (payload.email) {
            const existEmail = await this.prisma.user.findFirst({
                where: { email: payload.email }
            })
            if (existEmail) {
                throw new ConflictException("User already exists with this email")
            }
        }

        /* "..." array ga aylantirish uchun ekan, chunki Set takrorlanuvchilarni olib tashlab object qaytaradi, map/length ishlatish uchun array kerak edi*/
        const groupIds = [...new Set(payload.groupIds ?? [])]

        if (groupIds.length) {
            const groups = await this.prisma.group.findMany({
                where: {
                    id: { in: groupIds },
                    status: Status.active,
                    branch_id: user.branch_id
                },
                select: {
                    id: true,
                    name: true,
                    room: { select: { capacity: true } },
                    _count: { select: { groupStudents: true } }
                }
            })

            if (groups.length !== groupIds.length) {
                throw new NotFoundException("Group not found")
            }

            const fullGroup = groups.find(group => group.room.capacity - group._count.groupStudents <= 0)
            if (fullGroup) {
                throw new BadRequestException(`No free seats in group: ${fullGroup.name}`)
            }
        }
        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                role: payload.role,
                branch_id: user.branch_id,
                photo: filename ?? null,
                groupStudents: {
                    create: payload.groupIds?.map(groupId => ({
                        group_id: groupId,
                        branch_id: user.branch_id
                    }))
                }
            }
        })

        return {
            success: true,
            message: "Student created successfully!"
        }
    }

    async updateStudent(
        id: number,
        payload: Partial<createStudentDto>,
        user: { branch_id: number },
        filename?: string,
    ) {
        const existing = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.student,
                branch_id: user.branch_id,
                status: Status.active,
            }
        })

        if (!existing) {
            throw new NotFoundException('Student not found');
        }

        if (payload.phone) {
            const existPhone = await this.prisma.user.findFirst({
                where: { phone: payload.phone, id: { not: id } }
            })
            if (existPhone) {
                throw new ConflictException('User already exists with this phone')
            }
        }

        if (payload.email) {
            const existEmail = await this.prisma.user.findFirst({
                where: { email: payload.email, id: { not: id } }
            })
            if (existEmail) {
                throw new ConflictException('User already exists with this email');
            }
        }


        const groupIds = [
            ...new Set(
                (Array.isArray(payload.groupIds) ? payload.groupIds : payload.groupIds ? [payload.groupIds] : [])
                    .map((id) => Number(id))
                    .filter((id) => Number.isInteger(id) && id > 0),
            ),
        ];


        if (groupIds.length) {
            const groups = await this.prisma.group.findMany({
                where: {
                    id: { in: groupIds },
                    status: Status.active,
                    branch_id: user.branch_id,
                },
                select: {
                    id: true,
                    name: true,
                    room: { select: { capacity: true } },
                    _count: { select: { groupStudents: true } },
                },
            });

            if (groups.length !== groupIds.length) {
                throw new NotFoundException('Group not found');
            }

            for (const group of groups) {
                const alreadyInGroup = await this.prisma.groupStudent.findFirst({
                    where: { group_id: group.id, student_id: id },
                });
                if (alreadyInGroup) {
                    throw new BadRequestException(`Student is already in group: ${group.name}`);
                }

                if (group.room.capacity - group._count.groupStudents <= 0) {
                    throw new BadRequestException(`No free seats in group: ${group.name}`);
                }
            }
        }

        const data: any = {};
        if (payload.fullname !== undefined) data.fullname = payload.fullname;
        if (payload.phone !== undefined) data.phone = payload.phone;
        if (payload.email !== undefined) data.email = payload.email;
        if (payload.birth_date !== undefined) data.birth_date = new Date(payload.birth_date);
        if (payload.gender !== undefined) data.gender = payload.gender;
        if (payload.password) data.password = await argon.hash(payload.password);
        if (payload.role !== undefined) data.role = payload.role;
        if (filename) data.photo = filename;

        if (groupIds.length) {
            data.groupStudents = {
                create: groupIds.map((groupId) => ({
                    group_id: groupId,
                    branch_id: user.branch_id,
                })),
            };
        }

        await this.prisma.user.update({
            where: { id },
            data,
        })

        return {
            success: true,
            message: 'Student updated successfully!'
        }
    }

    async deleteStudent(id: number, user: { branch_id: number }) {
        const existing = await this.prisma.user.findFirst({
            where: {
                id,
                role: Roles.student,
                branch_id: user.branch_id,
                status: Status.active,
            }
        })

        if (!existing) {
            throw new NotFoundException('Student not found')
        }

        await this.prisma.user.update({
            where: { id },
            data: {
                status: Status.inactive
            }
        })

        return {
            success: true,
            message: 'Student deleted successfully!'
        }
    }
}

import { BadGatewayException, BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createGroupDto } from './dto/create-group-dto';
import { Roles, Status } from '../../generated/prisma/enums';

@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService) { }

    async getAllGroups(user: { branch_id: number; center_id: number; role: Roles }) {
        const groups = await this.prisma.group.findMany({
            where: {
                status: Status.active,
                branch_id: user.role === Roles.admin ? user.branch_id : undefined,
                branch: user.role === Roles.creator ? { center_id: user.center_id } : undefined,
            }, select: {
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
                groupStudents: {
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
                },
                _count: {
                    select: {
                        groupStudents: true,

                    }
                }

            }

        })

        let formatGroup = groups.map(group => {

            const [hours, minutes] = group.start_time.split(":").map(Number)

            const startDate = new Date()
            startDate.setHours(hours, minutes, 0, 0)

            startDate.setMinutes(startDate.getMinutes() + group.course.duration_hours)

            const end_time = startDate.toTimeString().slice(0, 5)

            const students = group.groupStudents
                .map(gs => gs.user)
                .filter(student => student && student.status === Status.active && student.role === Roles.student)
                .map(({ id, fullname }) => ({ id, fullname }))

            return {
                id: group.id,
                group_name: group.name,
                start_time: group.start_time,
                end_time: end_time,
                branch_name: group.branch.name,
                course_name: group.course.name,
                start_date: group.start_date,
                week_days: group.week_days,
                teachers: group.groupTeachers.map(gt => gt.user.fullname),
                students,
                room_name: group.room.name,
                free_seats: group.room.capacity - group._count.groupStudents

            }

        })

        return {
            success: true,
            data: formatGroup
        }
    }

    async createGroup(payload: createGroupDto, user) {

        const existCourse = await this.prisma.courses.findFirst({
            where: {
                id: payload.course_id,
                branch_id: user.branch_id
            }
        })

        if (!existCourse) {
            throw new NotFoundException("Course with this id not found in this branch")
        }


        const existRoom = await this.prisma.room.findFirst({
            where: {
                id: payload.room_id,
                branch_id: user.branch_id
            }
        })

        if (!existRoom) {
            throw new NotFoundException("Room not found in this branch")
        }

        const existGroup = await this.prisma.group.findFirst({
            where: {
                name: payload.name,
            },
        });

        if (existGroup) {
            throw new ConflictException('Group with this name already exists!');
        }

        if (payload.teachersIds) {
            let teachers = await this.prisma.user.findMany({
                where: {
                    role: Roles.teacher,
                    branch_id: user.branch_id
                }, select: {
                    id: true
                }
            })

            let ids = teachers.map(teacher => teacher.id)

            payload.teachersIds.forEach(id => {
                if (!ids.includes(id)) {
                    throw new BadRequestException(`Teacher with ${id} id does not belong to this branch!`)
                }
            })
        }

        if (payload.StudentsIds) {
            let students = await this.prisma.user.findMany({
                where: {
                    role: Roles.student,
                    branch_id: user.branch_id
                }, select: {
                    id: true
                }
            })

            let ids = students.map(teacher => teacher.id)

            payload.StudentsIds.forEach(id => {
                if (!ids.includes(id)) {
                    throw new BadRequestException(`Student with ${id} id does not belong to this branch!`)
                }
            })
        }

        let existsGroup = await this.prisma.group.findMany({
            where: {
                room_id: payload.room_id,
                week_days: {
                    hasSome: payload.week_days
                }
            }
        })

        function getMinutes(time: string) {
            let [hours, minutes] = time.split(":")
            return +hours * 60 + +minutes
        }

        let NewStartTime = getMinutes(payload.start_time)
        let newEndTime = NewStartTime + existCourse.duration_hours

        console.log(NewStartTime, newEndTime, "new group")

        let EmptyRooms = await Promise.all(
            existsGroup.map(async group => {
                let existCourse = await this.prisma.courses.findFirst({
                    where: {
                        id: group.course_id
                    }
                })

                if (!existCourse) {
                    throw new NotFoundException("Course with this id not found in this branch")
                }

                let startTime = getMinutes(group.start_time)
                let endTime = startTime + existCourse?.duration_hours

                /* P.S. bo'sh joy bo'lsa true, bo'lmasa false qaytaradi bu */
                return (NewStartTime >= endTime || newEndTime <= startTime)
            })
        )

        if (EmptyRooms.includes(false)) {
            throw new BadRequestException("Room is busy at this time")
        }

        await this.prisma.group.create({
            data: {
                name: payload.name,
                week_days: payload.week_days,
                start_time: payload.start_time,
                start_date: new Date(payload.start_date),
                status: Status.active,
                course: {
                    connect: { id: payload.course_id },
                },
                room: {
                    connect: { id: payload.room_id },
                },
                branch: {
                    connect: { id: user.branch_id },
                },
                groupTeachers: {
                    create: payload.teachersIds ? payload.teachersIds.map(teacherId => ({
                        teacher_id: teacherId,
                        branch_id: user.branch_id
                    })) : null
                },
                groupStudents: {
                    create: payload.StudentsIds?.map(studentId => ({
                        student_id: studentId,
                        branch_id: user.branch_id
                    }))
                }
            }
        })

        return {
            success: true,
            message: "Group successfully created!"
        }
    }



}

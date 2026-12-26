import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../../core/database/prisma.service";
import { GroupTeacherDto } from "../dto/create.group-teacher.dto";
import { Status } from "../../../generated/prisma/enums";


@Injectable()
export class GroupTeacherService {
    constructor(private prisma: PrismaService) { }

    async createGroupTeacher(payload: GroupTeacherDto, user: { branch_id: number }) {

        let ExistTeacher = await this.prisma.user.findFirst({
            where: {
                id: payload.teacher_id,
                status: Status.active,
                branch_id: user.branch_id
            }
        })

        if (!ExistTeacher) {
            throw new NotFoundException("Teacher not found")
        }

        let ExistGroup = await this.prisma.group.findFirst({
            where: {
                id: payload.group_id,
                status: Status.active,
                branch_id: user.branch_id
            }
        })

        if (!ExistGroup) {
            throw new NotFoundException("Group not found")
        }


        await this.prisma.groupTeacher.create({
            data: {
                ...payload,
                branch_id: user.branch_id
            }
        })

        return {
            success: true,
            message: "Teacher added to this group!"
        }
    }
    async deleteGroupTeacher(id: number, user: { branch_id: number }) {

        let ExistGroupTeacher = await this.prisma.groupTeacher.findFirst({
            where: {
                id,
                branch_id: user.branch_id
            }
        })

        if (!ExistGroupTeacher) {
            throw new NotFoundException("Teacher not found in this group")
        }

        await this.prisma.groupTeacher.delete({
            where: { id }
        })

        return {
            success: true,
            message: "Teacher removed from this group!"
        }
    }
}
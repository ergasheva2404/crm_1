import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { createGroupDto } from './dto/create-group-dto';
import { Status } from '../../generated/prisma/enums';

@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService) { }

    async createGroup(payload: createGroupDto, user) {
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
            }
        })

        return{
            success: true,
            message: "Group successfully created!"
        }
    }
}

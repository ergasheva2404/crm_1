import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { Roles, Status } from '../../generated/prisma/enums';

@Injectable()
export class CoursesService {
    constructor(private prisma: PrismaService) { }

    private async chechBranch(user: { branch_id: number; center_id: number; role: Roles }, branch_id: number) {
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

    async getCourseByBranchId(branch_id: number, user: { branch_id: number; center_id: number; role: Roles }) {

        await this.chechBranch(user, branch_id)
        let courses = await this.prisma.courses.findMany({
            where: {
                branch_id: branch_id,
                status: Status.active
            }
        })

        return {
            success: true,
            data: courses
        }
    }

    async CreateCourse(payload: CreateCourseDto, user: { branch_id: number, center_id: number, role: Roles }) {

        await this.chechBranch(user, payload.branch_id)

        let existCourse = await this.prisma.courses.findFirst({
            where:{
                name: payload.name,
                branch_id : payload.branch_id
            }
        })

        if(existCourse){
            throw new ConflictException("Course already exists on this course with this name!")
        }
        await this.prisma.courses.create({
            data: {
                name: payload.name,
                branch_id: payload.branch_id,
                duration_hours: payload.duration_hours,
                duration_month: payload.duration_month,
                price: payload.price,
                description: payload.description
            }
        })

        return {
            success: true,
            message: "Course successfully created!"
        }
    }
}

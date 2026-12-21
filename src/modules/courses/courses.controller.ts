import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { Roles } from '../../generated/prisma/enums';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import type { Request } from 'express';

interface AuthRequest extends Request {
    user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    };
}
@ApiBearerAuth()
@Controller('courses')
export class CoursesController {
    constructor(private readonly courseService: CoursesService) { }



    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getCourseByBranchId(
    @Param("branchId", ParseIntPipe) id: number,
    @Req() req: AuthRequest) {
        return this.courseService.getCourseByBranchId(id, req.user)
    }



    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createCourse(
        @Req() req: AuthRequest,
        @Body() payload: CreateCourseDto
    ) {
        return this.courseService.CreateCourse(payload, req.user)
    }
}

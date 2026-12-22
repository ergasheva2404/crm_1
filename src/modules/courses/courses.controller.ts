import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { Roles } from '../../generated/prisma/enums';
import { ApiBearerAuth, ApiOperation, OmitType } from '@nestjs/swagger';
import type { Request } from 'express';
import { PartialType } from '@nestjs/swagger';

export class UpdateCourseDto extends PartialType( OmitType(CreateCourseDto, ['branch_id'] as const)) {}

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
        summary: `${Roles.admin}, ${Roles.creator} — barcha faol kurslarni olih`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    getAllCourses(@Req() req: AuthRequest) {
        return this.courseService.getAllCourses(req.user);
    }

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

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Patch(':id')
    updateCourse(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateCourseDto,
        @Req() req: AuthRequest,
    ) {
                return this.courseService.updateCourse(id, payload, req.user);
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Delete(':id')
    deleteCourse(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: AuthRequest,
    ) {
        return this.courseService.deleteCourse(id, req.user);
    }


}

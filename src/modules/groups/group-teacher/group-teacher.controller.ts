import { Body, Controller, Delete, Param, ParseIntPipe, PayloadTooLargeException, Post, Req, UseGuards } from "@nestjs/common";
import { GroupTeacherService } from "./group-teacher.service";
import { GroupTeacherDto } from "../dto/create.group-teacher.dto";
import { AuthGuard } from "../../../common/guards/auth-guards";
import { RoleGuard } from "../../../common/guards/role-guards";
import { Roles } from "../../../generated/prisma/enums";
import { RolesGuard } from "../../../common/decorators/roles";
import { ApiBearerAuth, ApiOperation } from "@nestjs/swagger";

@ApiBearerAuth()
@Controller("group_teacher")
export class GroupTeacherController {
    constructor(private readonly groupTeacherService: GroupTeacherService) { }

    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @Post()
    createGroupTeacher(
        @Body() payload: GroupTeacherDto,
        @Req() req: Request) {
        return this.groupTeacherService.createGroupTeacher(payload, req["user"])
    }

    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @Delete(":id")
    deleteGroupTeacher(
        @Param("id", ParseIntPipe) id: number,
        @Req() req: Request) {
        return this.groupTeacherService.deleteGroupTeacher(id, req["user"])
    }
}
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { createGroupDto } from './dto/create-group-dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { Roles } from '../../generated/prisma/enums';
import { RolesGuard } from '../../common/decorators/roles';

@ApiBearerAuth()
@Controller('groups')
export class GroupsController {
    constructor(private readonly groupsService : GroupsService){}

    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @Get('all')
    getAllGroups(@Req() req: any) {
        return this.groupsService.getAllGroups(req.user);
    }
    
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @Post()
    createGroup(
        @Body() payload : createGroupDto,
        @Req() req: Request){
             return this.groupsService.createGroup(payload, req["user"])
        }
    
}

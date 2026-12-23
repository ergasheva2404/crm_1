import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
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
    constructor(private readonly groupService : GroupsService){}

    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @Post()
    createGroup(
        @Body() payload : createGroupDto,
        @Req() req: Request){
             return this.groupService.createGroup(payload, req["user"])
        }
    
}

import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { RolesGuard } from '../../common/decorators/roles';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';

@ApiBearerAuth()
@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorService: CreatorsService) { }


    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get("all")
    getCreators() {
        return this.creatorService.getAllCreators()
    }


    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get(':id')
    getOneCreator(@Param('id', ParseIntPipe) id: number) {
        return this.creatorService.getOneCreator(id);
    }


    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCreator(@Body() payload: CreateCreatorDto) {
        return this.creatorService.createCreator(payload)
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @ApiBody({ type: CreateCreatorDto })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Patch(':id')
    updateCreator(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: Partial<CreateCreatorDto>,
    ) {
        return this.creatorService.updateCreator(id, payload);
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Delete(':id')
    deleteCreator(@Param('id', ParseIntPipe) id: number) {
        return this.creatorService.deleteCreator(id);
    }
}

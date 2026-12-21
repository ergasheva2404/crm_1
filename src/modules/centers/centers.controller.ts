import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create.center.dto';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { Roles } from '../../generated/prisma/enums';

@ApiBearerAuth()
@Controller('centers')
export class CentersController {
    constructor(private readonly centerService: CentersService) { }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get("all")
    getAllCenters() {
        return this.centerService.getAllCenters()
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get(':id')
    getOneCenter(@Param('id', ParseIntPipe) id: number) {
        return this.centerService.getOneCenter(id);
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() payload: CreateCenterDto) {
        return this.centerService.createCenter(payload)
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @ApiBody({ type: CreateCenterDto })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Patch(':id')
    updateCenter(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: Partial<CreateCenterDto>,
    ) {
        return this.centerService.updateCenter(id, payload);
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Delete(':id')
    deleteCenter(@Param('id', ParseIntPipe) id: number) {
        return this.centerService.deleteCenter(id);
    }
}

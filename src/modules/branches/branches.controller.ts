import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { createBranchDto } from './dto/create-branch-dto';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import type { Request } from 'express';

interface AuthRequest extends Request {
    user: {
        center_id: number;
    };
}

@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
    constructor(private readonly branchesService: BranchesService) { }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get('my')
    getMyBranches(@Req() req: AuthRequest) {
        return this.branchesService.getMyBranches(req.user);
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get(':id')
    getOneBranch(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        return this.branchesService.getOneBranch(id, req.user);
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Post()
    createBranch(
        @Req() req: AuthRequest,
        @Body() payload: createBranchDto) {

        return this.branchesService.createBranch(payload, req.user)
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`,
    })
    @ApiBody({ type: createBranchDto })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Patch(':id')
    updateBranch(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: any,
        @Body() payload: Partial<createBranchDto>,
    ) {
        return this.branchesService.updateBranch(id, payload, req.user);
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    deleteBranch(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        return this.branchesService.deleteBranch(id, req.user);
    }
}

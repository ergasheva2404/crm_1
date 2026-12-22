import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { createRoomDto } from './dto/create-room-dto';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { Roles } from '../../generated/prisma/enums';
import { ApiBearerAuth, ApiOperation, OmitType, PartialType } from '@nestjs/swagger';


export class UpdateRoomDto extends PartialType( OmitType(createRoomDto, ['branch_id'] as const)) {}

interface AuthRequest extends Request {
    room: {
        name: string,
        capacity: number
    }
}

@ApiBearerAuth()
@Controller('rooms')
export class RoomsController {
    constructor(private readonly roomService: RoomsService) { }


    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    getAllRooms(@Req() req: Request) {
        return this.roomService.getAllRooms(req['user']);
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getRoomsByBranchId(
        @Req() req: Request,
        @Param("branchId", ParseIntPipe) id: number) {
        return this.roomService.getRoomsByBranchId(id, req["user"])
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createRoom(
        @Body() payload: createRoomDto,
        @Req() req: Request
    ) {
        return this.roomService.createRoom(payload, req["user"])
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Patch(':id')
    updateRoom(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateRoomDto,
        @Req() req: AuthRequest
    ) {
        return this.roomService.updateRoom(id, payload, req['user']);
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Delete(':id')
    deleteRoom(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request
    ) {
        return this.roomService.deleteRoom(id, req['user']);
    }
}

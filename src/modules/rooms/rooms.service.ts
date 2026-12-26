import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Roles } from '../../generated/prisma/enums';
import { createRoomDto } from './dto/create-room-dto';
import { UpdateRoomDto } from './rooms.controller';

@Injectable()
export class RoomsService {
    constructor(private prisma: PrismaService) { }

    private async checkBranch(user: { branch_id: number; center_id: number; role: Roles }, branch_id: number) {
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

    async getAllRooms(user: { branch_id: number; center_id: number; role: Roles }) {
        let rooms;

        if (user.role === Roles.creator) {
            rooms = await this.prisma.room.findMany({
                where: {
                    status: 'active',
                    branch: {
                        center_id: user.center_id,

                    }

                },
                select: {
                    id: true,
                    capacity: true,
                    name: true,
                },
            })
        } else {
            rooms = await this.prisma.room.findMany({
                where: {
                    branch_id: user.branch_id,
                    status: 'active',
                },
            });
        }

        return {
            success: true,
            data: rooms,
        };
    }

    async getRoomsByBranchId(branch_id: number, user) {
        await this.checkBranch(user, branch_id)
        let rooms = await this.prisma.room.findMany({
            where: {
                branch_id: branch_id,
                status: "active"
            }, select: {
                id: true,
                name: true,
                capacity: true
            }
        })

        return {
            success: true,
            data: rooms
        }
    }

    async createRoom(payload: createRoomDto, user) {

        let existBranch = await this.prisma.branches.findFirst({
            where: {
                id: payload.branch_id
            }
        })
        if (!existBranch) {
            throw new NotFoundException("Branch not found with this branchId")
        }

        await this.checkBranch(user, payload.branch_id)

        let existRoom = await this.prisma.room.findFirst({
            where: {
                name: payload.name,
                branch_id: payload.branch_id
            }
        })

        if (existRoom) {
            throw new ConflictException("Room already exist on this branch with this name!")
        }
        
        if (payload.capacity <= 0) {
            
            throw new BadRequestException("Room capacity must be greater than 0");
        }

        await this.prisma.room.create({
            data: {
                name: payload.name,
                capacity: payload.capacity,
                branch_id: payload.branch_id
            }
        })

        return {
            success: true,
            message: "Room successfully created!"
        }
    }
    async updateRoom(
        id: number,
        payload: UpdateRoomDto,
        user: { branch_id: number; center_id: number; role: Roles }
    ) {
        const room = await this.prisma.room.findFirst({
            where: { id, status: 'active' }
        });

        if (!room) {
            throw new NotFoundException("Room not found with this id!");
        }

        await this.checkBranch(user, room.branch_id);

        if (payload.name && payload.name !== room.name) {
            const existRoom = await this.prisma.room.findFirst({
                where: {
                    name: payload.name,
                    branch_id: room.branch_id,
                    status: 'active'
                }
            });
            if (existRoom) {
                throw new ConflictException("Room already exists in this branch with this name!");
            }
        }

        const updated = await this.prisma.room.update({
            where: { id },
            data: payload
        });

        return {
            success: true,
            message: "Room successfully updated!",
            data: updated
        };
    }
    async deleteRoom(
        id: number,
        user: { branch_id: number; center_id: number; role: Roles }
    ) {
        const room = await this.prisma.room.findFirst({
            where: { id, status: 'active' }
        });

        if (!room) {
            throw new NotFoundException("Room not found with this id!");
        }

        await this.checkBranch(user, room.branch_id);

        /* const activeGroupsCount = await this.prisma.groups.count({
            where: {
                room_id: id,
                status: 'active'
            }
        });

        if (activeGroupsCount > 0) {
            throw new ConflictException(
                `Cannot delete this room because it has ${activeGroupsCount} active group(s)!`
            );
        } */

        await this.prisma.room.update({
            where: { id },
            data: { status: 'inactive' }
        });

        return {
            success: true,
            message: "Room successfully deleted!"
        };
    }



}

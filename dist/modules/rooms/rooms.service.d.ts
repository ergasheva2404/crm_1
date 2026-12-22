import { PrismaService } from '../../core/database/prisma.service';
import { Roles } from '../../generated/prisma/enums';
import { createRoomDto } from './dto/create-room-dto';
import { UpdateRoomDto } from './rooms.controller';
export declare class RoomsService {
    private prisma;
    constructor(prisma: PrismaService);
    private chechBranch;
    getAllRooms(user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        data: any;
    }>;
    getRoomsByBranchId(branch_id: number, user: any): Promise<{
        success: boolean;
        data: {
            id: number;
            name: string;
            capacity: number;
        }[];
    }>;
    createRoom(payload: createRoomDto, user: any): Promise<{
        success: boolean;
        message: string;
    }>;
    updateRoom(id: number, payload: UpdateRoomDto, user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        message: string;
        data: {
            id: number;
            name: string;
            branch_id: number;
            capacity: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        };
    }>;
    deleteRoom(id: number, user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
}

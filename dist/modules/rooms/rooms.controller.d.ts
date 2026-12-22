import { RoomsService } from './rooms.service';
import { createRoomDto } from './dto/create-room-dto';
declare const UpdateRoomDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Partial<Omit<createRoomDto, "branch_id">>>;
export declare class UpdateRoomDto extends UpdateRoomDto_base {
}
interface AuthRequest extends Request {
    room: {
        name: string;
        capacity: number;
    };
}
export declare class RoomsController {
    private readonly roomService;
    constructor(roomService: RoomsService);
    getAllRooms(req: Request): Promise<{
        success: boolean;
        data: any;
    }>;
    getRoomsByBranchId(req: Request, id: number): Promise<{
        success: boolean;
        data: {
            id: number;
            name: string;
            capacity: number;
        }[];
    }>;
    createRoom(payload: createRoomDto, req: Request): Promise<{
        success: boolean;
        message: string;
    }>;
    updateRoom(id: number, payload: UpdateRoomDto, req: AuthRequest): Promise<{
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
    deleteRoom(id: number, req: Request): Promise<{
        success: boolean;
        message: string;
    }>;
}
export {};

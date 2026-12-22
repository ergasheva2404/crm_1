import { PrismaService } from '../../core/database/prisma.service';
import { createBranchDto } from './dto/create-branch-dto';
export declare class BranchesService {
    private prisma;
    constructor(prisma: PrismaService);
    createBranch(payload: createBranchDto, user: {
        center_id: number;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    getMyBranches(user: {
        center_id: number;
    }): Promise<{
        success: boolean;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
            phone: string;
            center_id: number;
            address: string;
        }[];
    }>;
    getOneBranch(id: number, user: {
        center_id: number;
    }): Promise<{
        success: boolean;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
            phone: string;
            center_id: number;
            address: string;
        };
    }>;
    updateBranch(id: number, payload: Partial<createBranchDto>, user: {
        center_id: number;
    }): Promise<{
        success: boolean;
        message: string;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
            phone: string;
            center_id: number;
            address: string;
        };
    }>;
    deleteBranch(id: number, user: {
        center_id: number;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
}

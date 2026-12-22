import { BranchesService } from './branches.service';
import { createBranchDto } from './dto/create-branch-dto';
import type { Request } from 'express';
interface AuthRequest extends Request {
    user: {
        center_id: number;
    };
}
export declare class BranchesController {
    private readonly branchesService;
    constructor(branchesService: BranchesService);
    getMyBranches(req: AuthRequest): Promise<{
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
    getOneBranch(id: number, req: any): Promise<{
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
    createBranch(req: AuthRequest, payload: createBranchDto): Promise<{
        success: boolean;
        message: string;
    }>;
    updateBranch(id: number, req: any, payload: Partial<createBranchDto>): Promise<{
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
    deleteBranch(id: number, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
export {};

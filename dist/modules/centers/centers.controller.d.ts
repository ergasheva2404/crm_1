import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create.center.dto';
export declare class CentersController {
    private readonly centerService;
    constructor(centerService: CentersService);
    getAllCenters(): Promise<{
        success: boolean;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        }[];
    }>;
    getOneCenter(id: number): Promise<{
        success: boolean;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        };
    }>;
    createCenter(payload: CreateCenterDto): Promise<{
        success: boolean;
        message: string;
    }>;
    updateCenter(id: number, payload: Partial<CreateCenterDto>): Promise<{
        success: boolean;
        message: string;
        data: {
            name: string;
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        };
    }>;
    deleteCenter(id: number): Promise<{
        success: boolean;
        message: string;
    }>;
}

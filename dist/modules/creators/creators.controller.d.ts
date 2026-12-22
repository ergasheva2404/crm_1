import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
export declare class CreatorsController {
    private readonly creatorService;
    constructor(creatorService: CreatorsService);
    getCreators(): Promise<{
        success: boolean;
        data: {
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            fullname: string;
            phone: string;
            email: string;
        }[];
    }>;
    getOneCreator(id: number): Promise<{
        success: boolean;
        data: {
            id: number;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
            fullname: string;
            phone: string;
            email: string;
            center_id: number;
        };
    }>;
    createCreator(payload: CreateCreatorDto): Promise<{
        success: boolean;
        message: string;
    }>;
    updateCreator(id: number, payload: Partial<CreateCreatorDto>): Promise<{
        success: boolean;
        message: string;
        data: {
            id: number;
            status: import("../../generated/prisma/enums").Status;
            updated_at: Date;
            fullname: string;
            phone: string;
            email: string;
            center_id: number;
        };
    }>;
    deleteCreator(id: number): Promise<{
        success: boolean;
        message: string;
    }>;
}

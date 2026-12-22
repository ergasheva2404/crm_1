import { PrismaService } from '../../core/database/prisma.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { Roles, Status } from '../../generated/prisma/enums';
export declare class CoursesService {
    private prisma;
    constructor(prisma: PrismaService);
    private chechBranch;
    getAllCourses(user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        data: any;
    }>;
    getCourseByBranchId(branch_id: number, user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        data: {
            id: number;
            name: string;
            branch_id: number;
            duration_hours: number;
            duration_month: number;
            price: import("@prisma/client/runtime/client").Decimal;
            description: string | null;
            status: Status;
            created_at: Date;
            updated_at: Date;
        }[];
    }>;
    CreateCourse(payload: CreateCourseDto, user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    updateCourse(id: number, payload: Partial<CreateCourseDto>, user: {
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
            duration_hours: number;
            duration_month: number;
            price: import("@prisma/client/runtime/client").Decimal;
            description: string | null;
            status: Status;
            created_at: Date;
            updated_at: Date;
        };
    }>;
    deleteCourse(id: number, user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
}

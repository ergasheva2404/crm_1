import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { Roles } from '../../generated/prisma/enums';
import type { Request } from 'express';
declare const UpdateCourseDto_base: import("@nestjs/common", { with: { "resolution-mode": "import" } }).Type<Partial<Omit<CreateCourseDto, "branch_id">>>;
export declare class UpdateCourseDto extends UpdateCourseDto_base {
}
interface AuthRequest extends Request {
    user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    };
}
export declare class CoursesController {
    private readonly courseService;
    constructor(courseService: CoursesService);
    getAllCourses(req: AuthRequest): Promise<{
        success: boolean;
        data: any;
    }>;
    getCourseByBranchId(id: number, req: AuthRequest): Promise<{
        success: boolean;
        data: {
            id: number;
            name: string;
            branch_id: number;
            duration_hours: number;
            duration_month: number;
            price: import("@prisma/client/runtime/client").Decimal;
            description: string | null;
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        }[];
    }>;
    createCourse(req: AuthRequest, payload: CreateCourseDto): Promise<{
        success: boolean;
        message: string;
    }>;
    updateCourse(id: number, payload: UpdateCourseDto, req: AuthRequest): Promise<{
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
            status: import("../../generated/prisma/enums").Status;
            created_at: Date;
            updated_at: Date;
        };
    }>;
    deleteCourse(id: number, req: AuthRequest): Promise<{
        success: boolean;
        message: string;
    }>;
}
export {};

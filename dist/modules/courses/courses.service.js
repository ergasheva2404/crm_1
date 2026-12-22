"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../core/database/prisma.service");
const enums_1 = require("../../generated/prisma/enums");
let CoursesService = class CoursesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async chechBranch(user, branch_id) {
        let existBranch = await this.prisma.branches.findFirst({
            where: {
                id: branch_id
            }
        });
        if (!existBranch) {
            throw new common_1.NotFoundException("Branch not found with this id!");
        }
        if (user.role == enums_1.Roles.admin && user.branch_id != branch_id) {
            throw new common_1.ForbiddenException("You haven't enough permissions");
        }
        if (user.role == "creator") {
            let existBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: user.center_id
                },
                select: {
                    id: true
                }
            });
            let BranchId = existBranches.map(branch => branch.id);
            if (!BranchId.includes(branch_id)) {
                throw new common_1.ForbiddenException("You haven't enough permissions");
            }
        }
    }
    async getAllCourses(user) {
        let courses;
        if (user.role === enums_1.Roles.creator) {
            courses = await this.prisma.courses.findMany({
                where: {
                    status: enums_1.Status.active,
                    branch: {
                        center_id: user.center_id,
                    }
                },
                select: {
                    id: true,
                    name: true,
                },
            });
        }
        else {
            courses = await this.prisma.courses.findMany({
                where: {
                    branch_id: user.branch_id,
                    status: enums_1.Status.active,
                },
            });
        }
        return {
            success: true,
            data: courses,
        };
    }
    async getCourseByBranchId(branch_id, user) {
        await this.chechBranch(user, branch_id);
        let courses = await this.prisma.courses.findMany({
            where: {
                branch_id: branch_id,
                status: enums_1.Status.active
            }
        });
        return {
            success: true,
            data: courses
        };
    }
    async CreateCourse(payload, user) {
        await this.chechBranch(user, payload.branch_id);
        let existCourse = await this.prisma.courses.findFirst({
            where: {
                name: payload.name,
                branch_id: payload.branch_id
            }
        });
        if (existCourse) {
            throw new common_1.ConflictException("Course already exists on this course with this name!");
        }
        await this.prisma.courses.create({
            data: {
                name: payload.name,
                branch_id: payload.branch_id,
                duration_hours: payload.duration_hours,
                duration_month: payload.duration_month,
                price: payload.price,
                description: payload.description
            }
        });
        return {
            success: true,
            message: "Course successfully created!"
        };
    }
    async updateCourse(id, payload, user) {
        const course = await this.prisma.courses.findFirst({
            where: { id, status: enums_1.Status.active }
        });
        if (!course) {
            throw new common_1.NotFoundException("Course not found with this id!");
        }
        await this.chechBranch(user, course.branch_id);
        if (payload.name && payload.name !== course.name) {
            const existCourse = await this.prisma.courses.findFirst({
                where: {
                    name: payload.name,
                    branch_id: course.branch_id,
                    status: enums_1.Status.active
                }
            });
            if (existCourse) {
                throw new common_1.ConflictException("Course already exists in this branch with this name!");
            }
        }
        const updated = await this.prisma.courses.update({
            where: { id },
            data: payload
        });
        return {
            success: true,
            message: "Course successfully updated!",
            data: updated
        };
    }
    async deleteCourse(id, user) {
        const course = await this.prisma.courses.findFirst({
            where: { id, status: enums_1.Status.active }
        });
        if (!course) {
            throw new common_1.NotFoundException("Course not found with this id!");
        }
        await this.chechBranch(user, course.branch_id);
        await this.prisma.courses.update({
            where: { id },
            data: { status: enums_1.Status.inactive }
        });
        return {
            success: true,
            message: "Course successfully deleted!"
        };
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CoursesService);
//# sourceMappingURL=courses.service.js.map
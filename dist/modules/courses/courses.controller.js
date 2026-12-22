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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoursesController = exports.UpdateCourseDto = void 0;
const common_1 = require("@nestjs/common");
const courses_service_1 = require("./courses.service");
const create_course_dto_1 = require("./dto/create-course-dto");
const auth_guards_1 = require("../../common/guards/auth-guards");
const role_guards_1 = require("../../common/guards/role-guards");
const roles_1 = require("../../common/decorators/roles");
const enums_1 = require("../../generated/prisma/enums");
const swagger_1 = require("@nestjs/swagger");
const swagger_2 = require("@nestjs/swagger");
class UpdateCourseDto extends (0, swagger_2.PartialType)((0, swagger_1.OmitType)(create_course_dto_1.CreateCourseDto, ['branch_id'])) {
}
exports.UpdateCourseDto = UpdateCourseDto;
let CoursesController = class CoursesController {
    courseService;
    constructor(courseService) {
        this.courseService = courseService;
    }
    getAllCourses(req) {
        return this.courseService.getAllCourses(req.user);
    }
    getCourseByBranchId(id, req) {
        return this.courseService.getCourseByBranchId(id, req.user);
    }
    createCourse(req, payload) {
        return this.courseService.CreateCourse(payload, req.user);
    }
    updateCourse(id, payload, req) {
        return this.courseService.updateCourse(id, payload, req.user);
    }
    deleteCourse(id, req) {
        return this.courseService.deleteCourse(id, req.user);
    }
};
exports.CoursesController = CoursesController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator} — barcha faol kurslarni olih`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CoursesController.prototype, "getAllCourses", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Get)(":branchId"),
    __param(0, (0, common_1.Param)("branchId", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], CoursesController.prototype, "getCourseByBranchId", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_course_dto_1.CreateCourseDto]),
    __metadata("design:returntype", void 0)
], CoursesController.prototype, "createCourse", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateCourseDto, Object]),
    __metadata("design:returntype", void 0)
], CoursesController.prototype, "updateCourse", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], CoursesController.prototype, "deleteCourse", null);
exports.CoursesController = CoursesController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('courses'),
    __metadata("design:paramtypes", [courses_service_1.CoursesService])
], CoursesController);
//# sourceMappingURL=courses.controller.js.map
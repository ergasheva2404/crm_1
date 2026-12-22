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
exports.BranchesController = void 0;
const common_1 = require("@nestjs/common");
const branches_service_1 = require("./branches.service");
const create_branch_dto_1 = require("./dto/create-branch-dto");
const swagger_1 = require("@nestjs/swagger");
const enums_1 = require("../../generated/prisma/enums");
const auth_guards_1 = require("../../common/guards/auth-guards");
const role_guards_1 = require("../../common/guards/role-guards");
const roles_1 = require("../../common/decorators/roles");
let BranchesController = class BranchesController {
    branchesService;
    constructor(branchesService) {
        this.branchesService = branchesService;
    }
    getMyBranches(req) {
        return this.branchesService.getMyBranches(req.user);
    }
    getOneBranch(id, req) {
        return this.branchesService.getOneBranch(id, req.user);
    }
    createBranch(req, payload) {
        return this.branchesService.createBranch(payload, req.user);
    }
    updateBranch(id, req, payload) {
        return this.branchesService.updateBranch(id, payload, req.user);
    }
    deleteBranch(id, req) {
        return this.branchesService.deleteBranch(id, req.user);
    }
};
exports.BranchesController = BranchesController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.creator}, ${enums_1.Roles.admin}`,
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.creator, enums_1.Roles.admin),
    (0, common_1.Get)('my'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "getMyBranches", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.creator}, ${enums_1.Roles.admin}`,
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.creator, enums_1.Roles.admin),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "getOneBranch", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.creator}, ${enums_1.Roles.admin}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.creator, enums_1.Roles.admin),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_branch_dto_1.createBranchDto]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "createBranch", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.creator}, ${enums_1.Roles.admin}`,
    }),
    (0, swagger_1.ApiBody)({ type: create_branch_dto_1.createBranchDto }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.creator, enums_1.Roles.admin),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "updateBranch", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.creator}, ${enums_1.Roles.admin}`,
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.creator, enums_1.Roles.admin),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "deleteBranch", null);
exports.BranchesController = BranchesController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('branches'),
    __metadata("design:paramtypes", [branches_service_1.BranchesService])
], BranchesController);
//# sourceMappingURL=branches.controller.js.map
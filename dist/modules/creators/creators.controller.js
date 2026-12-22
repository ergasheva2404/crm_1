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
exports.CreatorsController = void 0;
const common_1 = require("@nestjs/common");
const creators_service_1 = require("./creators.service");
const create_creator_dto_1 = require("./dto/create.creator.dto");
const swagger_1 = require("@nestjs/swagger");
const enums_1 = require("../../generated/prisma/enums");
const roles_1 = require("../../common/decorators/roles");
const auth_guards_1 = require("../../common/guards/auth-guards");
const role_guards_1 = require("../../common/guards/role-guards");
let CreatorsController = class CreatorsController {
    creatorService;
    constructor(creatorService) {
        this.creatorService = creatorService;
    }
    getCreators() {
        return this.creatorService.getAllCreators();
    }
    getOneCreator(id) {
        return this.creatorService.getOneCreator(id);
    }
    createCreator(payload) {
        return this.creatorService.createCreator(payload);
    }
    updateCreator(id, payload) {
        return this.creatorService.updateCreator(id, payload);
    }
    deleteCreator(id) {
        return this.creatorService.deleteCreator(id);
    }
};
exports.CreatorsController = CreatorsController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.superadmin}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.superadmin),
    (0, common_1.Get)("all"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CreatorsController.prototype, "getCreators", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.superadmin}`,
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.superadmin),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreatorsController.prototype, "getOneCreator", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.superadmin}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.superadmin),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_creator_dto_1.CreateCreatorDto]),
    __metadata("design:returntype", void 0)
], CreatorsController.prototype, "createCreator", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.superadmin}`,
    }),
    (0, swagger_1.ApiBody)({ type: create_creator_dto_1.CreateCreatorDto }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.superadmin),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], CreatorsController.prototype, "updateCreator", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.superadmin}`,
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.superadmin),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CreatorsController.prototype, "deleteCreator", null);
exports.CreatorsController = CreatorsController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('creators'),
    __metadata("design:paramtypes", [creators_service_1.CreatorsService])
], CreatorsController);
//# sourceMappingURL=creators.controller.js.map
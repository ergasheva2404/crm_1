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
exports.RoomsController = exports.UpdateRoomDto = void 0;
const common_1 = require("@nestjs/common");
const rooms_service_1 = require("./rooms.service");
const create_room_dto_1 = require("./dto/create-room-dto");
const auth_guards_1 = require("../../common/guards/auth-guards");
const role_guards_1 = require("../../common/guards/role-guards");
const roles_1 = require("../../common/decorators/roles");
const enums_1 = require("../../generated/prisma/enums");
const swagger_1 = require("@nestjs/swagger");
class UpdateRoomDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_room_dto_1.createRoomDto, ['branch_id'])) {
}
exports.UpdateRoomDto = UpdateRoomDto;
let RoomsController = class RoomsController {
    roomService;
    constructor(roomService) {
        this.roomService = roomService;
    }
    getAllRooms(req) {
        return this.roomService.getAllRooms(req['user']);
    }
    getRoomsByBranchId(req, id) {
        return this.roomService.getRoomsByBranchId(id, req["user"]);
    }
    createRoom(payload, req) {
        return this.roomService.createRoom(payload, req["user"]);
    }
    updateRoom(id, payload, req) {
        return this.roomService.updateRoom(id, payload, req['user']);
    }
    deleteRoom(id, req) {
        return this.roomService.deleteRoom(id, req['user']);
    }
};
exports.RoomsController = RoomsController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request]),
    __metadata("design:returntype", void 0)
], RoomsController.prototype, "getAllRooms", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Get)(":branchId"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("branchId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, Number]),
    __metadata("design:returntype", void 0)
], RoomsController.prototype, "getRoomsByBranchId", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: `${enums_1.Roles.admin}, ${enums_1.Roles.creator}`
    }),
    (0, common_1.UseGuards)(auth_guards_1.AuthGuard, role_guards_1.RoleGuard),
    (0, roles_1.RolesGuard)(enums_1.Roles.admin, enums_1.Roles.creator),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_room_dto_1.createRoomDto,
        Request]),
    __metadata("design:returntype", void 0)
], RoomsController.prototype, "createRoom", null);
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
    __metadata("design:paramtypes", [Number, UpdateRoomDto, Object]),
    __metadata("design:returntype", void 0)
], RoomsController.prototype, "updateRoom", null);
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
    __metadata("design:paramtypes", [Number, Request]),
    __metadata("design:returntype", void 0)
], RoomsController.prototype, "deleteRoom", null);
exports.RoomsController = RoomsController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('rooms'),
    __metadata("design:paramtypes", [rooms_service_1.RoomsService])
], RoomsController);
//# sourceMappingURL=rooms.controller.js.map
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
exports.RoomsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../core/database/prisma.service");
const enums_1 = require("../../generated/prisma/enums");
let RoomsService = class RoomsService {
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
    async getAllRooms(user) {
        let rooms;
        if (user.role === enums_1.Roles.creator) {
            rooms = await this.prisma.room.findMany({
                where: {
                    status: 'active',
                    branch: {
                        center_id: user.center_id,
                    }
                },
                select: {
                    id: true,
                    capacity: true,
                    name: true,
                },
            });
        }
        else {
            rooms = await this.prisma.room.findMany({
                where: {
                    branch_id: user.branch_id,
                    status: 'active',
                },
            });
        }
        return {
            success: true,
            data: rooms,
        };
    }
    async getRoomsByBranchId(branch_id, user) {
        await this.chechBranch(user, branch_id);
        let rooms = await this.prisma.room.findMany({
            where: {
                branch_id: branch_id,
                status: "active"
            }, select: {
                id: true,
                name: true,
                capacity: true
            }
        });
        return {
            success: true,
            data: rooms
        };
    }
    async createRoom(payload, user) {
        let existBranch = await this.prisma.branches.findFirst({
            where: {
                id: payload.branch_id
            }
        });
        if (!existBranch) {
            throw new common_1.NotFoundException("Branch not found with this branchId");
        }
        await this.chechBranch(user, payload.branch_id);
        let existRoom = await this.prisma.room.findFirst({
            where: {
                name: payload.name,
                branch_id: payload.branch_id
            }
        });
        if (existRoom) {
            throw new common_1.ConflictException("Room already exist on this branch with this name!");
        }
        await this.prisma.room.create({
            data: {
                name: payload.name,
                capacity: payload.capacity,
                branch_id: payload.branch_id
            }
        });
        return {
            success: true,
            message: "Room successfully created!"
        };
    }
    async updateRoom(id, payload, user) {
        const room = await this.prisma.room.findFirst({
            where: { id, status: 'active' }
        });
        if (!room) {
            throw new common_1.NotFoundException("Room not found with this id!");
        }
        await this.chechBranch(user, room.branch_id);
        if (payload.name && payload.name !== room.name) {
            const existRoom = await this.prisma.room.findFirst({
                where: {
                    name: payload.name,
                    branch_id: room.branch_id,
                    status: 'active'
                }
            });
            if (existRoom) {
                throw new common_1.ConflictException("Room already exists in this branch with this name!");
            }
        }
        const updated = await this.prisma.room.update({
            where: { id },
            data: payload
        });
        return {
            success: true,
            message: "Room successfully updated!",
            data: updated
        };
    }
    async deleteRoom(id, user) {
        const room = await this.prisma.room.findFirst({
            where: { id, status: 'active' }
        });
        if (!room) {
            throw new common_1.NotFoundException("Room not found with this id!");
        }
        await this.chechBranch(user, room.branch_id);
        await this.prisma.room.update({
            where: { id },
            data: { status: 'inactive' }
        });
        return {
            success: true,
            message: "Room successfully deleted!"
        };
    }
};
exports.RoomsService = RoomsService;
exports.RoomsService = RoomsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RoomsService);
//# sourceMappingURL=rooms.service.js.map
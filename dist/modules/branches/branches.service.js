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
exports.BranchesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../core/database/prisma.service");
let BranchesService = class BranchesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createBranch(payload, user) {
        let existBranch = await this.prisma.branches.findFirst({
            where: {
                OR: [
                    { phone: payload.phone },
                    { name: payload.name }
                ]
            }
        });
        if (existBranch) {
            throw new common_1.ConflictException("Branch already exists with this name or phone!");
        }
        await this.prisma.branches.create({
            data: {
                name: payload.name,
                phone: payload.phone,
                address: payload.address,
                center_id: user.center_id
            }
        });
        return {
            success: true,
            message: "Branch created successfully!"
        };
    }
    async getMyBranches(user) {
        const branches = await this.prisma.branches.findMany({
            where: {
                center_id: user.center_id,
                status: "active"
            },
            orderBy: {
                created_at: 'desc',
            },
        });
        return {
            success: true,
            data: branches,
        };
    }
    async getOneBranch(id, user) {
        let branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });
        if (!branch) {
            throw new common_1.NotFoundException('Branch not found');
        }
        return {
            success: true,
            data: branch,
        };
    }
    async updateBranch(id, payload, user) {
        const branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });
        if (!branch) {
            throw new common_1.NotFoundException('Branch not found');
        }
        if (payload?.name && payload.name !== branch.name) {
            const existsName = await this.prisma.branches.findUnique({
                where: { name: payload.name },
            });
            if (existsName) {
                throw new common_1.ConflictException('Branch with this name already exists!');
            }
        }
        if (payload?.phone && payload.phone !== branch.phone) {
            const existsPhone = await this.prisma.branches.findUnique({
                where: { phone: payload.phone },
            });
            if (existsPhone) {
                throw new common_1.ConflictException('Branch with this phone already exists!');
            }
        }
        const updatedBranch = await this.prisma.branches.update({
            where: { id },
            data: payload,
        });
        return {
            success: true,
            message: 'Branch updated successfully!',
            data: updatedBranch,
        };
    }
    async deleteBranch(id, user) {
        const branch = await this.prisma.branches.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });
        if (!branch) {
            throw new common_1.NotFoundException('Branch not found');
        }
        await this.prisma.branches.delete({
            where: { id },
        });
        return {
            success: true,
            message: 'Branch deleted successfully!',
        };
    }
};
exports.BranchesService = BranchesService;
exports.BranchesService = BranchesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BranchesService);
//# sourceMappingURL=branches.service.js.map
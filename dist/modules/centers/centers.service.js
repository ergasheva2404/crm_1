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
exports.CentersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../core/database/prisma.service");
let CentersService = class CentersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllCenters() {
        let centers = await this.prisma.center.findMany();
        return {
            success: true,
            data: centers
        };
    }
    async getOneCenter(id) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });
        if (!center) {
            throw new common_1.NotFoundException('Center not found');
        }
        return {
            success: true,
            data: center,
        };
    }
    async createCenter(payload) {
        let existsCenter = await this.prisma.center.findFirst({
            where: {
                name: payload.name
            }
        });
        if (existsCenter) {
            throw new common_1.ConflictException("Center with this name already exists");
        }
        await this.prisma.center.create({
            data: payload
        });
        return {
            success: true,
            message: "Center created successfully!"
        };
    }
    async updateCenter(id, payload) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });
        if (!center) {
            throw new common_1.NotFoundException('Center not found');
        }
        if (payload.name && payload.name !== center.name) {
            const existsCenter = await this.prisma.center.findFirst({
                where: { name: payload.name },
            });
            if (existsCenter) {
                throw new common_1.ConflictException('Center with this name already exists');
            }
        }
        const updatedCenter = await this.prisma.center.update({
            where: { id },
            data: payload,
        });
        return {
            success: true,
            message: 'Center updated successfully!',
            data: updatedCenter,
        };
    }
    async deleteCenter(id) {
        const center = await this.prisma.center.findUnique({
            where: { id },
        });
        if (!center) {
            throw new common_1.NotFoundException('Center not found');
        }
        await this.prisma.center.delete({
            where: { id },
        });
        return {
            success: true,
            message: 'Center deleted successfully!',
        };
    }
};
exports.CentersService = CentersService;
exports.CentersService = CentersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CentersService);
//# sourceMappingURL=centers.service.js.map
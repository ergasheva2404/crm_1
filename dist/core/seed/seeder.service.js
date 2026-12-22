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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeederService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const argon2_1 = __importDefault(require("argon2"));
let SeederService = class SeederService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async onModuleInit() {
        let center = await this.prisma.center.findFirst({
            where: { name: "Demo" },
            select: { id: true }
        });
        if (!center) {
            center = await this.prisma.center.create({
                data: { name: "Demo" },
                select: { id: true }
            });
        }
        let branch = await this.prisma.branches.findFirst({
            where: { phone: "+998999999999" },
            select: { id: true }
        });
        if (!branch) {
            branch = await this.prisma.branches.create({
                data: {
                    name: "Demo branch",
                    address: "Demo street",
                    phone: "+998999999999",
                    center_id: center.id
                },
                select: { id: true }
            });
        }
        const existUser = await this.prisma.user.findFirst({
            where: { phone: "+998888888888" }
        });
        if (existUser) {
            common_1.Logger.log("Superadmin already exists");
        }
        else {
            await this.prisma.user.create({
                data: {
                    fullname: "Sayyora",
                    phone: "+998888888888",
                    email: "sayyoraergasheva41@gmail.com",
                    branch_id: branch.id,
                    birth_date: new Date("2003-10-23"),
                    role: "superadmin",
                    gender: "female",
                    photo: "default.png",
                    password: await argon2_1.default.hash("45678")
                }
            });
            common_1.Logger.log("Superadmin created");
        }
    }
};
exports.SeederService = SeederService;
exports.SeederService = SeederService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SeederService);
//# sourceMappingURL=seeder.service.js.map
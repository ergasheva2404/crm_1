"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const email_module_1 = require("./common/emails/email.module");
const centers_module_1 = require("./modules/centers/centers.module");
const creators_module_1 = require("./modules/creators/creators.module");
const prisma_module_1 = require("./core/database/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const redis_module_1 = require("./common/redis/redis.module");
const seeder_module_1 = require("./core/seed/seeder.module");
const branches_module_1 = require("./modules/branches/branches.module");
const courses_module_1 = require("./modules/courses/courses.module");
const rooms_module_1 = require("./modules/rooms/rooms.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            auth_module_1.AuthModule,
            email_module_1.EmailModule,
            centers_module_1.CentersModule,
            creators_module_1.CreatorsModule,
            prisma_module_1.PrismaModule,
            redis_module_1.RedisModule,
            seeder_module_1.SeederModule,
            branches_module_1.BranchesModule,
            courses_module_1.CoursesModule,
            rooms_module_1.RoomsModule
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
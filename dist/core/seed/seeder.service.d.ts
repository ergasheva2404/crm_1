import { OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
export declare class SeederService implements OnModuleInit {
    private prisma;
    constructor(prisma: PrismaService);
    onModuleInit(): Promise<void>;
}

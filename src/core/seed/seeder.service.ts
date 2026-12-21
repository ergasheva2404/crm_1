import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import argon from "argon2";

@Injectable()
export class SeederService implements OnModuleInit {
    constructor(private prisma: PrismaService) { }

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
            Logger.log("Superadmin already exists");
        } else {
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
                    password: await argon.hash("45678")
                }
            });

            Logger.log("Superadmin created");
        }
    }
}
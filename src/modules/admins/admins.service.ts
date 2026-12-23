import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import argon from 'argon2';
import { createAdminDto } from './dto/create-admin-dto';
import { Roles } from '../../generated/prisma/enums';

@Injectable()
export class AdminsService {
    constructor(private prisma : PrismaService){}

     private async checkBranch(user: { branch_id: number; center_id: number; role: Roles }, branch_id: number) {
            let existBranch = await this.prisma.branches.findFirst({
                where: {
                    id: branch_id
                }
            })
            if (!existBranch) {
                throw new NotFoundException("Branch not found with this id!")
            }
    
            if (user.role == Roles.admin && user.branch_id != branch_id) {
                throw new ForbiddenException("You haven't enough permissions")
            }
    
            if (user.role == "creator") {
                let existBranches = await this.prisma.branches.findMany({
                    where: {
                        center_id: user.center_id
                    },
                    select: {
                        id: true
                    }
                })
    
                let BranchId = existBranches.map(branch => branch.id)
    
                if (!BranchId.includes(branch_id)) {
                    throw new ForbiddenException("You haven't enough permissions")
                }
    
            }
        }

    async createAdmin(payload : createAdminDto, user: {branch_id: number; center_id: number; role: Roles }, filename: string){
    
          await this.checkBranch(user, payload.branch_id)

           await this.prisma.user.create({
             data: {
                fullname: payload.fullname,
                phone : payload.phone,
                email : payload.email,
                role: payload.role,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                photo: filename ?? null,
                branch_id: payload.branch_id
    
             }
           })
    
           return{
            success: true,
            message: "Admin successfully created!"
           }
        }
}

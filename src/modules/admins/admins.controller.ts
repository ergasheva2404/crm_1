import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { AdminsService } from './admins.service';
import { Gender, Roles } from '../../generated/prisma/enums';
import { extname, join } from 'path';
import {diskStorage } from "Multer"
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { createAdminDto } from './dto/create-admin-dto';

@ApiBearerAuth()
@Controller('admins')
export class AdminsController {
    constructor(private readonly adminsService : AdminsService){}

    @ApiOperation({
            summary: `${Roles.creator}`
        })
        @UseInterceptors(FileInterceptor('photo',{
            storage: diskStorage({
            destination:join(process.cwd(), "src", "uploads"),
            filename:(req,file,cb) =>{
                console.log(file);
              const fileName = Date.now() + extname(file.originalname)
              cb(null, fileName)
            }
            })
        }
        ))
        @ApiConsumes("multipart/form-data")
        @ApiBody({
            schema:{
                type:"object",
                properties: {
                    fullname: {type : "string", example: "Ali"},
                    phone: {type: "string", example: "+998941361252"},
                    email:{ type: "string", example: "sayyoraergasheva@gmail.com"},
                    password: {type: 'string', example: "45678"},
                    role:{type: "string", enum: Object.values(Roles)},
                    birth_date: {type: "string", example: "2006-01-05"},
                    branch_id: {type: "number", example: 2},
                    gender: {type: "string", enum: Object.values(Gender)},
                    photo: {type: "string", format:"binary"}
    
                }
            }
        })
        @UseGuards(AuthGuard, RoleGuard)
        @RolesGuard(Roles.creator)
        @Post()
        createTeacher(
            @Body() payload: createAdminDto,
            @Req() req: Request,
            @UploadedFile() file: Express.Multer.File
        ){ 
          return this.adminsService.createAdmin(payload, req["user"], file.filename)
        }
}

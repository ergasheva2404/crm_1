import { Body, Controller, Get, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateCenterDto } from '../centers/dto/create.center.dto';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { Gender, Roles } from '../../generated/prisma/enums';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from "@nestjs/platform-express"
import { UploadedFile } from "@nestjs/common"
import { diskStorage } from "Multer"
import { extname, join } from 'path';
import { createTeacherDto } from './dto/create-teacher-dto';

@ApiBearerAuth()
@Controller('teachers')
export class TeachersController {
    constructor(private readonly teacherService: TeachersService) { }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    GetAllTeachers() {
        return this.teacherService.getAllTeachers()
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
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
                phone: {type: "string", example: "+998941361253"},
                email:{ type: "string", example: "sayyoraergasheva@gmail.com"},
                password: {type: 'string', example: "45678"},
                role:{type: "string", enum: Object.values(Roles)},
                birth_date: {type: "string", example: "2006-01-05"},
                branch_id: {type: "number"},
                gender: {type: "string", enum: Object.values(Gender)},
                photo: {type: "string", format:"binary"}

            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createTeacher(
        @Body() payload: createTeacherDto,
        @Req() req: Request,
        @UploadedFile() file: Express.Multer.File
    ){ 
      return this.teacherService.createTeacher(payload, req["user"], file?.filename)
    }
}

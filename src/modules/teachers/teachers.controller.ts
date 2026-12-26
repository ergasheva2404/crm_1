import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { TeachersService } from './teachers.service';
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
    GetAllTeachers(@Req() req: any) {
        return this.teacherService.getAllTeachers(req.user)
    }
    
    @ApiOperation({
        summary: `${Roles.teacher}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.teacher)
    @Get('groups/my')
    getMyGroups(
        @Req() req: Request
    ){
       return this.teacherService.getMyGroups(req["user"])
    }


    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(':id')
    getTeacherById(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: any,
    ) {
        return this.teacherService.getTeacherById(id, req.user);
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseInterceptors(FileInterceptor('photo', {
        storage: diskStorage({
            destination: join(process.cwd(), "src", "uploads"),
            filename: (req, file, cb) => {
                console.log(file);
                const fileName = Date.now() + extname(file.originalname)
                cb(null, fileName)
            }
        })
    }
    ))
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: "object",
            properties: {
                fullname: { type: "string", example: "Ali" },
                phone: { type: "string", example: "+998941361253" },
                email: { type: "string", example: "sayyoraergasheva@gmail.com" },
                password: { type: 'string', example: "45678" },
                role: { type: "string", enum: Object.values(Roles) },
                birth_date: { type: "string", example: "2006-01-05" },
                branch_id: { type: "number" },
                gender: { type: "string", enum: Object.values(Gender) },
                photo: { type: "string", format: "binary" }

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
    ) {
        return this.teacherService.createTeacher(payload, req["user"], file?.filename)
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Patch(":id")
    @UseInterceptors(
        FileInterceptor('photo', {
            storage: diskStorage({
                destination: join(process.cwd(), 'src', 'uploads'),
                filename: (req, file, cb) => {
                    const fileName = Date.now() + extname(file.originalname);
                    cb(null, fileName);
                },
            }),
        }),
    )
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                fullname: { type: 'string' },
                phone: { type: 'string' },
                email: { type: 'string' },
                role: { type: "string", enum: Object.values(Roles) },
                password: { type: 'string' },
                birth_date: { type: 'string' },
                gender: { type: "string", enum: Object.values(Gender) },
                photo: { type: 'string', format: "binary" },
            },
        },
    })
    updateTeacher(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: Partial<createTeacherDto>,
        @Req() req: any,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        return this.teacherService.updateTeacher(id, payload, req.user, file?.filename);
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Delete(':id')
    deleteTeacher(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: any
    ) {
        return this.teacherService.deleteTeacher(id, req.user)
    }
}

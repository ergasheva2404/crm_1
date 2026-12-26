import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StudentsService } from './students.service';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { createStudentDto } from './dto/create-student-dto';
import { Gender, Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guards';
import { RoleGuard } from '../../common/guards/role-guards';
import { RolesGuard } from '../../common/decorators/roles';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname, join } from 'path';
import { diskStorage } from "Multer"

@ApiBearerAuth()
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService: StudentsService) { }

    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Get('all')
    getAllStudents(@Req() req: Request) {
        return this.studentService.getAllStudents(req['user']);
    }


    @ApiOperation({
        summary: `${Roles.teacher}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.teacher, Roles.admin)
    @Get(":groupId")
    getStudentsByGroup(
        @Param("groupId", ParseIntPipe) id: number,
        @Req() req: Request) {
        return this.studentService.getStudentsByGroupId(id, req["user"])
    }


    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Get(':id')
    getOneById(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request,
    ) {
        return this.studentService.getOneById(id, req['user']);
    }

    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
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
                photo: { type: "string", format: "binary" },
                groupIds: { type: "array", items: { type: "integer" }, example: [1, 2, 3] }

            }
        }
    })
    @Post()
    createStudent(
        @Body() payload: createStudentDto,
        @Req() req: Request,
        @UploadedFile() file?: Express.Multer.File
    ) {
        return this.studentService.CreateStudent(payload, req["user"])
    }

    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Patch(':id')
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
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                fullname: { type: 'string', example: 'Ali' },
                phone: { type: 'string', example: '+998941361253' },
                email: { type: 'string', example: 'something@gmail.com' },
                password: { type: 'string', example: '45678' },
                role: { type: 'string', enum: Object.values(Roles) },
                birth_date: { type: 'string', example: '2006-01-05' },
                branch_id: { type: 'number' },
                gender: { type: 'string', enum: Object.values(Gender) },
                photo: { type: 'string', format: 'binary' },
                groupIds: { type: 'array', items: { type: 'integer' }, example: [1, 2, 3] },
            },
        },
    })
    updateStudent(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: Partial<createStudentDto>,
        @Req() req: Request,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        return this.studentService.updateStudent(id, payload, req['user'], file?.filename);
    }


    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Delete(':id')
    deleteStudent(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request,
    ) {
        return this.studentService.deleteStudent(id, req['user']);
    }

}

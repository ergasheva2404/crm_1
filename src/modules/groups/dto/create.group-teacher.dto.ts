import { ApiProperty } from "@nestjs/swagger"
import { IsNumber } from "class-validator"

export class GroupTeacherDto {

    @ApiProperty()
    @IsNumber()
    group_id: number

    @ApiProperty()
    @IsNumber()
    teacher_id: number
}
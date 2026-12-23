import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { Gender, Roles } from "../../../generated/prisma/enums"
import { IsDateString, IsEmail, IsEnum, IsNumber, IsOptional, IsPhoneNumber, IsString } from "class-validator"
import { Type } from "class-transformer"


export class createTeacherDto {

    @ApiProperty()
    @IsString()
    fullname: string

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty()
    @IsEmail()
    email: string

    @ApiProperty()
    @IsEnum(Roles)
    role: Roles

    @ApiPropertyOptional()
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    branch_id: number

    @ApiProperty()
    @IsDateString()
    birth_date: string

    @ApiProperty()
    @IsOptional()
    photo?: string

    @ApiProperty()
    @IsEnum(Gender)
    gender: Gender

    @ApiProperty()
    @IsString()
    password: string


}

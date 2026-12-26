import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsArray, IsDateString, IsEmail, IsEnum, isNumber, IsNumber, IsOptional, IsPhoneNumber, IsString } from "class-validator"
import { Gender, Roles } from "../../../generated/prisma/enums"
import { Transform, Type } from "class-transformer"
import { retry } from "rxjs"

export class createStudentDto {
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


    @ApiPropertyOptional({
        example: [1, 2, 3],
        type: [Number],
        required: false
    })
    @IsOptional()
    @Transform(({value}) => {
        if (Array.isArray(value)) {
            return value.map(Number)
        }
        if(typeof value === 'string') {
            return value.split(",").map(Number)
        }
        return value
    })
    @IsArray()
    @IsNumber({}, { each: true })
    groupIds?: number[]
}
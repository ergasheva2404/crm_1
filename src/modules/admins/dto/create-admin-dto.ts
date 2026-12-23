import { ApiProperty } from "@nestjs/swagger"
import { IsDateString, IsEmail, IsEnum, IsNumber, IsOptional, IsPhoneNumber, IsString } from "class-validator"
import { Gender, Roles } from "../../../generated/prisma/enums"
import { Type } from "class-transformer"


export class createAdminDto{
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
    
        @ApiProperty()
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
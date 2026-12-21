import { Query } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { Decimal } from "@prisma/client/runtime/client"
import { IsDecimal, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateCourseDto {

    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsNumber()
    branch_id: number

    @ApiProperty()
    @IsNumber()
    duration_hours: number

    @ApiProperty()
    @IsNumber()
    duration_month: number

    @ApiProperty()
    @IsNumber()
    price: number

    @ApiProperty()
    @IsOptional()
    @IsString()
    description?: string
}

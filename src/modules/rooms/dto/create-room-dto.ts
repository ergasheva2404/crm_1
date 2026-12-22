import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, isNumber, IsString } from "class-validator"

export class createRoomDto {

    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsNumber()
    capacity: number

    @ApiProperty()
    @IsNumber()
    branch_id: number
}
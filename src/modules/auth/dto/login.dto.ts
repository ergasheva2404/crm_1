import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, MinLength } from "class-validator"


export class LoginDto {

    @ApiProperty({example: "+998888888888"})
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty({example: "45678"})
    @IsString()
    @MinLength(3)
    password : string
}
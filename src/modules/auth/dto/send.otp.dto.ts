import { ApiProperty } from "@nestjs/swagger";
import { IsEmail } from "class-validator";

export class sendOTPDto {

    @ApiProperty()
    @IsEmail()
    email : string
}
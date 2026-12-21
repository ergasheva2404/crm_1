import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, IsTaxId } from "class-validator"

export class createBranchDto{

    @ApiProperty()
    @IsString()
    name : string

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty()
    @IsString()
    address : string

    @ApiProperty()
    center_id :number
}

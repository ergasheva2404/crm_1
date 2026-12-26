import { ApiProperty } from "@nestjs/swagger"
import { WeekDays } from "../../../generated/prisma/enums"
import { IsArray, IsDateString, IsEnum, IsNumber, IsOptional, IsString } from "class-validator"


export class createGroupDto {

   @ApiProperty()
   @IsString()
   name: string

   @ApiProperty()
   @IsNumber()
   course_id: number

   @ApiProperty()
   @IsNumber()
   room_id: number

   @ApiProperty({
      enum: WeekDays,
      isArray: true,
      example: [WeekDays.monday, WeekDays.wednesday, WeekDays.friday],
   })
   @IsArray()
   @IsEnum(WeekDays, { each: true })
   week_days: WeekDays[];

   @ApiProperty()
   @IsString()
   start_time: string

   @ApiProperty()
   @IsDateString()
   start_date: string

   @ApiProperty({
      example: [1, 2, 3],
      type: [Number],
      required: false,
   })
   @IsOptional()
   @IsArray()
   @IsNumber({}, { each: true })
   teachersIds?: number[]

   @ApiProperty({
      example: [1, 2, 3],
      type: [Number],
      required: false,
   })
   @IsOptional()
   @IsArray()
   @IsNumber({}, { each: true })
   StudentsIds?: number[]

}

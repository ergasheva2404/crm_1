import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsString } from 'class-validator';

export class AvailableRoomsDto {

    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsInt()
    branch_id: number;

    @ApiProperty({ example: 'monday'})
    @IsString()
    day: string;

    @ApiProperty({ example: '09:00' })
    @IsString()
    start_time: string;

    @ApiProperty({ example: '11:00' })
    @IsString()
    end_time: string;
}
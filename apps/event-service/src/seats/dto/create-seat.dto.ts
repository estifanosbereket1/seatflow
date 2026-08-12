import { SeatStatus } from 'apps/event-service/generated/prisma/enums';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateSeatDto {
  @IsString()
  @IsNotEmpty()
  section: string;

  @IsString()
  @IsNotEmpty()
  row: string;

  @IsNotEmpty()
  @IsNumber({
    maxDecimalPlaces: 2,
  })
  price: number;

  @IsNotEmpty()
  @IsNumber()
  seatNumber: number;

  @IsNotEmpty()
  @IsEnum(SeatStatus)
  status: SeatStatus;
}

export class CreateSeatsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSeatDto)
  createSeatDto: CreateSeatDto[];
}

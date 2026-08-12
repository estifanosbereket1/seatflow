import { EventStatus } from 'apps/event-service/generated/prisma/enums';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  venueId: string;

  @IsEnum(EventStatus)
  @IsNotEmpty()
  status: EventStatus;

  @IsDateString()
  @IsNotEmpty()
  startTime: string;
}

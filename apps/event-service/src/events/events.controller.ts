import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { CreateSeatsDto } from '../seats/dto/create-seat.dto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}
  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @Post()
  create(@Body() createEventDto: CreateEventDto) {
    return this.eventsService.create(createEventDto);
  }

  @Get(':id/seats')
  findAvailableSeats(@Param('id') id: string) {
    return this.eventsService.findAvailableSeats(id);
  }

  @Post(':id/seats')
  createSeatsBulk(
    @Body() createSeatDto: CreateSeatsDto,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.eventsService.createSeatsBulk(createSeatDto, id);
  }
}

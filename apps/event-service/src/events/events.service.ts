import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateEventDto } from './dto/create-event.dto';
import { SeatStatus } from 'apps/event-service/generated/prisma/enums';

@Injectable()
export class EventsService {
  constructor(private readonly db: DatabaseService) {}

  async create(createEventDto: CreateEventDto) {
    const venue = await this.db.venue.findUnique({
      where: { id: createEventDto.venueId },
    });
    if (!venue) {
      throw new NotFoundException('Venue not found');
    }

    const event = await this.db.event.create({
      data: { ...createEventDto },
    });
    return { data: event };
  }

  async findAll() {
    const events = await this.db.event.findMany({});
    return events;
  }

  async findAvailableSeats(eventId: string) {
    const seats = await this.db.seat.findMany({
      where: {
        eventId,
        status: SeatStatus.AVAILABLE,
      },
    });
    return { data: seats };
  }
}

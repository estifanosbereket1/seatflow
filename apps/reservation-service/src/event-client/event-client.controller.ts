import { Controller, Get, Param } from '@nestjs/common';
import { EventClientService } from './event-client.service';

@Controller('test/event-client')
export class EventClientTestController {
  constructor(private readonly eventClientService: EventClientService) {}

  @Get(':seatId')
  getSeat(@Param('seatId') seatId: string) {
    return this.eventClientService.getSeat(seatId);
  }
}

import { Module } from '@nestjs/common';
import { EventClientService } from './event-client.service';

@Module({
  providers: [EventClientService]
})
export class EventClientModule {}

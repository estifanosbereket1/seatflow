import { Module } from '@nestjs/common';
import { EventClientService } from './event-client.service';
import { HttpModule } from '@nestjs/axios';
import { EventClientTestController } from './event-client.controller';

@Module({
  imports: [HttpModule],
  providers: [EventClientService],
  controllers: [EventClientTestController],
})
export class EventClientModule {}

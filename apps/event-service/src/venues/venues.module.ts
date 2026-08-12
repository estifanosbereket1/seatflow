import { Module } from '@nestjs/common';
import { VenueService } from './venues.service';
import { VenuesController } from './venues.controller';

@Module({
  providers: [VenueService],
  controllers: [VenuesController],
})
export class VenuesModule {}

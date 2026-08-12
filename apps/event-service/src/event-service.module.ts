import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { VenuesModule } from './venues/venues.module';
import { ConfigModule } from '@nestjs/config';
import { EventsModule } from './events/events.module';
import { SeatsModule } from './seats/seats.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/event-service/.env',
    }),
    DatabaseModule,
    VenuesModule,
    EventsModule,
    SeatsModule,
  ],
})
export class EventServiceModule {}

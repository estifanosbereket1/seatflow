import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from './redis/redis.module';
import { EventClientModule } from './event-client/event-client.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/reservation-service/.env',
    }),
    RedisModule,
    EventClientModule,
  ],
})
export class ReservationServiceModule {}

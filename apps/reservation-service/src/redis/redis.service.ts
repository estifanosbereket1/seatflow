import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  logger = new Logger(RedisService.name);
  private client: Redis;
  constructor(private readonly configService: ConfigService) {
    this.client = new Redis({
      host: this.configService.get<string>('REDIS_HOST', 'localhost'),
      port: this.configService.get<number>('REDIS_PORT', 6379),
    });
  }

  async onModuleInit() {
    const pong = await this.client.ping();
    this.logger.log(`Redis connected: ${pong}`);
  }

  async onModuleDestroy() {
    await this.client.quit();
  }

  getClient(): Redis {
    return this.client;
  }

  async holdSeat({ userId, seatId }: { userId: string; seatId: string }) {
    const key = `seat:${seatId}`;
    const result = await this.client.set(key, userId, 'EX', 300, 'NX');
    if (result == 'OK') {
      return {
        success: true,
      };
    } else {
      return null;
    }
  }

  private readonly releaseScript = `
    if redis.call("GET", KEYS[1]) == ARGV[1] then
      return redis.call("DEL", KEYS[1])
    else
      return 0
    end
  `;

  async release({ userId, seatId }: { userId: string; seatId: string }) {
    const key = `seat:${seatId}`;
    const result = await this.client.eval(this.releaseScript, 1, key, userId);
    return result === 1 ? { success: true } : null;
  }
}

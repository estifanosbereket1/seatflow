import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class SeatsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const seats = await this.db.seat.findMany({});
    return {
      data: seats,
    };
  }

  async findOne(id: string) {
    const seat = await this.db.seat.findUnique({ where: { id } });
    if (!seat) {
      throw new NotFoundException('Seat not found');
    }
    return { data: seat };
  }
}

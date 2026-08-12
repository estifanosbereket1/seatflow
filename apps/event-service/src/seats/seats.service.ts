import { Injectable } from '@nestjs/common';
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
}

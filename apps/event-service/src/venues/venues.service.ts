import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateVenueDto } from './dto/create-venue.dto';

@Injectable()
export class VenueService {
  logger = new Logger(VenueService.name);
  constructor(private readonly db: DatabaseService) {}
  async create(createVenueDto: CreateVenueDto) {
    try {
      const venue = await this.db.venue.create({
        data: {
          ...createVenueDto,
        },
      });
      return {
        data: venue,
      };
    } catch (e) {
      this.logger.error(e);
      throw e;
    }
  }
  async findAll() {
    try {
      const veneues = await this.db.venue.findMany({});
      return {
        data: veneues,
      };
    } catch (e) {
      this.logger.error(e);
      throw e;
    }
  }
}

import { Body, Controller, Get, Post } from '@nestjs/common';
import { VenueService } from './venues.service';
import { CreateVenueDto } from './dto/create-venue.dto';

@Controller('venues')
export class VenuesController {
  constructor(private readonly venueService: VenueService) {}
  @Get()
  findAll() {
    return this.venueService.findAll();
  }

  @Post()
  create(@Body() createVenueDto: CreateVenueDto) {
    return this.venueService.create(createVenueDto);
  }
}

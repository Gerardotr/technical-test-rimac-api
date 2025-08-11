import { Controller, Get, Query, Param, ParseIntPipe } from '@nestjs/common';
import { SwapiService } from '../services/swapi.service';

@Controller('api/v1/planets')
export class PlanetsController {
  constructor(private readonly swapiService: SwapiService) {}

  @Get()
  async getPlanets(@Query('page') page: string) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    return this.swapiService.getAllPlanets(pageNumber);
  }

  @Get('search')
  async searchPlanets(@Query('q') query: string) {
    if (!query) {
      throw new Error('Query parameter "q" is required');
    }
    return this.swapiService.searchPlanets(query);
  }

  @Get(':id')
  async getPlanetById(@Param('id', ParseIntPipe) id: number) {
    return this.swapiService.getPlanetById(id.toString());
  }
}

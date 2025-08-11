import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  Inject,
  Optional,
} from '@nestjs/common';
import { SwapiService } from '../services/swapi.service';

@Controller('api/v1/films')
export class FilmsController {
  constructor(
    @Optional()
    @Inject(SwapiService)
    private readonly swapiService?: SwapiService,
  ) {}

  @Get()
  async getFilms(@Query('page') page?: string) {
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    const pageNumber = page ? parseInt(page, 10) : 1;
    return this.swapiService.getAllFilms(pageNumber);
  }

  @Get('search')
  async searchFilms(@Query('q') query: string) {
    if (!query) {
      throw new Error('Query parameter "q" is required');
    }
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    return this.swapiService.searchFilms(query);
  }

  @Get(':id')
  async getFilmById(@Param('id') id: string): Promise<any> {
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    return await this.swapiService.getFilmById(id);
  }
}

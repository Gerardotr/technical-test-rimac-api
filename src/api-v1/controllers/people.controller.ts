import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  Inject,
  Optional,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { SwapiService } from '../services/swapi.service';
import { PersonDto, PersonResponseDto } from '../dtos/person.dto';

@ApiTags('Star Wars')
@Controller('api/v1/people')
export class PeopleController {
  constructor(
    @Optional()
    @Inject(SwapiService)
    private readonly swapiService?: SwapiService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Get all Star Wars characters',
    description:
      'Retrieve a paginated list of Star Wars characters from the SWAPI.',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    description: 'Page number for pagination',
    example: 1,
    required: false,
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved characters list',
    type: PersonResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid page parameter',
  })
  async getPeople(@Query('page') page?: string): Promise<PersonResponseDto> {
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    const pageNumber = page ? parseInt(page, 10) : 1;
    return this.swapiService.getAllPeople(pageNumber);
  }

  @Get('search')
  @ApiOperation({
    summary: 'Search Star Wars characters',
    description: 'Search for Star Wars characters by name or other attributes.',
  })
  @ApiQuery({
    name: 'q',
    type: String,
    description: 'Search query string',
    example: 'Luke',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved search results',
    type: PersonResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Query parameter is required',
  })
  async searchPeople(@Query('q') query: string): Promise<PersonResponseDto> {
    if (!query) {
      throw new Error('Query parameter "q" is required');
    }
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    return this.swapiService.searchPeople(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get character by ID',
    description: 'Retrieve a specific Star Wars character by their ID.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Character ID (1-87)',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved character',
    type: PersonDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Character not found',
  })
  async getPersonById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PersonDto> {
    if (!this.swapiService) {
      throw new Error('SwapiService not available in Lambda environment');
    }
    return this.swapiService.getPersonById(id.toString()) as Promise<PersonDto>;
  }
}

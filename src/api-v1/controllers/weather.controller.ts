import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { WeatherService } from '../services/weather.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@ApiTags('Weather')
@Controller('api/v1')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get('fusioned')
  @ApiOperation({
    summary: '',
    description: `Combines Star Wars character information with current weather data for a specified city.`,
  })
  @ApiQuery({
    name: 'characterId',
    type: 'number',
    description: 'Star Wars character ID (1-87)',
    example: 1,
    required: true,
  })
  @ApiQuery({
    name: 'city',
    type: 'string',
    description: 'City name for weather data',
    example: 'Madrid',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved fusion data',
    schema: {
      type: 'object',
      properties: {
        character: {
          type: 'object',
          description: 'Star Wars character information',
        },
        planet: {
          type: 'object',
          description: "Character's home planet information",
        },
        weather: {
          type: 'object',
          description: 'Current weather data for specified city',
        },
        timestamp: {
          type: 'string',
          description: 'Data creation timestamp',
          example: '2025-08-10T13:42:00.000Z',
        },
        cacheInfo: {
          type: 'object',
          description: 'Information about cache usage for performance testing',
          properties: {
            cached: { type: 'boolean', example: false },
            ttl: { type: 'string', example: '30 minutes' },
            performanceTip: {
              type: 'string',
              example:
                'Call this endpoint again immediately to see cached response (much faster!)',
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Missing or invalid parameters',
  })
  @ApiResponse({
    status: 404,
    description: 'Character not found or city not found',
  })
  async getFusionedData(
    @Query('characterId', ParseIntPipe) characterId: number,
    @Query('city') city: string,
  ) {
    if (!city) {
      throw new Error('City parameter is required');
    }
    return await this.weatherService.getFusionedData(
      characterId.toString(),
      city,
    );
  }

  @Post('saveData')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Save custom data (Protected)',
    description:
      'Store custom data with optional user information. Requires JWT authentication.',
  })
  @ApiBody({
    description: 'Data to be stored',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Custom data object to store',
          example: {
            character: 'Luke Skywalker',
            planet: 'Tatooine',
            customField: 'any value',
          },
        },
        userInfo: {
          type: 'object',
          description: 'Optional user-specific information',
          example: {
            comment: 'Data saved by authenticated user',
            category: 'favorite',
          },
        },
      },
      required: ['data'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Data successfully stored',
    schema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Unique identifier for stored data',
          example: 'uuid-string',
        },
        user_info: {
          type: 'object',
          description: 'User information associated with the data',
        },
        timestamp: {
          type: 'string',
          description: 'Data creation timestamp',
          example: '2025-08-10T13:42:00.000Z',
        },
        data_type: {
          type: 'string',
          description: 'Type of stored data',
          example: 'custom_data',
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  @ApiResponse({ status: 400, description: 'Bad request - Data is required' })
  async storeData(@Body() body: any) {
    const { data, userInfo } = body;
    if (!data) {
      throw new Error('Data is required');
    }
    return await this.weatherService.storeData(data, userInfo);
  }

  @Get('history')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Get data history (Protected)',
    description:
      'Retrieve paginated history of both fusion data and custom stored data. Requires JWT authentication.',
  })
  @ApiQuery({
    name: 'page',
    type: 'number',
    description: 'Page number for pagination',
    example: 1,
    required: false,
  })
  @ApiQuery({
    name: 'limit',
    type: 'number',
    description: 'Number of items per page',
    example: 10,
    required: false,
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved history data',
    schema: {
      type: 'object',
      properties: {
        total: {
          type: 'number',
          description: 'Total number of records',
          example: 50,
        },
        page: {
          type: 'number',
          description: 'Current page number',
          example: 1,
        },
        limit: { type: 'number', description: 'Items per page', example: 10 },
        data: {
          type: 'array',
          description: 'Array of historical data entries',
          items: {
            type: 'object',
            description: 'Historical data entry (fusion or custom data)',
          },
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  async getHistory(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const limitNumber = limit ? parseInt(limit, 10) : 10;
    return await this.weatherService.getHistorial(pageNumber, limitNumber);
  }
}

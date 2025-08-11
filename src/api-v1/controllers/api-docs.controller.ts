import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('api/v1')
export class ApiDocsController {
  @Get()
  @ApiOperation({
    summary: 'Get API documentation',
    description:
      'Comprehensive API documentation with all available endpoints, examples, and configurations.',
  })
  @ApiResponse({
    status: 200,
    description: 'API documentation retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        version: { type: 'string' },
        description: { type: 'string' },
        endpoints: { type: 'object' },
      },
    },
  })
  getApiDocumentation() {
    return {
      name: 'Star Wars & Weather Fusion API',
      version: '1.0.0',
      description:
        'API that integrates Star Wars data with weather information',
      author: 'Technical Test - Rimac',
      endpoints: {
        'Star Wars - People': {
          'GET /api/v1/people': {
            description: 'Gets paginated list of characters',
            parameters: { page: 'Page number (optional, default: 1)' },
            example: '/api/v1/people?page=1',
          },
          'GET /api/v1/people/search': {
            description: 'Search characters by name',
            parameters: { q: 'Search term (required)' },
            example: '/api/v1/people/search?q=Luke',
          },
          'GET /api/v1/people/:id': {
            description: 'Gets a specific character by ID',
            parameters: { id: 'Character ID (required)' },
            example: '/api/v1/people/1',
          },
        },
        'Star Wars - Planets': {
          'GET /api/v1/planets': {
            description: 'Gets paginated list of planets',
            parameters: { page: 'Page number (optional, default: 1)' },
            example: '/api/v1/planets?page=1',
          },
          'GET /api/v1/planets/search': {
            description: 'Search planets by name',
            parameters: { q: 'Search term (required)' },
            example: '/api/v1/planets/search?q=Tatooine',
          },
          'GET /api/v1/planets/:id': {
            description: 'Gets a specific planet by ID',
            parameters: { id: 'Planet ID (required)' },
            example: '/api/v1/planets/1',
          },
        },
        'Star Wars - Films': {
          'GET /api/v1/films': {
            description: 'Gets paginated list of films',
            parameters: { page: 'Page number (optional, default: 1)' },
            example: '/api/v1/films?page=1',
          },
          'GET /api/v1/films/search': {
            description: 'Search films by title',
            parameters: { q: 'Search term (required)' },
            example: '/api/v1/films/search?q=A New Hope',
          },
          'GET /api/v1/films/:id': {
            description: 'Gets a specific film by ID',
            parameters: { id: 'Film ID (required)' },
            example: '/api/v1/films/1',
          },
        },
        'Weather & Fusion': {
          'GET /api/v1/fusioned': {
            description:
              'Fuses Star Wars character data with current weather information',
            parameters: {
              characterId: 'Star Wars character ID (required)',
              city: 'City name to get weather data (required)',
            },
            example: '/api/v1/fusioned?characterId=1&city=Lima',
            note: 'Data is automatically saved to the database',
          },
          'POST /api/v1/saveData': {
            description: 'Stores custom data in the database',
            method: 'POST',
            body: {
              data: 'Data to store (required)',
              userInfo: 'User information (optional)',
            },
            example: { data: { custom: 'data' }, userInfo: { user: 'admin' } },
          },
          'GET /api/v1/history': {
            description: 'Gets history of stored data (fused and custom)',
            parameters: {
              page: 'Page number (optional, default: 1)',
              limit: 'Items per page (optional, default: 10)',
            },
            example: '/api/v1/history?page=1&limit=5',
          },
        },
        'Cache Management': {
          'GET /api/v1/cache/stats': {
            description: 'Gets cache system statistics and configuration',
            example: '/api/v1/cache/stats',
          },
          'DELETE /api/v1/cache/clear': {
            description: 'Clears all cached data',
            method: 'DELETE',
            example: '/api/v1/cache/clear',
          },
          'DELETE /api/v1/cache/clear/:key': {
            description: 'Clears specific cache key',
            method: 'DELETE',
            parameters: { key: 'Cache key to clear (required)' },
            example: '/api/v1/cache/clear/swapi:people:1',
          },
          'POST /api/v1/cache/warm-up': {
            description: 'Initiates cache warm-up for frequently accessed data',
            method: 'POST',
            example: '/api/v1/cache/warm-up',
          },
        },
      },
      'Data Sources': {
        'Star Wars API': 'https://swapi.bry.com.br/api',
        'Weather API': 'http://api.openweathermap.org/data/2.5/weather',
      },
      'Cache System': {
        Type: 'In-Memory Cache (Redis compatible)',
        TTL: '30 minutes (1800 seconds)',
        'Max Items': '1000 cached responses',
        Purpose: 'Optimize external API calls and reduce response times',
        'Cache Keys': {
          SWAPI: 'swapi:endpoint:id:page:search',
          Weather: 'weather:city',
          Fusion: 'fusion:characterId:city',
        },
        Benefits: [
          'Reduced external API calls',
          'Faster response times for repeated requests',
          'Lower operational costs',
          'Improved user experience',
        ],
      },
      Database: {
        Type: 'MySQL',
        Tables: [
          'fusioned_data - Stores fused character and weather data',
          'stored_data - Stores custom user data',
        ],
      },
      'Response Formats': {
        Success: 'JSON with requested data',
        Error: 'JSON with message, error and statusCode',
        Pagination: 'Includes total, page, limit and data array',
      },
      Authentication: 'Not required for this version',
      'Rate Limiting': 'Not implemented',
      Examples: {
        'Fusion Request': 'GET /api/v1/fusioned?characterId=1&city=Lima',
        'Search People': 'GET /api/v1/people/search?q=Skywalker',
        'Get Planet': 'GET /api/v1/planets/1',
        'Get History': 'GET /api/v1/history?page=1&limit=10',
      },
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'Star Wars & Weather Fusion API',
      version: '1.0.0',
    };
  }
}

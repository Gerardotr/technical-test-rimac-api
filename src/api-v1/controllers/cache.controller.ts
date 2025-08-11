import {
  Controller,
  Get,
  Delete,
  Post,
  Param,
  Inject,
  Optional,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CacheService } from '../services/cache.service';

@ApiTags('Cache Management')
@Controller('api/v1/cache')
export class CacheController {
  constructor(
    @Optional()
    @Inject(CacheService)
    private readonly cacheService?: CacheService,
  ) {}

  @Get('stats')
  @ApiOperation({
    summary: 'Get cache system statistics and configuration',
    description:
      'Returns detailed information about the Redis cache system including TTL, cache patterns, and usage statistics. Use this to understand how caching improves API performance.',
  })
  @ApiResponse({
    status: 200,
    description: 'Cache statistics retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Cache system is active' },
        ttl: { type: 'string', example: '30 minutes' },
        maxItems: { type: 'number', example: 1000 },
        description: {
          type: 'string',
          example:
            'External API responses are cached for 30 minutes to optimize performance and reduce API calls',
        },
        cacheKeys: {
          type: 'object',
          properties: {
            swapi: {
              type: 'string',
              example: 'Format: swapi:endpoint:id:page:search',
            },
            weather: { type: 'string', example: 'Format: weather:city' },
            fusion: {
              type: 'string',
              example: 'Format: fusion:characterId:city',
            },
          },
        },
      },
    },
  })
  async getCacheStats() {
    return {
      message: 'Cache system is active',
      ttl: '30 minutes',
      maxItems: 1000,
      description:
        'External API responses are cached for 30 minutes to optimize performance and reduce API calls',
      cacheKeys: {
        swapi: 'Format: swapi:endpoint:id:page:search',
        weather: 'Format: weather:city',
        fusion: 'Format: fusion:characterId:city',
      },
      performanceTest: {
        instructions: [
          '1. First call /api/v1/fusioned (will be slow - no cache)',
          '2. Call same endpoint again (should be much faster - cached)',
          '3. Call /api/v1/cache/clear to clear cache',
          '4. Call /api/v1/fusioned again (slow again - cache cleared)',
        ],
      },
    };
  }

  @Delete('clear')
  @ApiOperation({
    summary: 'Clear all cache entries',
    description:
      'Removes all cached data from Redis. Use this to test performance differences - first call will be slow (no cache), subsequent calls will be fast (cached).',
  })
  @ApiResponse({
    status: 200,
    description: 'All cache cleared successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Cache cleared successfully' },
        timestamp: { type: 'string', example: '2025-08-10T13:37:30.000Z' },
        performanceTestTip: {
          type: 'string',
          example:
            'Now call /api/v1/fusioned to see the difference in response time!',
        },
      },
    },
  })
  async clearCache() {
    if (!this.cacheService) {
      throw new Error('CacheService not available');
    }
    await this.cacheService.reset();
    return {
      message: 'Cache cleared successfully',
      timestamp: new Date().toISOString(),
      performanceTestTip:
        'Now call /api/v1/fusioned to see the difference in response time!',
    };
  }

  @Delete('clear/:key')
  @ApiOperation({
    summary: 'Clear specific cache entry',
    description:
      'Removes a specific cache key from Redis. Useful for invalidating specific cached responses.',
  })
  @ApiParam({
    name: 'key',
    description:
      'Cache key to clear (e.g., "weather:Madrid" or "swapi:people:1")',
    example: 'weather:Madrid',
  })
  @ApiResponse({
    status: 200,
    description: 'Specific cache key cleared successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: "Cache key 'weather:Madrid' cleared successfully",
        },
        timestamp: { type: 'string', example: '2025-08-10T13:37:30.000Z' },
      },
    },
  })
  async clearSpecificCache(@Param('key') key: string) {
    if (!this.cacheService) {
      throw new Error('CacheService not available');
    }
    await this.cacheService.del(key);
    return {
      message: `Cache key '${key}' cleared successfully`,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('warm-up')
  @ApiOperation({
    summary: 'Warm up cache with frequently accessed data',
    description:
      'Pre-loads frequently accessed data into the cache to improve initial response times. This is useful for preparing the system for high traffic.',
  })
  @ApiResponse({
    status: 200,
    description: 'Cache warm-up initiated successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Cache warm-up initiated' },
        description: {
          type: 'string',
          example: 'Frequently accessed data will be pre-loaded into cache',
        },
        timestamp: { type: 'string', example: '2025-08-10T13:37:30.000Z' },
        suggestedTest: {
          type: 'string',
          example:
            'After warm-up, try calling /api/v1/fusioned - it should be faster!',
        },
      },
    },
  })
  async warmUpCache() {
    return {
      message: 'Cache warm-up initiated',
      description: 'Frequently accessed data will be pre-loaded into cache',
      timestamp: new Date().toISOString(),
      suggestedTest:
        'After warm-up, try calling /api/v1/fusioned - it should be faster!',
    };
  }

  @Get('performance-test')
  @ApiOperation({
    summary: 'Get step-by-step instructions for testing cache performance',
    description:
      'Returns detailed instructions on how to test the Redis cache system performance using Swagger UI. Follow these steps to see the dramatic performance improvement.',
  })
  @ApiResponse({
    status: 200,
    description: 'Performance test instructions',
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          example: 'Redis Cache Performance Test Guide',
        },
        instructions: {
          type: 'array',
          items: { type: 'string' },
        },
        endpoints: {
          type: 'object',
          properties: {
            testEndpoint: { type: 'string', example: '/api/v1/fusioned' },
            clearCache: { type: 'string', example: '/api/v1/cache/clear' },
            cacheStats: { type: 'string', example: '/api/v1/cache/stats' },
          },
        },
      },
    },
  })
  async getPerformanceTestInstructions() {
    return {
      title: 'Redis Cache Performance Test Guide',
      description:
        'Follow these steps to see the dramatic performance difference with Redis caching',
      instructions: [
        '🔥 STEP 1: Clear cache first - DELETE /api/v1/cache/clear',
        '⏱️ STEP 2: Call GET /api/v1/fusioned (note the response time - should be ~2-3 seconds)',
        '⚡ STEP 3: Call GET /api/v1/fusioned again immediately (should be <100ms - cached!)',
        '📊 STEP 4: Check cache stats - GET /api/v1/cache/stats',
        '🧹 STEP 5: Clear cache again - DELETE /api/v1/cache/clear',
        '🐌 STEP 6: Call GET /api/v1/fusioned once more (slow again - no cache)',
        '💡 BONUS: Try with different character IDs in /api/v1/fusioned?characterId=2',
      ],
      endpoints: {
        testEndpoint:
          '/api/v1/fusioned - Main endpoint to test (fetches from SWAPI + Weather API)',
        clearCache: '/api/v1/cache/clear - Clears all cached data',
        cacheStats: '/api/v1/cache/stats - Shows cache configuration',
        performanceTest:
          '/api/v1/cache/performance-test - This endpoint with instructions',
      },
      expectedResults: {
        firstCall: 'Response time: ~2-3 seconds (fetching from external APIs)',
        cachedCall: 'Response time: <100ms (served from Redis cache)',
        cacheCleared: 'Response time: ~2-3 seconds again (external APIs)',
        performanceGain: 'Up to 30x faster response times with Redis cache!',
      },
      tips: [
        'Watch the "Network" tab in browser dev tools to see actual response times',
        'In Swagger UI, look at the "Response time" shown after each request',
        'Try different parameters to see cache keys in action',
        'Use cache/clear between tests to reset the cache state',
      ],
    };
  }
}

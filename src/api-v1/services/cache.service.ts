import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class CacheService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  private readonly CACHE_TTL = 30 * 60; // 30 minutos

  async get(key: string): Promise<any | null> {
    try {
      const cached = await this.cacheManager.get(key);
      console.log(`Cache lookup: ${key} - ${cached ? 'YES' : 'NO'}`);
      return cached || null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set(key: string, value: any, ttl?: number): Promise<void> {
    try {
      const actualTtl = ttl || this.CACHE_TTL;
      const ttlInMs = actualTtl * 1000;
      await this.cacheManager.set(key, value, ttlInMs);
      console.log(`Cache stored: ${key} (expires in ${actualTtl}s)`);
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await this.cacheManager.del(key);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  async reset(): Promise<void> {
    try {
      if (
        'reset' in this.cacheManager &&
        typeof this.cacheManager.reset === 'function'
      ) {
        await this.cacheManager.reset();
        console.log('Cache cleared successfully');
      } else {
        console.warn('Cache reset method not available');
      }
    } catch (error) {
      console.error('Cache reset error:', error);
    }
  }

  generateCacheKey(prefix: string, params: Record<string, any>): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map((key) => `${key}:${params[key]}`)
      .join('|');
    return `${prefix}:${sortedParams}`;
  }

  generateSwapiCacheKey(
    endpoint: string,
    id?: string,
    page?: number,
    search?: string,
  ): string {
    const params: Record<string, any> = { endpoint };
    if (id) params.id = id;
    if (page) params.page = page;
    if (search) params.search = search;
    return this.generateCacheKey('swapi', params);
  }

  generateWeatherCacheKey(city: string): string {
    return this.generateCacheKey('weather', { city: city.toLowerCase() });
  }

  generateFusionCacheKey(characterId: string, city: string): string {
    return this.generateCacheKey('fusion', {
      characterId,
      city: city.toLowerCase(),
    });
  }
}

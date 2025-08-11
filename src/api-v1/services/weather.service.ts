import { Injectable } from '@nestjs/common';
import {
  GetFusionedDataUseCase,
  StoreDataUseCase,
  GetHistorialUseCase,
} from '../use-cases/weather.use-cases';
import { CacheService } from './cache.service';

@Injectable()
export class WeatherService {
  constructor(
    private readonly cacheService: CacheService,
    private readonly getFusionedDataUseCase: GetFusionedDataUseCase,
    private readonly storeDataUseCase: StoreDataUseCase,
    private readonly getHistorialUseCase: GetHistorialUseCase,
  ) {}

  async getFusionedData(characterId: string, city: string) {
    const cacheKey = this.cacheService.generateFusionCacheKey(
      characterId,
      city,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getFusionedDataUseCase.execute({
      characterId,
      city,
    });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async storeData(data: any, userInfo: any) {
    return await this.storeDataUseCase.execute({ data, userInfo });
  }

  async getHistorial(page = 1, limit = 10) {
    return await this.getHistorialUseCase.execute({ page, limit });
  }
}

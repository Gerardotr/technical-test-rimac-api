import { Injectable } from '@nestjs/common';
import {
  GetPeopleUseCase,
  GetPersonByIdUseCase,
  SearchPeopleUseCase,
  GetPlanetsUseCase,
  GetPlanetByIdUseCase,
  SearchPlanetsUseCase,
  GetFilmsUseCase,
  GetFilmByIdUseCase,
  SearchFilmsUseCase,
} from '../use-cases';
import { CacheService } from './cache.service';

@Injectable()
export class SwapiService {
  constructor(
    private readonly cacheService: CacheService,
    private readonly getPeopleUseCase: GetPeopleUseCase,
    private readonly getPersonByIdUseCase: GetPersonByIdUseCase,
    private readonly searchPeopleUseCase: SearchPeopleUseCase,
    private readonly getPlanetsUseCase: GetPlanetsUseCase,
    private readonly getPlanetByIdUseCase: GetPlanetByIdUseCase,
    private readonly searchPlanetsUseCase: SearchPlanetsUseCase,
    private readonly getFilmsUseCase: GetFilmsUseCase,
    private readonly getFilmByIdUseCase: GetFilmByIdUseCase,
    private readonly searchFilmsUseCase: SearchFilmsUseCase,
  ) {}

  async getAllPeople(page = 1) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'people',
      undefined,
      page,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getPeopleUseCase.execute({ page });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async getPersonById(id: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey('people', id);
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getPersonByIdUseCase.execute({ id });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async searchPeople(query: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'people',
      undefined,
      undefined,
      query,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.searchPeopleUseCase.execute({ query });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async getAllPlanets(page = 1) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'planets',
      undefined,
      page,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getPlanetsUseCase.execute({ page });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async getPlanetById(id: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey('planets', id);
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getPlanetByIdUseCase.execute({ id });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async searchPlanets(query: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'planets',
      undefined,
      undefined,
      query,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.searchPlanetsUseCase.execute({ query });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async getAllFilms(page = 1) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'films',
      undefined,
      page,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getFilmsUseCase.execute({ page });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async getFilmById(id: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey('films', id);
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.getFilmByIdUseCase.execute({ id });
    await this.cacheService.set(cacheKey, result);
    return result;
  }

  async searchFilms(query: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'films',
      undefined,
      undefined,
      query,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const result = await this.searchFilmsUseCase.execute({ query });
    await this.cacheService.set(cacheKey, result);
    return result;
  }
}

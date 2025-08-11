import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FusionedDataEntity, StoredDataEntity } from '../entities';
import { CacheService } from '../services/cache.service';

@Injectable()
export class GetFusionedDataUseCase {
  constructor(
    @InjectRepository(FusionedDataEntity)
    private readonly fusionedDataRepository: Repository<FusionedDataEntity>,
    private readonly cacheService: CacheService,
  ) {}

  async execute(options: { characterId: string; city: string }) {
    const { characterId, city } = options;
    const cacheKey = this.cacheService.generateFusionCacheKey(
      characterId,
      city,
    );
    const cachedFusion = await this.cacheService.get(cacheKey);
    if (cachedFusion) {
      return {
        ...cachedFusion,
        cacheInfo: {
          cached: true,
          ttl: '30 minutes',
          performanceTip: 'This response was served from cache - much faster!',
        },
      };
    }
    const character = await this.getCharacterData(characterId);
    const planet = await this.getPlanetData(character.homeworld);
    const weather = await this.getWeatherData(city);
    const fusionedEntity = this.fusionedDataRepository.create({
      character_name: character.name,
      character_homeworld: character.homeworld,
      character_birth_year: character.birth_year,
      character_gender: character.gender,
      character_height: character.height,
      character_mass: character.mass,
      character_hair_color: character.hair_color,
      character_skin_color: character.skin_color,
      character_eye_color: character.eye_color,
      planet_name: planet.name,
      planet_climate: planet.climate,
      planet_terrain: planet.terrain,
      planet_population: planet.population,
      planet_diameter: planet.diameter,
      planet_rotation_period: planet.rotation_period,
      planet_orbital_period: planet.orbital_period,
      planet_gravity: planet.gravity,
      planet_surface_water: planet.surface_water,
      weather_location: weather.name,
      weather_temperature: weather.main.temp,
      weather_feels_like: weather.main.feels_like,
      weather_humidity: weather.main.humidity,
      weather_pressure: weather.main.pressure,
      weather_description: weather.weather[0].description,
      weather_wind_speed: weather.wind.speed,
      weather_visibility: weather.visibility,
      weather_country: weather.sys.country,
      data_type: 'fusioned_data',
    });
    const savedEntity = await this.fusionedDataRepository.save(fusionedEntity);
    const fusionedData = {
      character: {
        name: character.name,
        homeworld: character.homeworld,
        birth_year: character.birth_year,
        gender: character.gender,
        height: character.height,
        mass: character.mass,
        hair_color: character.hair_color,
        skin_color: character.skin_color,
        eye_color: character.eye_color,
      },
      planet: {
        name: planet.name,
        climate: planet.climate,
        terrain: planet.terrain,
        population: planet.population,
        diameter: planet.diameter,
        rotation_period: planet.rotation_period,
        orbital_period: planet.orbital_period,
        gravity: planet.gravity,
        surface_water: planet.surface_water,
      },
      weather: {
        location: weather.name,
        temperature: weather.main.temp,
        feels_like: weather.main.feels_like,
        humidity: weather.main.humidity,
        pressure: weather.main.pressure,
        weather_description: weather.weather[0].description,
        wind_speed: weather.wind.speed,
        visibility: weather.visibility,
        country: weather.sys.country,
      },
      timestamp: savedEntity.created_at.toISOString(),
      cacheInfo: {
        cached: false,
        ttl: '30 minutes',
        performanceTip: 'This took a while. Call again to see cached response!',
      },
    };
    const dataToCache = {
      character: fusionedData.character,
      planet: fusionedData.planet,
      weather: fusionedData.weather,
      timestamp: fusionedData.timestamp,
    };
    await this.cacheService.set(cacheKey, dataToCache);
    return fusionedData;
  }

  async getCharacterData(characterId: string) {
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'people',
      characterId,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/people/${characterId}/`);
    if (!response.ok) {
      throw new Error(`Failed to fetch character data: ${response.status}`);
    }
    const data = await response.json();
    await this.cacheService.set(cacheKey, data);
    return data;
  }

  async getPlanetData(planetUrl: string) {
    const planetId = planetUrl.split('/').filter(Boolean).pop();
    const cacheKey = this.cacheService.generateSwapiCacheKey(
      'planets',
      planetId,
    );
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const response = await fetch(planetUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch planet data: ${response.status}`);
    }
    const data = await response.json();
    await this.cacheService.set(cacheKey, data);
    return data;
  }

  async getWeatherData(city: string) {
    const cacheKey = this.cacheService.generateWeatherCacheKey(city);
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return cached;
    }
    const baseUrl =
      process.env.WEATHER_API_URL || 'http://api.openweathermap.org/data/2.5';
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
      throw new Error('Weather API key not configured');
    }
    const response = await fetch(
      `${baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`,
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch weather data: ${response.status}`);
    }
    const data = await response.json();
    await this.cacheService.set(cacheKey, data);
    return data;
  }
}

@Injectable()
export class StoreDataUseCase {
  constructor(
    @InjectRepository(StoredDataEntity)
    private readonly storedDataRepository: Repository<StoredDataEntity>,
  ) {}

  async execute(options: { data: any; userInfo?: any }) {
    const { data, userInfo } = options;
    const storedEntity = this.storedDataRepository.create({
      data,
      user_info: userInfo || {},
      data_type: 'custom_data',
    });
    const savedEntity = await this.storedDataRepository.save(storedEntity);
    return {
      id: savedEntity.id,
      user_info: savedEntity.user_info,
      timestamp: savedEntity.created_at.toISOString(),
      data_type: savedEntity.data_type,
    };
  }
}

@Injectable()
export class GetHistorialUseCase {
  constructor(
    @InjectRepository(FusionedDataEntity)
    private readonly fusionedDataRepository: Repository<FusionedDataEntity>,
    @InjectRepository(StoredDataEntity)
    private readonly storedDataRepository: Repository<StoredDataEntity>,
  ) {}

  async execute(options: { page?: number; limit?: number } = {}) {
    const { page = 1, limit = 10 } = options;
    const [fusionedData, fusionedTotal] =
      await this.fusionedDataRepository.findAndCount({
        order: { created_at: 'DESC' },
        skip: (page - 1) * limit,
        take: limit,
      });
    const [storedData, storedTotal] =
      await this.storedDataRepository.findAndCount({
        order: { created_at: 'DESC' },
        skip: (page - 1) * limit,
        take: limit,
      });
    const fusionedMapped = fusionedData.map((entity) => ({
      character: {
        name: entity.character_name,
        homeworld: entity.character_homeworld,
        birth_year: entity.character_birth_year,
        gender: entity.character_gender,
        height: entity.character_height,
        mass: entity.character_mass,
        hair_color: entity.character_hair_color,
        skin_color: entity.character_skin_color,
        eye_color: entity.character_eye_color,
      },
      planet: {
        name: entity.planet_name,
        climate: entity.planet_climate,
        terrain: entity.planet_terrain,
        population: entity.planet_population,
        diameter: entity.planet_diameter,
        rotation_period: entity.planet_rotation_period,
        orbital_period: entity.planet_orbital_period,
        gravity: entity.planet_gravity,
        surface_water: entity.planet_surface_water,
      },
      weather: {
        location: entity.weather_location,
        temperature: entity.weather_temperature,
        feels_like: entity.weather_feels_like,
        humidity: entity.weather_humidity,
        pressure: entity.weather_pressure,
        weather_description: entity.weather_description,
        wind_speed: entity.weather_wind_speed,
        visibility: entity.weather_visibility,
        country: entity.weather_country,
      },
      timestamp: entity.created_at.toISOString(),
    }));
    const storedMapped = storedData.map((entity) => ({
      id: entity.id,
      user_info: entity.user_info,
      data: entity.data,
      data_type: entity.data_type,
      timestamp: entity.created_at.toISOString(),
    }));
    const allData = [...fusionedMapped, ...storedMapped]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .slice(0, limit);
    const totalRecords = fusionedTotal + storedTotal;
    return {
      total: totalRecords,
      page,
      limit,
      data: allData,
    };
  }
}

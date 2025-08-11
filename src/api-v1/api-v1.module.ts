import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { FusionedDataEntity, StoredDataEntity } from './entities';
import { SwapiService } from './services/swapi.service';
import { WeatherService } from './services/weather.service';
import { CacheService } from './services/cache.service';
import * as UseCases from './use-cases';
import {
  ApiDocsController,
  AuthController,
  CacheController,
  PeopleController,
  PlanetsController,
  FilmsController,
  WeatherController,
} from './controllers';
import { AuthModule } from './auth.module';

@Module({
  imports: [
    ConfigModule,
    CacheModule.register({
      ttl: 30 * 60,
      max: 1000,
      isGlobal: true,
    }),
    TypeOrmModule.forFeature([FusionedDataEntity, StoredDataEntity]),
    AuthModule,
  ],
  providers: [
    CacheService,
    SwapiService,
    WeatherService,
    ...Object.values(UseCases),
  ],
  controllers: [
    ApiDocsController,
    AuthController,
    CacheController,
    PeopleController,
    PlanetsController,
    FilmsController,
    WeatherController,
  ],
  exports: [SwapiService, WeatherService],
})
export class ApiV1Module {}

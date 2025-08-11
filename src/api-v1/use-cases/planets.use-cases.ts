import { Injectable } from '@nestjs/common';

@Injectable()
export class GetPlanetsUseCase {
  async execute(options: { page?: number }) {
    const { page = 1 } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/planets/?page=${page}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class GetPlanetByIdUseCase {
  async execute(options: { id: string }) {
    const { id } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/planets/${id}/`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class SearchPlanetsUseCase {
  async execute(options: { query: string }) {
    const { query } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(
      `${baseUrl}/planets/?search=${encodeURIComponent(query)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

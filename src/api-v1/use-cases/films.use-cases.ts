import { Injectable } from '@nestjs/common';

@Injectable()
export class GetFilmsUseCase {
  async execute(options: { page?: number }) {
    const { page = 1 } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/films/?page=${page}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class GetFilmByIdUseCase {
  async execute(options: { id: string }) {
    const { id } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/films/${id}/`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class SearchFilmsUseCase {
  async execute(options: { query: string }) {
    const { query } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(
      `${baseUrl}/films/?search=${encodeURIComponent(query)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

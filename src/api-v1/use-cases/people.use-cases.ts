import { Injectable } from '@nestjs/common';

@Injectable()
export class GetPeopleUseCase {
  async execute(options: { page?: number }) {
    const { page = 1 } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/people/?page=${page}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class GetPersonByIdUseCase {
  async execute(options: { id: string }) {
    const { id } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(`${baseUrl}/people/${id}/`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

@Injectable()
export class SearchPeopleUseCase {
  async execute(options: { query: string }) {
    const { query } = options;
    const baseUrl = process.env.SWAPI_BASE_URL || 'https://swapi.dev/api';
    const response = await fetch(
      `${baseUrl}/people/?search=${encodeURIComponent(query)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  }
}

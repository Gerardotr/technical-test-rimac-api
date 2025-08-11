export class WeatherDto {
  coord: any;
  weather: any;
  base: string;
  main: any;
  visibility: number;
  wind: any;
  clouds: any;
  dt: number;
  sys: any;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export class FusionedDataDto {
  character: any;
  planet: any;
  weather: any;
  timestamp: number;
  cacheInfo: any;
}

export class StoredDataDto {
  id: string;
  user_info: any;
  timestamp: number;
  data_type: string;
}

export class HistorialResponseDto {
  total: number;
  page: number;
  limit: number;
  data: any[];
}

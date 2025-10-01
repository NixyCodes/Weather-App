export interface Coords {
  lat: number;
  lon: number;
}

export interface Weather {
  city: string;
  tempC: number;
  tempF: number;
  description: string;
  icon: string; // OpenWeather icon code
  humidity: number;
  timestamp: number; // unix ms
  coords?: Coords;
}

export class WeatherError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = 'WeatherError';
    this.code = code;
  }
}
